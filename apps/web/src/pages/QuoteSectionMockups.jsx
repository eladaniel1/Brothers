import React from 'react';
import { Helmet } from 'react-helmet';
import SiteLayout from '@/components/SiteLayout';
import QuoteForm from '@/components/QuoteForm';
import { company } from '@/data/site';

const heading = 'Get a refacing price from the boxes you have';
const intro = 'We measure every box, check them for swell and square, and tell you whether a reface, a refinish, or new cabinets is the honest scope. The proposal is line-item, with a two-year workmanship warranty.';
const checks = [
    'Measure on site, then a written scope',
    'Line-item proposal, usually within five business days',
    'Changes are written change orders before the work',
];

const formProps = {
    defaultService: 'Cabinet refacing',
    defaultCity: 'Hillsborough County',
    serviceChoices: ['Cabinet refacing'],
    sourcePage: '/mockups/quote-section/',
};

const Check = () => (
    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
        <rect width="16" height="16" fill="#0f223d" />
        <path d="M3.5 8.2 6.4 11l6.1-6.2" fill="none" stroke="#F3EEE4" strokeWidth="1.8" />
    </svg>
);

const Context = ({ children, edge }) => (
    <div className={`bg-white ${edge === 'top' ? 'border-b' : 'border-t'} border-neutral-200`}>
        <div className="wrap py-3">
            <p className="max-w-3xl text-sm leading-snug text-neutral-600">{children}</p>
        </div>
    </div>
);

const OptionLabel = ({ k, name }) => (
    <div className="bg-[var(--cream)]">
        <div className="wrap flex items-baseline gap-3 py-2">
            <span className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[var(--navy)]">{k}</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--bronze)]">{name}</span>
        </div>
    </div>
);

const QuoteSectionMockups = () => (
    <SiteLayout>
        <Helmet>
            <title>Quote section mockups | Brothers Remodelers</title>
            <meta name="description" content="Temporary preview of three tighter quote sections. Not part of the public site." />
            <meta name="robots" content="noindex, nofollow" />
        </Helmet>
        <div className="border-b border-neutral-200 bg-white">
            <div className="wrap py-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--bronze)]">Preview only · not in the nav or sitemap</p>
                <h1 className="font-display mt-1 text-[2rem] font-bold uppercase leading-none text-[var(--ink)]" style={{ fontSize: '2rem' }}>Quote section options</h1>
            </div>
        </div>

        <article data-mockup="a">
            <OptionLabel k="A" name="Compact two columns" />
            <Context edge="top">If a door is warped, swollen, or delaminating, paint will not make it square. We say so at the measure.</Context>
            <section className="bg-[var(--paper)]">
                <div className="wrap py-6 lg:py-7">
                    <QuoteForm
                        {...formProps}
                        variant="tight"
                        idPrefix="qa"
                        aside={(
                            <>
                                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--bronze)]">Free estimate</p>
                                <h2 className="font-display mt-1 font-bold uppercase text-[#111]" style={{ fontSize: '1.7rem', lineHeight: 1.02 }}>{heading}</h2>
                                <p className="mt-2 text-sm leading-snug text-neutral-700">{intro}</p>
                                <dl className="mt-3 grid gap-2 border-y border-neutral-300 py-2.5 sm:grid-cols-3">
                                    <div>
                                        <dt className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">License</dt>
                                        <dd className="font-display text-lg font-bold leading-none text-[var(--navy)]">{company.licenseNumber}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Warranty</dt>
                                        <dd className="font-display text-lg font-bold leading-none text-[var(--navy)]">2-year workmanship</dd>
                                    </div>
                                    <div>
                                        <dt className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Call</dt>
                                        <dd className="font-display text-lg font-bold leading-none">
                                            <a className="text-[var(--navy)]" href={company.phoneHref}>{company.phone}</a>
                                        </dd>
                                    </div>
                                </dl>
                                <ul className="mt-2.5 space-y-1.5">
                                    {checks.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm leading-snug text-neutral-800">
                                            <Check />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    />
                </div>
            </section>
            <Context edge="bottom">Brothers Remodelers serves Hillsborough, Pinellas, Pasco, Manatee and Sarasota counties.</Context>
        </article>

        <article data-mockup="b">
            <OptionLabel k="B" name="Navy band, inline fields" />
            <Context edge="top">Boxes stay when they are solid and the sink and appliances stay on their centers.</Context>
            <section className="bg-[var(--navy)] text-white">
                <div className="wrap py-5 lg:py-6">
                    <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
                        <h2 className="font-display font-bold uppercase text-white" style={{ fontSize: '1.55rem', lineHeight: 1, color: '#fff' }}>{heading}</h2>
                        <p className="text-sm text-[#d7e0ec]">
                            <a className="font-semibold text-[var(--sand)]" href={company.phoneHref}>{company.phone}</a>
                            {' · '}
                            {company.licenseNumber}
                            {' · '}
                            2-year workmanship warranty
                        </p>
                    </div>
                    <QuoteForm {...formProps} variant="band" idPrefix="qb" hideChrome />
                </div>
            </section>
            <Context edge="bottom">The office is at {company.address}.</Context>
        </article>

        <article data-mockup="c">
            <OptionLabel k="C" name="Centered form card" />
            <Context edge="top">A door-only reface that does not move plumbing often does not need a building permit.</Context>
            <section className="bg-[var(--paper)]">
                <div className="wrap py-5 lg:py-6">
                    <div className="mx-auto w-full max-w-[760px] border border-neutral-200 bg-white px-4 py-4 md:px-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--bronze)]">Free estimate</p>
                        <h2 className="font-display mt-1 font-bold uppercase text-[var(--ink)]" style={{ fontSize: '1.55rem', lineHeight: 1.02 }}>{heading}</h2>
                        <p className="mt-1 text-sm text-neutral-600">No obligation. License {company.licenseNumber}. Two-year workmanship warranty. <a className="font-semibold text-[var(--navy)]" href={company.phoneHref}>{company.phone}</a></p>
                        <div className="mt-3">
                            <QuoteForm {...formProps} variant="tight" idPrefix="qc" hideChrome />
                        </div>
                    </div>
                </div>
            </section>
            <Context edge="bottom">The proposal is line-item, usually within five business days of the visit.</Context>
        </article>
    </SiteLayout>
);

export default QuoteSectionMockups;
