import React from 'react';
import LocalTradeLinks from '@/components/LocalTradeLinks';
import { Helmet } from 'react-helmet';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import SiteLayout, { CtaBand, PageHero, Section } from '@/components/SiteLayout';
import GetEstimateCTA from '@/components/GetEstimateCTA';
import { cityImage, company } from '@/data/site';
import { SITE, areaGraph } from '@/data/schema';
import { getHillsboroughCity } from '@/data/cities';

const crumbs = (name) => [
    { label: 'Areas We Serve', to: '/areas-we-serve' },
    { label: 'Hillsborough County', to: '/areas-we-serve/hillsborough' },
    { label: name },
];

const homeownerInfo = [
    ['Define the scope in writing', 'A written scope states what is included and what is not. It keeps bids comparable and prevents mid-project surprises.'],
    ['Compare estimates line by line', 'A line-item proposal with stated allowances is easier to evaluate than a single bottom line. Ask what is fixed price and what is allowance-based.'],
    ['Select finishes before demolition', 'Cabinetry, stone and glazing carry the longest lead times. Locking selections early is the single best way to protect a schedule.'],
    ['Confirm who pulls permits', 'Structural, electrical, plumbing and glazing work typically requires permits. Agree in writing on who files them and who is present for inspections.'],
    ['Ask how the site is protected', 'If you are staying in the house during work, confirm dust containment, floor protection and daily cleanup before the contract is signed.'],
    ['Set a communication rhythm', 'A weekly schedule, photo updates and a named person who answers the phone keep a renovation predictable.'],
    ['Understand the change-order policy', 'Ask what happens when something behind a wall changes the work. A written, priced change order before work proceeds is the honest answer.'],
    ['Plan the timeline around inspections', 'Municipal inspection windows and material lead times shape the calendar more than labor does. Ask for an outline schedule that accounts for both.'],
];

const process = [
    ['Initial Consultation', 'We walk the house, listen to what you want to change, and talk honestly about budget and sequence.'],
    ['Project Assessment', 'We measure, photograph and flag existing conditions — structure, plumbing, electrical and moisture.'],
    ['Planning & Scope', 'Layouts, finish selections and long-lead items are locked into a written scope before anything is demolished.'],
    ['Estimate & Proposal', 'A line-item fixed-price proposal with allowances stated plainly, usually within five business days.'],
    ['Construction', 'The job runs on a live schedule, with weekly photo updates and protected work areas.'],
    ['Project Completion', 'Sign-offs, punch list, warranty documents and a clean handover you can move into.'],
];


const HillsboroughCityPage = () => {
    const { citySlug } = useParams();
    const city = getHillsboroughCity(citySlug);
    if (!city) return <Navigate to="/areas-we-serve/hillsborough/" replace />;

    const cityUrl = `${SITE}/areas-we-serve/hillsborough/${city.slug}/`;
    const structuredData = [
        areaGraph({
            url: cityUrl,
            name: city.metaTitle,
            description: city.metaDescription,
            serviceName: `Home remodeling in ${city.name}`,
            placeName: city.name,
            placeType: 'City',
            containedIn: 'Hillsborough County, Florida',
            crumbs: [
                { name: 'Home', item: `${SITE}/` },
                { name: 'Areas We Serve', item: `${SITE}/areas-we-serve/` },
                { name: 'Hillsborough County', item: `${SITE}/areas-we-serve/hillsborough/` },
                { name: city.name, item: cityUrl },
            ],
            faqs: city.faqs,
        }),
    ];

    return (
        <SiteLayout>
            <Helmet>
                <title>{city.metaTitle}</title>
                <meta name="description" content={city.metaDescription} />
                {structuredData.map((sd, i) => (
                    <script key={i} type="application/ld+json">{JSON.stringify(sd)}</script>
                ))}
            </Helmet>

            <PageHero
                title={<>{city.name} Home Remodeling &amp; General Contracting</>}
                subtitle={<>{city.heroIntro}</>}
                image={cityImage('hillsborough')}
                imageAlt=""
                crumbs={crumbs(city.name)}
                actions={(
                    <>
                        <Link className="btn btn-primary" to="/quote/">Request a Free Quote</Link>
                        <Link className="btn btn-line" to="/services/">Explore Our Services</Link>
                    </>
                )}
            />

            {/* Direct answer / AEO */}
            <Section width="narrow">
                <h2 className="t-h2">
                    Looking for a Remodeling Contractor in {city.name}, FL?
                </h2>
                <p className="t-body mt-5">{city.quickAnswer}</p>
            </Section>

            {/* Services */}
            <Section width="wide" className="border-t border-neutral-200">
                <h2 className="t-h2">Home Remodeling Services in {city.name}</h2>
                <p className="t-body mt-4">{city.servicesIntro}</p>
                <div className="mt-10 grid w-full items-stretch gap-x-10 gap-y-8 md:grid-cols-2">
                    {city.services.map((s) => (
                        <article key={s.title} className="flex h-full min-w-0 flex-col border-t border-neutral-300 pt-5">
                            <h3 className="t-h4">
                                <Link to={s.to} className="hover:text-[hsl(var(--brand))]">{s.title}</Link>
                            </h3>
                            <p className="t-body mt-2">{s.text}</p>
                            <Link
                                to={s.to}
                                className="text-link mt-auto pt-3"
                            >
                                {s.title} details
                            </Link>
                        </article>
                    ))}
                </div>
            </Section>

            {/* Why homeowners remodel */}
            <Section width="wide" className="bg-neutral-50">
                <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                    <div>
                        <h2 className="t-h2">{city.whyTitle}</h2>
                        <p className="t-body mt-4">{city.whyIntro}</p>
                    </div>
                    <ul className="space-y-5">
                        {city.whyRemodel.map(([title, text]) => (
                            <li key={title} className="flex gap-3 border-b border-neutral-200 pb-5 last:border-0">
                                <Check className="mt-1 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" />
                                <div>
                                    <h3 className="font-semibold">{title}</h3>
                                    <p className="t-body mt-1">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </Section>

            {/* Service area */}
            <Section width="standard">
                <h2 className="t-h2">{city.areaTitle}</h2>
                <div className="t-body mt-5 space-y-4">
                    {city.areaParas.map((p) => (
                        <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                    <p>
                        See the full <Link to="/areas-we-serve/hillsborough/" className="link">Hillsborough County service area page</Link> or
                        browse all <Link to="/areas-we-serve/" className="link">areas we serve</Link> across the Tampa Bay and Sarasota region.
                    </p>
                </div>
            </Section>

            {/* Local homeowner information */}
            <Section width="wide" className="border-t border-neutral-200">
                <h2 className="t-h2">What a {city.name} Homeowner Should Know Before Starting</h2>
                <p className="t-body mt-4">
                    A successful remodel is decided before demolition starts. These are the eight things we tell every
                    homeowner to work through — with us or with any contractor.
                </p>
                <div className="mt-10 grid w-full items-stretch gap-x-10 gap-y-8 md:grid-cols-2">
                    {homeownerInfo.map(([title, text], i) => (
                        <div key={title} className="flex h-full min-w-0 flex-col border-t border-neutral-300 pt-5">
                            <h3 className="t-h4 flex items-center">
                                <span className="mr-3 text-[hsl(var(--brand))]">{i + 1}</span>
                                {title}
                            </h3>
                            <p className="t-body mt-2">{text}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Process */}
            <Section width="wide" className="bg-neutral-50">
                <h2 className="t-h2">Our Remodeling Process</h2>
                <ol className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2">
                    {process.map(([title, text], i) => (
                        <li key={title} className="flex gap-6 border-b border-neutral-200 pb-8 last:border-0">
                            <span className="step-num">{i + 1}</span>
                            <div>
                                <h3 className="t-h3">{title}</h3>
                                <p className="t-body mt-2">{text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </Section>


            {/* Trust */}
            <Section width="wide" className="bg-navy">
                <h2 className="t-h2">Why {city.name} Homeowners Choose Brothers Remodelers</h2>
                <ul className="t-body mt-10 grid gap-3 md:grid-cols-2">
                    <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Florida certified general contractor — license #CGC1542451, fully licensed and insured.</li>
                    <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Written line-item proposals and permit coordination.</li>
                    <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Written line-item proposals and signed change orders before work proceeds.</li>
                    <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Two-year workmanship warranty plus manufacturer warranties, documented at closeout.</li>
                </ul>
                <p className="mt-8 text-sm ">
                    Read <Link to="/reviews/" className="link">client reviews</Link>, learn
                    more <Link to="/about/" className="link">about our company</Link>, or
                    review our <Link to="/safety/" className="link">licensing and insurance documentation</Link>.
                </p>
            </Section>

            {/* FAQ */}
            <Section width="narrow">
                <h2 className="t-h2">Frequently Asked Questions</h2>
                <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                    {city.faqs.map(([q, a]) => (
                        <div key={q} className="py-5">
                            <h3 className="t-h4">{q}</h3>
                            <p className="t-body mt-2">{a}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Quote */}
            <Section width="wide" className="border-t border-neutral-200">
                <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
                    <div>
                        <h2 className="t-h2">Request a Free Quote</h2>
                        <p className="t-body mt-4">
                            Tell us about your {city.name} remodeling project. We walk the site, then send a line-item proposal
                            within five business days — or call and an estimator picks up.
                        </p>
                        <a
                            href={company.phoneHref}
                            className="btn btn-line mt-6"
                        >
                            <Phone className="h-4 w-4" strokeWidth={2.2} />
                            {company.phone}
                        </a>
                        <p className="mt-4 text-sm text-neutral-500">{company.hours} · {company.license}</p>
                    </div>
                    <GetEstimateCTA heading="Get an Estimate" text={`Tell us about your ${city.name} remodeling project and get a free, no-obligation line-item proposal within five business days.`} />
                </div>
            </Section>

            <LocalTradeLinks areaUrl={`/areas-we-serve/hillsborough/${citySlug}`} />
            <CtaBand heading={`Planning a ${city.name} remodeling project?`} text="Send us your scope and we will come out, measure, and return a line-item proposal within five business days." />
        </SiteLayout>
    );
};

export default HillsboroughCityPage;
