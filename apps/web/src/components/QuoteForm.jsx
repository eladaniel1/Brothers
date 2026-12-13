import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { areas, company } from '@/data/site';
import { ACCEPT_ATTR, formatBytes, inspectFile, mergeFiles, selectionError, uploadPathname } from '@/lib/estimateFiles';

const empty = { name: '', email: '', phone: '', city: '', service: '', budget: '', timeline: '', company_website: '' };

const UPLOAD_ERROR = 'We could not upload those files. You can remove them and send the form without files, or use a JPG, PNG, HEIC, WEBP, or PDF under 8 MB.';

const honeypotStyle = {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: 0,
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
};

const field = 'min-h-[44px] w-full border border-neutral-300 bg-white px-3 py-2 text-sm outline-none transition-colors focus:border-[hsl(var(--brand))]';
const label = 'text-xs font-bold uppercase tracking-widest text-neutral-600';

const projectTypes = ['Kitchen', 'Bathroom', 'Addition', 'Remodel', 'Concrete', 'Other'];

// Older pages and cached forms still say "Whole home" or "Whole-home remodel".
const normalizeProjectType = (value) => {
    const text = String(value || '').trim();
    if (/whole[\s-]*home/i.test(text)) return 'Remodel';
    return text;
};

const consentLink = 'font-semibold text-[var(--navy)] underline decoration-[var(--sand-600)] underline-offset-2 hover:text-[var(--bronze)]';

const ProjectTypes = ({ selected, onSelect, legendClassName = '' }) => (
    <fieldset className="full chips-field">
        <legend className={legendClassName}>Project type</legend>
        <div className="chips">
            {projectTypes.map((type) => (
                <button
                    type="button"
                    key={type}
                    className={selected === type ? 'on' : undefined}
                    aria-pressed={selected === type}
                    onClick={() => onSelect(type)}
                >
                    {type}
                </button>
            ))}
        </div>
    </fieldset>
);

const FilePicker = ({ id, appearance, files, onPick, onRemove, error, labelClassName = '' }) => {
    const bare = appearance === 'bare';
    const band = appearance === 'band';
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const inputClass = bare
        ? 'file'
        : band
            ? 'min-h-[40px] w-full min-w-0 border border-white/25 bg-white px-2.5 py-2 text-sm text-[#111111] file:mr-3 file:border file:border-[#c9c3b7] file:bg-white file:px-3 file:py-1 file:text-xs file:font-bold file:uppercase file:tracking-wide file:text-[#111111]'
            : 'min-h-[44px] w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-[#111111] file:mr-3 file:border file:border-[#c9c3b7] file:bg-white file:px-3 file:py-1 file:text-xs file:font-bold file:uppercase file:tracking-wide file:text-[#111111]';
    const listClass = bare
        ? 'file-list'
        : 'mt-2 grid gap-2';
    const itemClass = bare
        ? undefined
        : 'flex items-center justify-between gap-3 border border-[#c9c3b7] bg-white px-3 py-2 text-sm text-[#111111]';
    const removeClass = bare
        ? undefined
        : 'text-xs font-semibold uppercase tracking-wide underline';
    const hintClass = bare ? 'fine file-note' : band ? 'text-[11px] leading-snug text-[#d7e0ec]' : 'text-[11px] leading-snug text-neutral-500';
    return (
        <>
            <label className={labelClassName} htmlFor={id}>Add photos or documents (optional)</label>
            <input
                id={id}
                className={inputClass}
                type="file"
                multiple
                accept={ACCEPT_ATTR}
                onChange={onPick}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            />
            <p id={hintId} className={hintClass}>JPG, PNG, HEIC, WEBP, or PDF. Up to 6 files, 8 MB each.</p>
            {files.length ? (
                <ul className={listClass}>
                    {files.map((item, index) => (
                        <li key={`${item.name}-${item.size}-${item.lastModified}`} className={itemClass}>
                            <span>{item.name} ({formatBytes(item.size)})</span>
                            <button type="button" className={removeClass} onClick={() => onRemove(index)} aria-label={`Remove ${item.name}`}>Remove</button>
                        </li>
                    ))}
                </ul>
            ) : null}
            {error ? <p id={errorId} className={bare ? 'fine' : band ? 'text-sm text-white' : 'text-sm text-neutral-800'} role="alert">{error}</p> : null}
        </>
    );
};

const ConsentNotice = ({ className, linkClassName = consentLink }) => (
    <p className={className} data-consent-notice>
        By submitting this form, you agree that {company.name} may call and text you at the number you provided, including by automated means, about your project and estimate. Consent is not a condition of purchase. Message and data rates may apply; message frequency varies. Reply STOP to opt out or HELP for help. We never sell your information. See our{' '}
        <Link to="/privacy/" className={linkClassName}>Privacy Policy</Link>.
    </p>
);

const QuoteForm = ({ defaultService = '', defaultCity = '', compact = false, bare = false, sourcePage = '', variant = 'default', idPrefix = 'qf', hideChrome = false, aside = null }) => {
    const location = useLocation();
    const [form, setForm] = useState({
        ...empty,
        service: normalizeProjectType(defaultService),
        city: defaultCity,
        timeline: bare ? 'Within 3 months' : '',
        budget: bare ? 'Not sure yet' : '',
    });
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const [files, setFiles] = useState([]);
    const [fileError, setFileError] = useState('');

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const onPick = (event) => {
        const picked = Array.from(event.target.files || []);
        event.target.value = '';
        const next = mergeFiles(files, picked);
        setFiles(next.files);
        setFileError(next.error);
        if (status === 'error') {
            setStatus('idle');
            setError('');
        }
    };

    const onRemove = (index) => {
        setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index));
        setFileError('');
        if (status === 'error') {
            setStatus('idle');
            setError('');
        }
    };

    const submit = async (e) => {
        e.preventDefault();
        const problem = selectionError(files);
        if (problem) {
            setFileError(problem);
            return;
        }
        setStatus('loading');
        setError('');
        try {
            const attachments = [];
            if (files.length) {
                const { upload } = await import('@vercel/blob/client');
                for (const item of files) {
                    const inspected = inspectFile(item);
                    const blob = await upload(uploadPathname(item.name), item, {
                        access: 'private',
                        handleUploadUrl: '/api/estimate-upload/',
                        contentType: inspected.contentType,
                    });
                    attachments.push({
                        pathname: blob.pathname,
                        filename: item.name,
                        size: item.size,
                    });
                }
            }
            const response = await fetch('/api/estimate/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...form,
                    source_page: sourcePage || location.pathname,
                    ...(attachments.length ? { attachments } : {}),
                }),
            });
            const payload = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(payload.error || 'We could not send that. Please call us and we will take the details by phone.');
            }
            setStatus('done');
            setFiles([]);
            setFileError('');
            setForm({ ...empty, service: normalizeProjectType(defaultService), city: defaultCity });
        } catch (err) {
            setStatus('error');
            const message = err?.message || '';
            const uploadFailed = /client token|presigned URL/i.test(message);
            setError(uploadFailed ? UPLOAD_ERROR : (message || 'We could not send that. Please call us and we will take the details by phone.'));
        }
    };

    if (status === 'done') {
        return (
            <div className="border border-neutral-200 bg-neutral-50 p-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[hsl(var(--brand))]" strokeWidth={2} />
                <h3 className="font-display mt-4 text-2xl font-bold uppercase">Request received</h3>
                <p className="mt-2 text-sm text-neutral-600">
                    An estimator will call you within one business day to schedule the site walkthrough.
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="mt-5 text-sm font-semibold underline">
                    Send another request
                </button>
            </div>
        );
    }

    if (bare) {
        return (
            <form className="form" onSubmit={submit}>
                <input id="qf-company-website" name="company_website" type="text" value={form.company_website} onChange={set('company_website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={honeypotStyle} />
                <div><label htmlFor="qf-name">Full name</label><input id="qf-name" required value={form.name} onChange={set('name')} placeholder="First and last name" /></div>
                <div><label htmlFor="qf-phone">Phone</label><input id="qf-phone" required value={form.phone} onChange={set('phone')} placeholder="(000) 000-0000" /></div>
                <div><label htmlFor="qf-email">Email</label><input id="qf-email" type="email" required value={form.email} onChange={set('email')} placeholder="you@email.com" /></div>
                <div><label htmlFor="qf-city">ZIP code</label><input id="qf-city" value={form.city} onChange={set('city')} placeholder="33613" /></div>
                <ProjectTypes selected={form.service} onSelect={(type) => setForm((current) => ({ ...current, service: type }))} />
                <div>
                    <label htmlFor="qf-timeline">When do you want to start?</label>
                    <select id="qf-timeline" value={form.timeline} onChange={set('timeline')}>
                        <option>Within 3 months</option>
                        <option>3 to 6 months</option>
                        <option>Just planning</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="qf-budget">Interested in financing?</label>
                    <select id="qf-budget" value={form.budget} onChange={set('budget')}>
                        <option>Not sure yet</option>
                        <option>Yes</option>
                        <option>No</option>
                    </select>
                </div>
                <div className="full"><FilePicker id="qf-files" appearance="bare" files={files} onPick={onPick} onRemove={onRemove} error={fileError} /></div>
                {status === 'error' ? <p className="full fine">{error}</p> : null}
                <div className="full"><button className="btn btn-primary" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Request My Estimate'}</button></div>
                <ConsentNotice className="full fine leading-relaxed" />
            </form>
        );
    }

    if (variant === 'tight' || variant === 'band') {
        const pid = (name) => `${idPrefix}-${name}`;
        const band = variant === 'band';
        const control = band
            ? 'min-h-[40px] w-full min-w-0 border border-white/25 bg-white px-2.5 text-sm text-[#111111] outline-none focus:border-[var(--sand)]'
            : 'min-h-[40px] w-full min-w-0 border border-neutral-300 bg-white px-2.5 text-sm text-[#111111] outline-none focus:border-[hsl(var(--brand))]';
        const controlStyle = { color: '#111111', backgroundColor: '#ffffff' };
        const lab = band
            ? 'text-[10px] font-bold uppercase tracking-widest text-[#d7e0ec]'
            : 'text-[10px] font-bold uppercase tracking-widest text-neutral-600';
        const cell = (name, labelText, controlNode, className = '') => (
            <div className={`grid min-w-0 gap-1 ${className}`}>
                <label className={lab} htmlFor={pid(name)}>{labelText}</label>
                {controlNode}
            </div>
        );
        const painted = (node) => React.cloneElement(node, { style: controlStyle });

        const fields = (
            <>
                {hideChrome || aside ? null : (
                    <>
                        <p className={`font-display font-bold uppercase ${band ? 'text-lg text-white' : 'text-lg text-[#111]'}`}>Request your free quote</p>
                        <p className={`mt-0.5 text-xs ${band ? 'text-[#d7e0ec]' : 'text-neutral-600'}`}>No obligation. Licensed and local.</p>
                    </>
                )}
                <div className={`${hideChrome || aside ? '' : 'mt-3'} grid grid-cols-1 gap-2 sm:grid-cols-2 ${band ? 'lg:grid-cols-5' : ''}`}>
                    {cell('name', 'Full name', painted(<input id={pid('name')} required value={form.name} onChange={set('name')} className={control} placeholder="Your name" />))}
                    {band ? cell('phone', 'Phone', painted(<input id={pid('phone')} required value={form.phone} onChange={set('phone')} className={control} placeholder="(813) 555-0100" />)) : null}
                    {cell('email', 'Email', painted(<input id={pid('email')} type="email" required value={form.email} onChange={set('email')} className={control} placeholder="you@email.com" />))}
                    {band ? null : cell('phone', 'Phone', painted(<input id={pid('phone')} required value={form.phone} onChange={set('phone')} className={control} placeholder="(813) 555-0100" />))}
                    {cell('city', 'Project location', painted(
                        <select id={pid('city')} value={form.city} onChange={set('city')} className={control}>
                            <option value="">Select area</option>
                            {areas.map((a) => <option key={a.slug} value={a.city}>{a.city}</option>)}
                            <option value="Other">Other / nearby</option>
                        </select>
                    ))}
                    <div className={`min-w-0 sm:col-span-2 ${band ? 'lg:col-span-5' : ''}`}>
                        <ProjectTypes
                            legendClassName={lab}
                            selected={form.service}
                            onSelect={(type) => setForm((current) => ({ ...current, service: type }))}
                        />
                    </div>
                    {cell('budget', 'Budget range', painted(
                        <select id={pid('budget')} value={form.budget} onChange={set('budget')} className={control}>
                            <option value="">Select range</option>
                            <option value="Under $50k">Under $50k</option>
                            <option value="$50k–$150k">$50k–$150k</option>
                            <option value="$150k–$400k">$150k–$400k</option>
                            <option value="$400k+">$400k+</option>
                        </select>
                    ))}
                    {cell('timeline', 'Desired start', painted(
                        <select id={pid('timeline')} value={form.timeline} onChange={set('timeline')} className={control}>
                            <option value="">Select timeline</option>
                            <option value="ASAP">As soon as possible</option>
                            <option value="1–3 months">1–3 months</option>
                            <option value="3–6 months">3–6 months</option>
                            <option value="Planning stage">Still planning</option>
                        </select>
                    ), band ? '' : 'sm:col-span-2')}
                    <div className={`grid min-w-0 gap-1 sm:col-span-2 ${band ? 'lg:col-span-5' : ''}`}>
                        <FilePicker id={pid('files')} appearance={band ? 'band' : 'field'} labelClassName={lab} files={files} onPick={onPick} onRemove={onRemove} error={fileError} />
                    </div>
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className={`flex min-h-[40px] items-center justify-center px-3 text-[13px] font-bold uppercase tracking-wide disabled:opacity-70 ${band ? 'order-last bg-[var(--sand)] text-[#111] sm:col-span-2 lg:order-none lg:col-span-1 lg:self-end' : 'bg-[hsl(var(--brand))] text-white sm:col-span-2'}`}
                    >
                        {status === 'loading' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {status === 'loading' ? 'Sending…' : 'Get My Free Estimate'}
                    </button>
                </div>
            </>
        );

        if (aside) {
            return (
                <form onSubmit={submit}>
                    <input id={pid('company-website')} name="company_website" type="text" value={form.company_website} onChange={set('company_website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={honeypotStyle} />
                    <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
                        <div className="min-w-0">{aside}</div>
                        <div className="border border-neutral-200 bg-white p-4 md:p-5">
                            <p className="font-display text-lg font-bold uppercase text-[#111]">Request your free quote</p>
                            <p className="mt-0.5 text-xs text-neutral-600">No obligation. Licensed and local.</p>
                            <div className="mt-3">{fields}</div>
                        </div>
                    </div>
                    {status === 'error' && (
                        <p className="mt-3 flex items-start gap-2 border border-neutral-300 bg-neutral-50 p-2 text-sm text-neutral-800">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                        </p>
                    )}
                    <ConsentNotice className="mt-3 text-[13px] leading-relaxed text-[var(--slate)]" />
                </form>
            );
        }

        return (
            <form onSubmit={submit} className={hideChrome ? '' : 'border border-neutral-200 bg-white p-4 md:p-5'}>
                <input id={pid('company-website')} name="company_website" type="text" value={form.company_website} onChange={set('company_website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={honeypotStyle} />
                {fields}
                {status === 'error' && (
                    <p className={`mt-3 flex items-start gap-2 p-2 text-sm ${band ? 'bg-white text-[#111]' : 'border border-neutral-300 bg-neutral-50 text-neutral-800'}`}>
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                    </p>
                )}
                <ConsentNotice
                    className={band ? 'mt-3 text-[13px] leading-relaxed text-[#e7edf5]' : 'mt-3 text-[13px] leading-relaxed text-[var(--slate)]'}
                    linkClassName={band ? 'font-semibold text-[var(--sand)] underline decoration-white/40 underline-offset-2' : consentLink}
                />
            </form>
        );
    }

    return (
        <form onSubmit={submit} className="border border-neutral-200 bg-white p-6 md:p-8">
            <input id="qf-company-website" name="company_website" type="text" value={form.company_website} onChange={set('company_website')} tabIndex={-1} autoComplete="off" aria-hidden="true" style={honeypotStyle} />
            <p className="font-display text-2xl font-bold uppercase">Request your free quote</p>
            <p className="mt-1 text-sm text-neutral-600">No obligation. Licensed and local.</p>

            <div className={`mt-6 grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
                <div className="grid gap-2">
                    <label className={label} htmlFor="qf-name">Full name</label>
                    <input id="qf-name" required value={form.name} onChange={set('name')} className={field} placeholder="Your name" />
                </div>
                <div className="grid gap-2">
                    <label className={label} htmlFor="qf-email">Email</label>
                    <input id="qf-email" type="email" required value={form.email} onChange={set('email')} className={field} placeholder="you@email.com" />
                </div>
                <div className="grid gap-2">
                    <label className={label} htmlFor="qf-phone">Phone</label>
                    <input id="qf-phone" required value={form.phone} onChange={set('phone')} className={field} placeholder="(813) 555-0100" />
                </div>
                <div className="grid gap-2">
                    <label className={label} htmlFor="qf-city">Project location</label>
                    <select id="qf-city" value={form.city} onChange={set('city')} className={field}>
                        <option value="">Select area</option>
                        {areas.map((a) => <option key={a.slug} value={a.city}>{a.city}</option>)}
                        <option value="Other">Other / nearby</option>
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <ProjectTypes
                        legendClassName={label}
                        selected={form.service}
                        onSelect={(type) => setForm((current) => ({ ...current, service: type }))}
                    />
                </div>
                <div className="grid gap-2">
                    <label className={label} htmlFor="qf-budget">Budget range</label>
                    <select id="qf-budget" value={form.budget} onChange={set('budget')} className={field}>
                        <option value="">Select range</option>
                        <option value="Under $50k">Under $50k</option>
                        <option value="$50k–$150k">$50k–$150k</option>
                        <option value="$150k–$400k">$150k–$400k</option>
                        <option value="$400k+">$400k+</option>
                    </select>
                </div>
                <div className="grid gap-2 sm:col-span-2">
                    <label className={label} htmlFor="qf-timeline">Desired start</label>
                    <select id="qf-timeline" value={form.timeline} onChange={set('timeline')} className={field}>
                        <option value="">Select timeline</option>
                        <option value="ASAP">As soon as possible</option>
                        <option value="1–3 months">1–3 months</option>
                        <option value="3–6 months">3–6 months</option>
                        <option value="Planning stage">Still planning</option>
                    </select>
                </div>
                <div className="grid gap-2 sm:col-span-2">
                    <FilePicker id="qf-files" appearance="field" labelClassName={label} files={files} onPick={onPick} onRemove={onRemove} error={fileError} />
                </div>
            </div>

            {status === 'error' && (
                <p className="mt-4 flex items-start gap-2 border border-neutral-300 bg-neutral-50 p-3 text-sm text-neutral-800">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
                </p>
            )}

            <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 bg-[hsl(var(--brand))] px-6 text-sm font-bold uppercase tracking-wide text-[hsl(var(--brand-foreground))] transition-transform hover:-translate-y-px active:translate-y-0 disabled:opacity-70"
            >
                {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
                {status === 'loading' ? 'Sending…' : 'Get My Free Estimate'}
            </button>
            <ConsentNotice className="mt-3 text-sm leading-relaxed text-[var(--slate)]" />
        </form>
    );
};

export default QuoteForm;
