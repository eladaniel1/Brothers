import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { services, areas, company } from '@/data/site';

const empty = { name: '', email: '', phone: '', city: '', service: '', budget: '', timeline: '', message: '', company_website: '' };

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

const projectTypes = ['Kitchen', 'Bathroom', 'Addition', 'Whole home', 'Concrete', 'Other'];

const consentLink = 'font-semibold text-[var(--navy)] underline decoration-[var(--sand-600)] underline-offset-2 hover:text-[var(--bronze)]';

const ConsentNotice = ({ className }) => (
    <p className={className} data-consent-notice>
        By submitting this form, you agree that {company.name} may call and text you at the number you provided, including by automated means, about your project and estimate. Consent is not a condition of purchase. Message and data rates may apply; message frequency varies. Reply STOP to opt out or HELP for help. We never sell your information. See our{' '}
        <Link to="/privacy/" className={consentLink}>Privacy Policy</Link>.
    </p>
);

const QuoteForm = ({ defaultService = '', defaultCity = '', compact = false, bare = false, sourcePage = '', serviceChoices = [] }) => {
    const location = useLocation();
    const [form, setForm] = useState({
        ...empty,
        service: defaultService,
        city: defaultCity,
        timeline: bare ? 'Within 3 months' : '',
        budget: bare ? 'Not sure yet' : '',
    });
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        setError('');
        try {
            const response = await fetch('/api/estimate/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, source_page: sourcePage || location.pathname }),
            });
            const payload = await response.json().catch(() => ({}));
            if (!response.ok) {
                throw new Error(payload.error || 'We could not send that. Please call us and we will take the details by phone.');
            }
            setStatus('done');
            setForm({ ...empty, service: defaultService, city: defaultCity });
        } catch (err) {
            setStatus('error');
            setError(err?.message || 'We could not send that. Please call us and we will take the details by phone.');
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
                <fieldset className="full">
                    <legend>Project type</legend>
                    <div className="chips">
                        {projectTypes.map((type) => (
                            <button type="button" key={type} className={form.service === type ? 'on' : undefined} onClick={() => setForm((current) => ({ ...current, service: type }))}>{type}</button>
                        ))}
                    </div>
                </fieldset>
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
                <div className="full"><label htmlFor="qf-message">About the project</label><textarea id="qf-message" value={form.message} onChange={set('message')} placeholder="What do you want done?" /></div>
                {status === 'error' ? <p className="full fine">{error}</p> : null}
                <div className="full"><button className="btn btn-primary" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Request My Estimate'}</button></div>
                <ConsentNotice className="full fine leading-relaxed" />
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
                <div className="grid gap-2">
                    <label className={label} htmlFor="qf-service">Service needed</label>
                    <select id="qf-service" value={form.service} onChange={set('service')} className={field}>
                        <option value="">Select service</option>
                        {[...new Set([...serviceChoices, ...services.map((s) => s.title)])].map((title) => <option key={title} value={title}>{title}</option>)}
                        <option value="Other">Something else</option>
                    </select>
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
                    <label className={label} htmlFor="qf-message">Project details</label>
                    <textarea id="qf-message" rows={4} value={form.message} onChange={set('message')} className={`${field} min-h-[120px]`} placeholder="Square footage, scope, drawings, building type..." />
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
