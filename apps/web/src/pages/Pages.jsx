import React from 'react';
import { lowerTitle, withArticle } from '@/lib/format';
import { Helmet } from 'react-helmet';
import BrandsSection from '@/components/BrandsSection';
import { LocalCityLinks } from '@/pages/LocalServicePage';
import { brandSchemaFor } from '@/data/brands';
import { SITE, areaGraph, faqPageGraph, pageGraph, serviceHubGraph } from '@/data/schema';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Check, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import SiteLayout, { CtaBand, Eyebrow, PageHero, Section } from '@/components/SiteLayout';
import QuoteForm from '@/components/QuoteForm';
import GulfCoastMap from '@/components/maps/GulfCoastMap';
import GetEstimateCTA from '@/components/GetEstimateCTA';
import ServiceCardGrid from '@/components/ServiceCardGrid';
import TopicHubLinks from '@/components/TopicHubLinks';
import { topicIndex } from '@/data/topicRoutes';
import { areas, company, concreteImage, faqs, heroImage, kitchenImage, officeImage, processSteps, services } from '@/data/site';
import { serviceEnhancements, processStepIcons } from '@/data/serviceEnhancements';
import { cityPageByNeighborhood } from '@/data/cities';
import { neighborhoodToCity } from '@/data/allCities';

const Meta = ({ title, description }) => (
    <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
    </Helmet>
);

const Prose = ({ children }) => <div className="space-y-4 leading-relaxed text-neutral-600">{children}</div>;

const FaqList = ({ items }) => (
    <div className="divide-y divide-neutral-200 border-y border-neutral-200">
        {items.map(([q, a]) => (
            <div key={q} className="py-5">
                <h3 className="font-display text-lg font-bold uppercase">{q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{a}</p>
            </div>
        ))}
    </div>
);

// Verified shared city/community list for the 14 additional service pages.
// City and county names are plain text only — no anchors, links, or buttons.
const serviceCities = [
    {
        county: 'Hillsborough County',
        cities: 'Mango, Palm River-Clair Mel, Progress Village, Egypt Lake-Leto, Lake Magdalene, University area, Temple Terrace, Carrollwood, Northdale, Town ’n’ Country, Brandon, Seffner, Riverview, Gibsonton, Citrus Park, Westchase, Lutz, Valrico, Bloomingdale, Thonotosassa, Apollo Beach, Keystone, Dover, Odessa, Ruskin, FishHawk, Lithia, Plant City, Sun City Center, Wimauma, Balm.',
    },
    {
        county: 'Pinellas County',
        cities: 'Oldsmar, Safety Harbor, Pinellas Park, East Lake, St. Petersburg, Clearwater, Largo, Palm Harbor, Kenneth City, Belleair, Belleair Bluffs, Seminole, Dunedin, Gulfport, South Pasadena, Clearwater Beach, Indian Rocks Beach, Indian Shores, Madeira Beach, Redington Beaches, Treasure Island, St. Pete Beach, Tarpon Springs, Tierra Verde.',
    },
    {
        county: 'Pasco County',
        cities: 'Land O’ Lakes, Wesley Chapel, Trinity, Holiday, Zephyrhills, New Port Richey, San Antonio, Port Richey.',
    },
    {
        county: 'Sarasota County',
        cities: 'Sarasota (downtown, Southside Village, Gulf Gate, Palmer Ranch), Lido Key, St. Armands, Fruitville, Bee Ridge, Siesta Key, Longboat Key, University Park, Lakewood Ranch (Sarasota side), Osprey, Laurel, Nokomis, Venice, South Venice, Warm Mineral Springs, North Port, Englewood.',
    },
    {
        county: 'Manatee County',
        cities: 'Bradenton, Cortez, Bradenton Beach, Holmes Beach, Palmetto, Ellenton, Anna Maria, Myakka City, Parrish.',
    },
];

export const CitiesWeServe = () => (
    <Section width="narrow" className="border-t border-neutral-200">
        <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">Cities We Serve</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
            Brothers Remodelers offers this service across the Tampa Bay and Sarasota region. The communities listed below are the verified cities and neighborhoods we serve, grouped by county.
        </p>
        <dl className="mt-6 space-y-4">
            {serviceCities.map((c) => (
                <div key={c.county} className="border-l-2 border-[hsl(var(--brand))] bg-neutral-50 p-4">
                    <dt className="font-display text-base font-bold uppercase tracking-wide">{c.county}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-neutral-700">{c.cities}</dd>
                </div>
            ))}
        </dl>
    </Section>
);

export const ServicesPage = () => (
    <SiteLayout>
        <Meta title="Construction Services in the Tampa Bay & Sarasota Region | Brothers Remodelers" description="Explore our home remodeling services: whole-home renovations, kitchen and bathroom remodeling, home additions, commercial build-outs, concrete and foundations across the Tampa Bay and Sarasota region." />
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(pageGraph({
                url: `${SITE}/services/`,
                name: 'Construction Services in the Tampa Bay & Sarasota Region | Brothers Remodelers',
                description: 'Explore our home remodeling services: whole-home renovations, kitchen and bathroom remodeling, home additions, commercial build-outs, concrete and foundations across the Tampa Bay and Sarasota region.',
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'Services', item: `${SITE}/services/` },
                ],
            }))}</script>
        </Helmet>
        <PageHero title="Construction Services" subtitle="Licensed home remodeling and general contracting services delivered by one Florida contractor across the Tampa Bay and Sarasota region." image={heroImage} crumbs={[{ label: 'Services' }]} />
        <Section width="wide">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <Eyebrow>What we build</Eyebrow>
                    <h2 className="font-display mt-4 max-w-2xl text-4xl font-bold uppercase leading-tight md:text-5xl">Remodeling services we provide</h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600">One licensed contractor runs every trade on your project, from permits and engineering to final inspection.</p>
                </div>
            </div>
            <ServiceCardGrid items={services} />
            <div className="mt-16">
                <Eyebrow>Specialty pages</Eyebrow>
                <h2 className="font-display mt-4 max-w-2xl text-3xl font-bold uppercase md:text-4xl">Projects and cost guides</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {topicIndex.map((item) => (
                        <li key={item.to} className="min-w-0">
                            <Link to={item.to} className="block h-full min-w-0 border border-neutral-200 p-4 hover:border-[hsl(var(--brand))]">
                                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">{item.group}</p>
                                <h3 className="font-display mt-2 break-words text-lg font-bold uppercase">{item.label}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.blurb}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
        <CtaBand />
    </SiteLayout>
);

export const ServiceDetailPage = () => {
    const { slug } = useParams();
    const service = services.find((s) => s.slug === slug);
    if (!service) return <Navigate to="/services/" replace />;

    const metaTitle = service.metaTitle || `${service.title} in the Tampa Bay & Sarasota Region | Brothers Remodelers`;
    const metaDescription = service.metaDescription || `${service.summary} Licensed and insured ${lowerTitle(service.title)} contractors serving Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties.`;
    const canonicalUrl = `https://brothersremodelers.com/services/${service.slug}/`;
    const enh = serviceEnhancements[service.slug];
    const hubSchema = serviceHubGraph({
        slug: service.slug,
        serviceType: service.title,
        name: metaTitle,
        description: metaDescription,
        summary: service.summary,
        brand: brandSchemaFor(service.slug),
        faqs: service.faqs,
    });

    return (
        <SiteLayout>
            <Helmet>
                <title>{metaTitle}</title>
                <meta name="description" content={metaDescription} />
                <link rel="canonical" href={canonicalUrl} />
                <script type="application/ld+json">{JSON.stringify(hubSchema)}</script>
            </Helmet>
            <PageHero title={service.title} subtitle={service.summary} image={service.image} crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]} />
            <Section width="wide">
                <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                    <div>
                        <Eyebrow>Overview</Eyebrow>
                        <h2 className="font-display mt-4 text-3xl font-bold uppercase md:text-4xl">{service.title} done right the first time</h2>
                        <Prose>
                            <p className="mt-4">{service.intro}</p>
                        </Prose>

                        {enh && (
                            <div className="mt-8 border-l-2 border-[hsl(var(--brand))] bg-neutral-50 p-5">
                                <p className="text-sm font-bold uppercase tracking-widest text-neutral-500">At a glance</p>
                                <dl className="mt-3 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                                    <div>
                                        <dt className="font-semibold text-neutral-800">Typical timeline</dt>
                                        <dd className="text-neutral-600">{enh.timeline}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-neutral-800">Permits required</dt>
                                        <dd className="text-neutral-600">{enh.permitTypes}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-neutral-800">Main cost drivers</dt>
                                        <dd className="text-neutral-600">{enh.costDrivers}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-neutral-800">Warranty</dt>
                                        <dd className="text-neutral-600">Two-year workmanship warranty plus manufacturer coverage on installed products.</dd>
                                    </div>
                                </dl>
                            </div>
                        )}

                        <h3 className="font-display mt-10 text-2xl font-bold uppercase">What is included</h3>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {service.scope.map((item) => (
                                <li key={item} className="flex gap-2 border border-neutral-200 p-3 text-sm text-neutral-700">
                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" />{item}
                                </li>
                            ))}
                        </ul>

                        {service.options && service.options.length > 0 && (
                            <>
                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">Service options &amp; benefits</h3>
                                <dl className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                                    {service.options.map(([term, desc]) => (
                                        <div key={term} className="py-5">
                                            <dt className="font-display text-lg font-bold uppercase">{term}</dt>
                                            <dd className="mt-2 text-sm leading-relaxed text-neutral-600">{desc}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </>
                        )}

                        {service.processSteps && service.processSteps.length > 0 && (
                            <>
                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">Our {lowerTitle(service.title)} process</h3>
                                <ol className="mt-6 grid gap-6 sm:grid-cols-2">
                                    {service.processSteps.map(([title, text], i) => {
                                        const StepIcon = enh ? processStepIcons[i % processStepIcons.length] : null;
                                        return (
                                        <li key={title} className="border-t-2 border-[hsl(var(--brand))] pt-4">
                                            {StepIcon ? (
                                                <div className="flex items-center gap-3">
                                                    <StepIcon className="h-5 w-5 text-[hsl(var(--brand))]" strokeWidth={2} />
                                                    <span className="font-display text-sm font-bold uppercase tracking-widest text-neutral-500">Step 0{i + 1}</span>
                                                </div>
                                            ) : (
                                                <span className="font-display text-sm font-bold uppercase tracking-widest text-neutral-500">Step 0{i + 1}</span>
                                            )}
                                            <h4 className="font-display mt-2 text-lg font-bold uppercase">{title}</h4>
                                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
                                        </li>
                                        );
                                    })}
                                </ol>
                            </>
                        )}

                        <BrandsSection slug={service.slug} title={service.title} />

                        <LocalCityLinks slug={service.slug} />

                        {service.floridaNotes && service.floridaNotes.length > 0 && (
                            <>
                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">Florida considerations</h3>
                                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                                    Building in the Tampa Bay and Sarasota region comes with conditions that affect scope, cost and permitting. These are the issues that most often affect {lowerTitle(service.title)} projects here.
                                </p>
                                <div className="mt-6 grid gap-6 md:grid-cols-2">
                                    {service.floridaNotes.map(([title, text]) => (
                                        <div key={title} className="border-l-2 border-[hsl(var(--brand))] bg-neutral-50 p-5">
                                            <h4 className="font-display text-lg font-bold uppercase">{title}</h4>
                                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {enh && (
                            <>
                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">What affects the cost of {lowerTitle(service.title)}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                                    Every estimate is built from the same line items. Knowing what drives them helps you compare bids fairly and decide where to invest.
                                </p>
                                <dl className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
                                    {enh.costFactors.map(([term, desc]) => (
                                        <div key={term} className="py-5">
                                            <dt className="font-display text-lg font-bold uppercase">{term}</dt>
                                            <dd className="mt-2 text-sm leading-relaxed text-neutral-600">{desc}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <p className="mt-5 text-sm leading-relaxed text-neutral-600">
                                    After a walkthrough and scope conversation, we return a written line-item proposal — usually within five business days. Allowances for owner-selected finishes are stated plainly, and payments follow completed milestones. See how owners fund projects on our{' '}
                                    <Link to="/financing/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">financing page</Link>.
                                </p>

                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">Permits and inspections</h3>
                                <div className="mt-3 space-y-4 leading-relaxed text-neutral-600">
                                    <p>
                                        {service.title} work in Florida is governed by the Florida Building Code. If you live inside city limits — Tampa, St. Petersburg, Clearwater, Sarasota, Bradenton — the permit runs through the city’s building department. In unincorporated areas it goes through the county. Each department sets its own review times and inspection windows, which is why we file early and order long-lead materials during pre-construction.
                                    </p>
                                    <p>
                                        We schedule every required inspection and keep the records in your closeout package, alongside sign-offs and warranty documents. Read more about our{' '}
                                        <Link to="/safety/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">licensing, insurance and site safety standards</Link>.
                                    </p>
                                </div>

                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">How to choose a {lowerTitle(service.title)} contractor</h3>
                                <div className="mt-4 space-y-4 leading-relaxed text-neutral-600">
                                    <p>
                                        The contractor you hire matters more than any single finish. Before signing, confirm the following:
                                    </p>
                                    <ul className="space-y-2">
                                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" /><span><strong className="text-neutral-800">Verify the license.</strong> A Florida Certified General Contractor (CGC) number can be confirmed through the state DBPR online license check. Ours is {company.licenseNumber}.</span></li>
                                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" /><span><strong className="text-neutral-800">Ask for certificates of insurance.</strong> General liability and workers' compensation should be sent directly to your HOA, lender or landlord — not handed over as a photocopy.</span></li>
                                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" /><span><strong className="text-neutral-800">Require a line-item proposal.</strong> Fixed pricing with stated allowances lets you compare bids on equal terms and exposes where money is hidden in a single lump sum.</span></li>
                                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" /><span><strong className="text-neutral-800">Ask for the schedule in writing.</strong> A written schedule and weekly updates are what keep a project moving.</span></li>
                                        <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" /><span><strong className="text-neutral-800">Get the warranty in writing.</strong> Workmanship coverage and manufacturer warranties should be documented in a closeout package at handover, not promised verbally.</span></li>
                                    </ul>
                                    <p>
                                        See completed work in our{' '}
                                        <Link to="/projects/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">project gallery</Link>, or read what other owners say on our{' '}
                                        <Link to="/reviews/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">reviews page</Link>.
                                    </p>
                                </div>

                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">Why homeowners hire Brothers Remodelers</h3>
                                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                    {[
                                        [ShieldCheck, 'Licensed & insured', `${company.license}. Certificates issued to your HOA or lender on request.`],
                                        [enh.whyIcon, enh.whyTitle, enh.whyText],
                                        [Clock, 'On-schedule builds', 'A live schedule and weekly photo updates.'],
                                        [Check, 'Two-year warranty', 'Workmanship warranty plus manufacturer warranties, documented at closeout.'],
                                    ].map(([Icon, title, text]) => (
                                        <div key={title} className="flex gap-3 border border-neutral-200 p-4">
                                            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[hsl(var(--brand))]" strokeWidth={2} />
                                            <div>
                                                <h4 className="font-semibold">{title}</h4>
                                                <p className="mt-1 text-sm text-neutral-600">{text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        <h3 className="font-display mt-12 text-2xl font-bold uppercase">Cities we serve</h3>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                            We provide {lowerTitle(service.title)} for homeowners and property owners across the Tampa Bay and Sarasota region. Select a county below to see the communities we serve, or browse the full{' '}
                            <Link to="/areas-we-serve/" className="font-semibold text-[hsl(var(--ink))] underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Areas We Serve</Link> page.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {areas.map((a) => (
                                <Link key={a.slug} to={a.path ?? `/areas-we-serve/${a.slug}`} className="border border-neutral-300 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                                    {a.city}
                                </Link>
                            ))}
                        </div>

                        <TopicHubLinks id={service.slug} />

                        {service.relatedServices && service.relatedServices.length > 0 && (
                            <>
                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">Related services</h3>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {service.relatedServices.map((s) => (
                                        <Link key={s.slug} to={`/services/${s.slug}`} className="border border-neutral-300 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                                            {s.label}
                                        </Link>
                                    ))}
                                </div>
                            </>
                        )}

                        <h3 className="font-display mt-12 text-2xl font-bold uppercase">Questions we get asked</h3>
                        <div className="mt-4"><FaqList items={service.faqs} /></div>

                        <h3 className="font-display mt-12 text-2xl font-bold uppercase">Plan your {lowerTitle(service.title)} project</h3>
                        <div className="mt-4 space-y-4 leading-relaxed text-neutral-600">
                            <p>
                                Ready to move forward? The fastest path is a free site walkthrough — we measure, confirm scope and return a written line-item proposal within five business days.{' '}
                                <Link to="/quote/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Request a free quote</Link> or{' '}
                                <Link to="/contact/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">contact our office</Link> directly.
                            </p>
                        </div>

                        {enh && (
                            <>
                                <h3 className="font-display mt-12 text-2xl font-bold uppercase">Where we work</h3>
                                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                                    We provide {lowerTitle(service.title)} across the Tampa Bay and Sarasota region, including{' '}
                                    <Link to="/areas-we-serve/hillsborough/tampa/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Tampa</Link>,{' '}
                                    <Link to="/areas-we-serve/pinellas/st-petersburg/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">St. Petersburg</Link>,{' '}
                                    <Link to="/areas-we-serve/pasco/wesley-chapel/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Wesley Chapel</Link>,{' '}
                                    <Link to="/areas-we-serve/sarasota/sarasota/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Sarasota</Link>{' '}
                                    and{' '}
                                    <Link to="/areas-we-serve/manatee/bradenton/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Bradenton</Link>.{' '}
                                    See the full list on our{' '}
                                    <Link to="/areas-we-serve/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">areas we serve page</Link>.
                                </p>
                            </>
                        )}
                    </div>
                    <div className="lg:sticky lg:top-32 lg:self-start">
                        <GetEstimateCTA heading="Get an Estimate" text={`Request a free, no-obligation line-item proposal for your ${lowerTitle(service.title)} project within five business days.`} />
                    </div>
                </div>
            </Section>
            <CtaBand heading={`Get ${withArticle(lowerTitle(service.title))} estimate`} />
            <CitiesWeServe />
        </SiteLayout>
    );
};

export const AreasPage = () => (
    <SiteLayout>
        <Meta title="Areas We Serve | Tampa Bay & Sarasota Home Remodelers | Brothers Remodelers" description="Brothers Remodelers serves Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties with licensed general contracting, renovations and concrete work." />
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(pageGraph({
                url: `${SITE}/areas-we-serve/`,
                name: 'Areas We Serve | Tampa Bay & Sarasota Home Remodelers | Brothers Remodelers',
                description: 'Brothers Remodelers serves Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties with licensed general contracting, renovations and concrete work.',
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'Areas We Serve', item: `${SITE}/areas-we-serve/` },
                ],
            }))}</script>
        </Helmet>
        <PageHero title="Areas We Serve" subtitle="Hillsborough, Pinellas, Pasco, Manatee and Sarasota counties." image={officeImage} crumbs={[{ label: 'Areas We Serve' }]} />
        <section className="sec"><div className="wrap"><GulfCoastMap /></div></section>
        <Section width="wide">
            <div className="grid gap-8 md:grid-cols-2">
                {areas.map((a) => (
                    <article key={a.slug} className="border border-neutral-200">
                        <img src={a.image} alt={`${a.city} construction project`} className="h-52 w-full object-cover" />
                        <div className="p-6">
                            <h2 className="font-display text-2xl font-bold uppercase">{a.city} Contractors</h2>
                            <p className="text-xs uppercase tracking-widest text-neutral-500">{a.region}</p>
                            <p className="mt-3 text-sm leading-relaxed text-neutral-600">{a.blurb}</p>
                            <Link to={a.path ?? `/areas-we-serve/${a.slug}`} className="mt-5 inline-flex min-h-[44px] items-center bg-[hsl(var(--ink))] px-5 text-xs font-bold uppercase tracking-widest text-white">
                                {a.city} details
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </Section>
        <CtaBand />
    </SiteLayout>
);

export const AreaDetailPage = ({ slugOverride }) => {
    const { slug } = useParams();
    const area = areas.find((a) => a.slug === (slugOverride ?? slug));
    if (!area) return <Navigate to="/areas-we-serve/" replace />;
    const areaUrl = `${SITE}/areas-we-serve/${area.slug}/`;
    const areaDescription = `Licensed home remodeler in ${area.city}, ${area.region}. Whole-home renovations, kitchens, bathrooms, additions and concrete work with free estimates.`;
    return (
        <SiteLayout>
            <Meta title={`${area.city} Home Remodeler | Brothers Remodelers`} description={areaDescription} />
            <Helmet>
                <script type="application/ld+json">{JSON.stringify(areaGraph({
                    url: areaUrl,
                    name: `${area.city} Home Remodeler | Brothers Remodelers`,
                    description: areaDescription,
                    serviceName: `Home remodeling in ${area.city}`,
                    placeName: area.city,
                    placeType: 'AdministrativeArea',
                    crumbs: [
                        { name: 'Home', item: `${SITE}/` },
                        { name: 'Areas We Serve', item: `${SITE}/areas-we-serve/` },
                        { name: area.city, item: areaUrl },
                    ],
                }))}</script>
            </Helmet>
            <PageHero title={`${area.city} Home Remodeler`} subtitle={area.blurb} image={area.image} crumbs={[{ label: 'Areas We Serve', to: '/areas-we-serve' }, { label: area.city }]} />
            <Section width="wide">
                <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                    <div>
                        <Eyebrow>Building in {area.city}</Eyebrow>
                        <h2 className="font-display mt-4 text-3xl font-bold uppercase md:text-4xl">What {area.city} projects require</h2>
                        <Prose><p className="mt-4">{area.notes}</p></Prose>
                        <h3 className="font-display mt-10 text-2xl font-bold uppercase">Neighborhoods we cover</h3>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {area.neighborhoods.map((n) => {
                                const hillsSlug = area.slug === 'hillsborough' ? cityPageByNeighborhood[n] : undefined;
                                const match = neighborhoodToCity[n];
                                const link = match ? `/areas-we-serve/${match.countySlug}/${match.slug}` : (hillsSlug ? `/areas-we-serve/hillsborough/${hillsSlug}` : null);
                                return link ? (
                                    <Link
                                        key={n}
                                        to={link}
                                        className="border border-neutral-300 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-neutral-600 hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]"
                                    >
                                        {n}
                                    </Link>
                                ) : (
                                    <span key={n} className="border border-neutral-300 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-neutral-600">{n}</span>
                                );
                            })}
                        </div>
                        {area.slug === 'hillsborough' && (
                            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                                Planning a project in the city itself? See our dedicated{' '}
                                <Link to="/areas-we-serve/hillsborough/tampa/" className="font-semibold underline hover:text-[hsl(var(--brand))]">
                                    Tampa home remodeling and general contracting page
                                </Link>.
                            </p>
                        )}
                        {area.slug === 'hillsborough' && (
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                Building in the Brandon area? See our dedicated{' '}
                                <Link to="/areas-we-serve/hillsborough/brandon/" className="font-semibold underline hover:text-[hsl(var(--brand))]">
                                    Brandon home remodeling and general contracting page
                                </Link>.
                            </p>
                        )}
                        {area.slug === 'hillsborough' && (
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                We also maintain dedicated city pages for{' '}
                                <Link to="/areas-we-serve/hillsborough/riverview/" className="font-semibold underline hover:text-[hsl(var(--brand))]">Riverview</Link>,{' '}
                                <Link to="/areas-we-serve/hillsborough/westchase/" className="font-semibold underline hover:text-[hsl(var(--brand))]">Westchase</Link>,{' '}
                                <Link to="/areas-we-serve/hillsborough/lutz/" className="font-semibold underline hover:text-[hsl(var(--brand))]">Lutz</Link>,{' '}
                                <Link to="/areas-we-serve/hillsborough/odessa/" className="font-semibold underline hover:text-[hsl(var(--brand))]">Odessa</Link> and{' '}
                                <Link to="/areas-we-serve/hillsborough/fishhawk/" className="font-semibold underline hover:text-[hsl(var(--brand))]">FishHawk</Link>.
                            </p>
                        )}
                        {area.slug === 'sarasota' && (
                            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                                Lakewood Ranch spans Manatee and Sarasota counties; see our{' '}
                                <Link to="/areas-we-serve/manatee/lakewood-ranch/" className="font-semibold underline hover:text-[hsl(var(--brand))]">
                                    Lakewood Ranch page
                                </Link>.
                            </p>
                        )}
                        <h3 className="font-display mt-10 text-2xl font-bold uppercase">Services available in {area.city}</h3>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {services.map((s) => (
                                <li key={s.slug}>
                                    <Link to={`/services/${s.slug}`} className="flex gap-2 border border-neutral-200 p-3 text-sm text-neutral-700 hover:border-[hsl(var(--brand))]">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" />{s.title} in {area.city}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lg:sticky lg:top-32 lg:self-start">
                        <QuoteForm compact defaultCity={area.city} />
                    </div>
                </div>
            </Section>
            <CtaBand heading={`Serving ${area.city} six days a week`} />
        </SiteLayout>
    );
};

const founders = [
    { role: 'General contractor', name: '', photo: '' },
    { role: 'Exterior & roofing background', name: '', photo: '' },
    { role: 'Kitchen & bath specialist', name: '', photo: '' },
];

const FounderCards = ({ people }) => {
    const ready = people.filter((person) => person.name && person.photo);
    if (!ready.length) return null;
    return (
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {ready.map((person) => (
                <article key={person.role} data-founder-slot className="min-w-0 border border-[var(--line)] bg-[var(--cream)]">
                    <img src={person.photo} alt={person.name} className="aspect-[4/3] w-full object-cover" />
                    <div className="p-4">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--bronze)]">{person.name}</p>
                        <h3 className="font-display mt-2 text-2xl font-bold uppercase leading-tight">{person.role}</h3>
                    </div>
                </article>
            ))}
        </div>
    );
};

const CompactQuote = ({ heading, text }) => (
    <section id="quote" className="bg-[var(--paper)]">
        <div className="wrap py-6 lg:py-7">
            <QuoteForm
                variant="tight"
                aside={(
                    <>
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--bronze)]">Free estimate</p>
                        <h2 className="font-display mt-1 break-words font-bold uppercase text-[#111]" style={{ fontSize: '1.7rem', lineHeight: 1.02 }}>{heading}</h2>
                        <p className="mt-2 break-words text-sm leading-snug text-neutral-700">{text}</p>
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
                            {[
                                'Measure on site, then a written scope',
                                'Line-item written proposal',
                                'Changes are written change orders before the work',
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2 text-sm leading-snug text-neutral-800">
                                    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
                                        <rect width="16" height="16" fill="#0f223d" />
                                        <path d="M3.5 8.2 6.4 11l6.1-6.2" fill="none" stroke="#F3EEE4" strokeWidth="1.8" />
                                    </svg>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            />
        </div>
    </section>
);

const aboutDescription = 'Brothers Remodelers is three friends from three trades, remodeling Tampa Bay and Sarasota under license CGC1542451. Written proposals. Two-year workmanship warranty.';

export const AboutPage = () => (
    <SiteLayout>
        <Meta title="About | Brothers Remodelers" description={aboutDescription} />
        <Helmet>
            <link rel="canonical" href={`${SITE}/about/`} />
            <meta property="og:title" content="About | Brothers Remodelers" />
            <meta property="og:description" content={aboutDescription} />
            <meta property="og:url" content={`${SITE}/about/`} />
            <script type="application/ld+json">{JSON.stringify(pageGraph({
                type: 'AboutPage',
                url: `${SITE}/about/`,
                name: 'About | Brothers Remodelers',
                description: aboutDescription,
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'About', item: `${SITE}/about/` },
                ],
            }))}</script>
        </Helmet>
        <PageHero
            title="Three friends. Not three brothers."
            subtitle="The company is Brothers Remodelers. The people who built it are three best friends, each from a different construction trade."
            image="/images/construction-site.webp"
            imageAlt="Remodeling work on a Florida house"
            crumbs={[{ label: 'About' }]}
        />

        <section className="sec bg-paper about-story">
            <div className="about-watermark-frame" aria-hidden="true">
                <div className="about-watermark">
                    <img src="/images/three-friends-illustration.webp" alt="" />
                </div>
            </div>
            <div className="wrap">
            <div className="about-origin">
            <div className="friends-ring">
                <figure className="friends-circle">
                    <picture>
                        <source type="image/avif" srcSet="/images/three-friends-illustration-circle.avif" />
                        <source type="image/webp" srcSet="/images/three-friends-illustration-circle.webp" />
                        <img src="/images/three-friends-illustration-circle.jpg" alt="Illustration of the three Brothers Remodelers founders laughing together" width="1000" height="1000" />
                    </picture>
                </figure>
            </div>
            <div className="about-origin-copy">
            <Eyebrow>The name</Eyebrow>
            <h2>Three friends. One standard.</h2>
            <p className="lead">We're not actually brothers. We're three friends who came up in different trades: one a general contractor, one a roofer, one a kitchen and bath specialist. Somewhere along the way we realized we do better work together than apart.</p>
            <div className="prose">
                <p>Between the three of us, we've done every part of a remodel: the permit and the structure, the outside of the house that has to keep Florida weather out, and the kitchens and baths you actually live in. Nobody on your project is guessing, and nothing falls through the gap between one contractor and the next.</p>
                <p>We started Brothers because we kept seeing the same thing happen to homeowners: a vague quote, a contractor who stops answering, a final bill that doesn't match the first one. We'd rather earn the next referral than squeeze the last dollar out of this job.</p>
            </div>
            </div>
            </div>
            <FounderCards people={founders} />
        </div></section>

        <section className="sec"><div className="wrap hold">
            <h3>What you can hold us to</h3>
            <ul>
                {[
                    'A written, line-item proposal before you sign anything.',
                    'Permits and inspections handled by us.',
                    'Any change to scope or price put in writing and approved by you before the work happens.',
                    "A final walkthrough, and the job isn't done until you say it is.",
                ].map((item) => (
                    <li key={item}>
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                            <path d="M4 10.2 8.1 14.2 16 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
            <p>We work with top vendors and installers we trust, and you'll always know who's responsible for your job and how to reach them.</p>
        </div></section>

        <section className="sec"><div className="wrap">
            <dl className="lic">
                <div><dt>Company</dt><dd>Republic Renovations Inc d/b/a Brothers Remodelers</dd></div>
                <div><dt>License holder</dt><dd>Daniel Alejandro Cardenas Romero</dd></div>
                <div><dt>Role</dt><dd>Qualifier for Republic Renovations Inc</dd></div>
                <div><dt>FL license</dt><dd>CGC1542451</dd></div>
            </dl>
            <p className="small mute" style={{ marginTop: 14 }}>The license is held by Daniel Alejandro Cardenas Romero d/b/a Brothers Remodelers. Verify it on the <a href="https://www.myfloridalicense.com/portalsearches/VerifyLicensee/LicenseDetail?ID=1C3E502F9E8BF71B16D232BF63A31C8C" style={{ color: 'var(--navy-900)', borderBottom: '1px solid var(--slate-300)' }}>Florida DBPR license search</a>. The office at {company.address} is the business office.</p>
            <div className="shead" style={{ marginTop: 56 }}>
                <div>
                    <Eyebrow>Where we work</Eyebrow>
                    <h2>Tampa Bay and Sarasota. Florida’s Gulf Coast.</h2>
                </div>
                <p className="lead">Hillsborough, Pinellas, Pasco, Manatee, and Sarasota counties. That is the map. We do not take work in South Florida.</p>
            </div>
            <p className="mt-2"><Link className="arrow-link" to="/areas-we-serve/">See the five counties</Link></p>
        </div></section>

        <CompactQuote
            heading="Tell us what you want done."
            text="Tell us about the house. We will set a time to come see it."
        />
    </SiteLayout>
);

export const ProcessPage = () => (
    <SiteLayout>
        <Meta title="Our Remodeling Process | Brothers Remodelers" description="From consultation and line-item estimate to pre-construction, build and closeout, see how Brothers Remodelers runs every remodeling project." />
        <PageHero title="Our Process" subtitle="Five stages, documented, so you always know what happens next." image={concreteImage} crumbs={[{ label: 'Process' }]} />
        <Section width="narrow">
            <ol className="space-y-8">
                {processSteps.map(([title, text], i) => (
                    <li key={title} className="flex gap-6 border-b border-neutral-200 pb-8">
                        <span className="font-display text-5xl font-bold text-[hsl(var(--brand))]">0{i + 1}</span>
                        <div>
                            <h2 className="font-display text-2xl font-bold uppercase">{title}</h2>
                            <p className="mt-2 leading-relaxed text-neutral-600">{text}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
        <CtaBand />
    </SiteLayout>
);

export const ProjectsPage = () => (
    <SiteLayout>
        <Meta title="Projects | Brothers Remodelers" description="Project photos from Brothers Remodelers will be published when they can be verified. Request an estimate in the meantime." />
        <PageHero title="Projects" subtitle="Call or send the estimate form and we will talk through the job." image="/images/kitchen.webp" crumbs={[{ label: 'Projects' }]} />
        <CtaBand />
    </SiteLayout>
);

export const ReviewsPage = () => (
    <SiteLayout>
        <Meta title="Reviews | Brothers Remodelers" description="Brothers Remodelers does not publish reviews it cannot link to a public source. Request an estimate instead." />
        <PageHero title="Reviews" subtitle="Call or send the estimate form and we will talk through the job." image="/images/kitchen.webp" crumbs={[{ label: 'Reviews' }]} />
        <CtaBand />
    </SiteLayout>
);

export const SafetyPage = () => (
    <SiteLayout>
        <Meta title="Safety, Licensing & Insurance | Brothers Remodelers" description="Brothers Remodelers holds a Florida Certified General Contractor license, general liability, workers' compensation and disability coverage, with site-specific safety plans on every job." />
        <PageHero title="Safety, Licensing & Insurance" subtitle="Documentation your building, lender or landlord can verify before we mobilize." image={concreteImage} crumbs={[{ label: 'Safety' }]} />
        <Section width="narrow">
            <Prose>
                <p>{company.license}. Certificates of insurance are issued to your HOA, managing agent or lender on request, usually the same business day.</p>
                <p>Every job gets a site-specific safety plan: heat and hydration protocols, dust containment and negative air in occupied homes, daily housekeeping, and OSHA-trained supervision on site.</p>
                <p>All required building department, special and progress inspections are scheduled by us and recorded in your closeout package alongside sign-offs and warranty documents.</p>
            </Prose>
        </Section>
        <CtaBand />
    </SiteLayout>
);

const financingFaqs = [
    ['Do you offer financing?', 'Yes. Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. Current promotions are 8.99% for 20 years, 12 months with no payments and no interest, and 6.99% for 10 years. Terms vary. Ask during your estimate.'],
    ['What is PACE?', 'Property Assessed Clean Energy financing. Ygrene says it offers PACE to homeowners in Florida. Renew Financial’s site also describes PACE, including RenewPACE for Florida customers. It is an assessment on the property, not a personal loan.'],
    ['How is PACE repaid?', 'On the property tax bill, as a non-ad valorem assessment. Florida law allows an authorized program to collect it with the property taxes. You pay it when the tax bill comes, or through an escrow account if that is how you pay taxes now.'],
    ['Does PACE put a lien on the house?', 'Yes. Florida law says the assessment is a lien from the date the financing agreement is recorded, of equal dignity with county taxes. Ygrene describes a first-priority lien, ahead of a mortgage, that stays until the balance is repaid and the county removes the lien.'],
    ['What happens if I sell or refinance?', 'Florida law says that if you sell or refinance, a mortgage lender may require the remaining balance paid off, and that a seller must tell the buyer the property has this assessment. Ygrene says most mortgage lenders require that payoff. Renew Financial says the PACE lien is often required to be repaid at refinance or sale.'],
    ['What is an installment plan, and what is unsecured?', 'Service Finance offers promotional and standard installment terms, including no-interest, deferred-interest, and long-term installment plans. It says the account is a fixed amount and a fixed term, not a credit card. GreenSky says its loans are unsecured, with a fixed rate, so the non-promotional monthly payment stays the same. Unsecured means GreenSky does not describe the loan as a mortgage lien on the house.'],
    ['How does a “no interest if paid in full” promotion work?', 'On a GreenSky deferred-interest plan, interest is billed during the promotional period and is waived only if you pay the entire purchase balance before that period ends. If you do not, you owe the interest that was billed during the period, plus interest after it. Service Finance says any promotional offer is written in the contract. Read the lender’s agreement. Our 12-month promotion is one offer to ask about. The lender’s terms control.'],
    ['Will they check my credit?', 'Ygrene says PACE approval is based on home equity and the ability to pay the assessment, not a minimum credit score, and that it uses a soft credit pull that does not affect the score. Renew Financial says qualification is not based on a credit score. We do not state a credit-check type for Service Finance or GreenSky. Read the application they send.'],
    ['How long does a decision take?', 'Ygrene says that if the property is in one of its service areas, you can apply online and get a decision in 30 minutes or less. We do not publish a decision time for Service Finance, Renew Financial, or GreenSky.'],
    ['Can I pay it off early?', 'Florida law says a residential PACE agreement must tell you that you may repay any remaining amount at any time, without a penalty or extra prepayment fees other than nominal administrative costs. Ygrene says there is no prepayment penalty on residential property. Service Finance’s questions page says there is no prepayment penalty.'],
    ['What projects can PACE cover in Florida?', 'Florida statute 163.08 lists residential qualifying improvements. They include wind-resistant roof work, impact or hurricane windows and doors, efficient heating and cooling, insulation, efficient water heaters, a permanent generator, flood and sewer work, and renewable energy such as solar. Ygrene says qualifying upgrades vary by state. Work we do still has to be the work in the written contract, and the program decides whether that work qualifies.'],
    ['What are the three promotions?', '8.99% for 20 years, 12 months with no payments and no interest, and 6.99% for 10 years. They are subject to credit approval. The lender decides eligibility. Ask which offer fits the project. We do not print a sample payment.'],
    ['Does financing replace the contract?', 'No. You still get a written scope, a price, and a payment schedule. A change is still a written change order before the extra work.'],
    ['How do I apply through Brothers?', `Call ${company.phone} or send the form. We set the site visit and send the line-item written proposal. You then apply with Service Finance, Ygrene, Renew Financial, or GreenSky. We do not make the credit decision.`],
    ['What if I am not approved?', 'You can still take the written proposal and decide how to pay. We do not guess who will be approved. That decision belongs to the lender.'],
];

const financingDescription = 'Financing for a Brothers Remodelers project is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. The lender sets the terms. Ask at your estimate.';

export const FinancingPage = () => (
    <SiteLayout>
        <Meta title="Financing | Brothers Remodelers" description={financingDescription} />
        <Helmet>
            <link rel="canonical" href={`${SITE}/financing/`} />
            <meta property="og:title" content="Financing | Brothers Remodelers" />
            <meta property="og:description" content={financingDescription} />
            <meta property="og:url" content={`${SITE}/financing/`} />
            <script type="application/ld+json">{JSON.stringify(faqPageGraph({
                url: `${SITE}/financing/`,
                name: 'Financing | Brothers Remodelers',
                description: financingDescription,
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'Financing', item: `${SITE}/financing/` },
                ],
                faqs: financingFaqs,
            }))}</script>
        </Helmet>
        <PageHero
            title="Remodel now. Pay over time."
            subtitle="Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval."
            image="/images/kitchen.webp"
            imageAlt="Remodeled kitchen"
            crumbs={[{ label: 'Financing' }]}
        />

        <section className="sec"><div className="wrap">
            <div className="shead">
                <div>
                    <Eyebrow>Current promotions</Eyebrow>
                    <h2>Three offers. Ask which one fits.</h2>
                </div>
                <p className="lead">Service Finance, Ygrene, Renew Financial, and GreenSky. The lender decides which program you qualify for.</p>
            </div>
            <div className="rates">
                <div className="rate">
                    <div className="big">8.99<sup>%</sup></div>
                    <div className="term">For 20 years</div>
                </div>
                <div className="rate">
                    <div className="big">12</div>
                    <div className="term">Months</div>
                    <p>No payments and no interest</p>
                </div>
                <div className="rate">
                    <div className="big">6.99<sup>%</sup></div>
                    <div className="term">For 10 years</div>
                </div>
            </div>
            <p className="offer-note">Promotional offers are subject to credit approval and are offered through our third-party lending partners. Rates, terms and eligibility vary by lender and program. Ask us which offer fits your project.</p>
            <ul className="lender-logos" aria-label="Financing partners">
                <li><img src="/images/lenders/service-finance.png" alt="Service Finance" /></li>
                <li><img src="/images/lenders/ygrene.svg" alt="Ygrene" /></li>
                <li><img src="/images/lenders/renew-financial.png" alt="Renew Financial" /></li>
                <li><img src="/images/lenders/greensky.png" alt="GreenSky" /></li>
            </ul>
        </div></section>

        <section className="sec bg-paper" id="why-finance"><div className="wrap">
            <div className="shead single">
                <div>
                    <Eyebrow>Why finance</Eyebrow>
                    <h2>Why homeowners finance their remodel</h2>
                </div>
            </div>
            <p className="lead" style={{ maxWidth: 760, marginTop: -28, marginBottom: 28 }}>Financing lets you do the remodel you actually need now, even if you do not have the full amount in cash. You do not have to wait years, or shrink the job to whatever is left in the account.</p>
            <div className="fin-cards">
                <article className="fin-card">
                    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 26V14l10-8 10 8v12" /><path d="M13 26v-7h6v7" /></svg>
                    <h3>Do the remodel now</h3>
                    <p>The bathroom, kitchen, or addition you need does not have to wait on a full savings balance. You price the real scope, then ask a lender whether a payment plan is available.</p>
                </article>
                <article className="fin-card">
                    <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="9" width="20" height="16" /><path d="M6 14h20M11 9v5" /></svg>
                    <h3>Keep your savings</h3>
                    <p>The whole price does not have to leave your account on the first day. Money set aside for an emergency can stay there.</p>
                </article>
                <article className="fin-card">
                    <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="7" width="22" height="18" /><path d="M5 13h22M11 7v4M21 7v4" /></svg>
                    <h3>A payment that fits</h3>
                    <p>The cost can be spread into a monthly payment. You read the lender’s offer and decide whether that payment fits the budget. We do not guess the payment.</p>
                </article>
                <article className="fin-card">
                    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 6v8M12 10h8" /><path d="M8 26c2-6 4-8 8-8s6 2 8 8" /></svg>
                    <h3>Fix it before it grows</h3>
                    <p>A leaking shower, an old bathroom, or a kitchen that no longer works gets bigger and more expensive when it sits. Doing the work means you live in the finished rooms while you pay.</p>
                </article>
            </div>
            <div className="fin-start">
                <h3>How it works</h3>
                <div className="steps three">
                    <div className="step"><div className="k">01</div><h3>Get your written quote</h3><p>We visit the house and send a line-item written proposal. That is the project.</p></div>
                    <div className="step"><div className="k">02</div><h3>Apply with a partner</h3><p>You apply with Service Finance, Ygrene, Renew Financial, or GreenSky. The lender decides.</p></div>
                    <div className="step"><div className="k">03</div><h3>Pick the offer</h3><p>If an offer fits, you choose it and we schedule the work in the written contract.</p></div>
                </div>
                <div className="btns" style={{ marginTop: 28 }}>
                    <a className="btn btn-primary" href="#quote">Get a written quote</a>
                    <a className="btn btn-line" href={company.phoneHref}>Call {company.phone}</a>
                </div>
            </div>
        </div></section>

        <section className="sec" id="financing-options"><div className="wrap">
            <div className="shead">
                <div>
                    <Eyebrow>Your financing options</Eyebrow>
                    <h2>PACE, or an installment plan.</h2>
                </div>
                <p className="lead">Two different ways to pay. The lender, not this page, decides which one you can use.</p>
            </div>
            <div className="fin-options">
                <article className="fin-option">
                    <h3>PACE</h3>
                    <p>Property Assessed Clean Energy financing. Ygrene says it offers PACE to homeowners in Florida. Renew Financial’s site also describes PACE, including a path for RenewPACE Florida customers, repaid as part of the property taxes. It is an assessment on the property, not a personal loan.</p>
                    <dl>
                        <div><dt>How you repay</dt><dd>On the property tax bill, as a non-ad valorem assessment. You pay it the way you pay property taxes, when the bill comes or through an escrow account.</dd></div>
                        <div><dt>What approval looks at</dt><dd>Ygrene says eligibility is based primarily on home equity and the ability to pay the assessment, not a minimum credit score. It describes a soft credit pull that does not change the score. Renew Financial says qualification is not based on a credit score.</dd></div>
                        <div><dt>Lien</dt><dd>Yes. Florida law says the assessment is a lien from the date the agreement is recorded, of equal dignity with county taxes. Ygrene describes a first-priority lien, ahead of a mortgage, until the balance is repaid and the county removes it.</dd></div>
                        <div><dt>Good for</dt><dd>Permanent improvements Florida law lists for residential property: wind-resistant roof work, impact or hurricane windows and doors, efficient heating and cooling, insulation, efficient water heaters, a permanent generator, flood and sewer work, and renewable energy such as solar. Qualifying work varies. A project with us still has to be the work in the written contract.</dd></div>
                    </dl>
                    <p style={{ marginTop: 14 }}>The assessment stays with the property until it is paid. If you sell, Florida law says you must tell the buyer. If you sell or refinance, a mortgage lender may require the balance paid off. Ygrene says most mortgage lenders require that payoff, and removing the lien can delay a sale or refinance. Renew Financial says the lien is often required to be paid off at refinance or sale.</p>
                </article>
                <article className="fin-option">
                    <h3>Installment plans</h3>
                    <p>Service Finance says it offers promotional and standard installment terms for home improvement, including no-interest, deferred-interest, and long-term installment plans. It describes the account as a fixed amount and a fixed term, not a credit card. GreenSky says its loans are unsecured, with a fixed rate, so the non-promotional monthly payment stays the same.</p>
                    <dl>
                        <div><dt>How you repay</dt><dd>In payments to the lender. Service Finance sends a monthly statement. On a GreenSky plan, the non-promotional payment amount stays the same.</dd></div>
                        <div><dt>What approval looks at</dt><dd>The lender’s review of the application. We do not publish a credit-score cutoff for Service Finance or GreenSky. Read the application they send.</dd></div>
                        <div><dt>Lien</dt><dd>GreenSky says the loan is unsecured, so it is not a mortgage lien on the house. Service Finance describes an installment contract. It does not describe a mortgage lien on the pages we cite.</dd></div>
                        <div><dt>Good for</dt><dd>The home-improvement purchase in the contractor’s written contract, on the plan that lender offers. Service Finance names products such as HVAC, windows, doors, flooring, plumbing, and insulation. GreenSky says the account is used with the contractor you apply with.</dd></div>
                    </dl>
                    <p style={{ marginTop: 14 }}>On a deferred-interest promotion, interest is billed during the promotional period and waived only if the purchase balance is paid in full before the period ends. If it is not, you can owe the interest that was billed. Service Finance says any promotional offer is written in the contract. Read that agreement before you sign. Our three promotions are offers to ask about. The lender’s terms control.</p>
                </article>
            </div>
        </div></section>

        <section className="sec bg-navy"><div className="wrap">
            <div className="shead">
                <div>
                    <Eyebrow>The sequence</Eyebrow>
                    <h2>The project is priced first.</h2>
                </div>
                <p className="lead">Financing is a way to pay for a scope you have already read. It is not a substitute for the proposal.</p>
            </div>
            <div className="steps four">
                {[
                    ['See the house', 'We visit, measure, and talk through the work. No payment figure is guessed before that visit.'],
                    ['Read the proposal', 'You get a line-item written proposal. That is the project you would be asking a lender to finance.'],
                    ['Ask at the estimate', 'Tell us you want to look at Service Finance, Ygrene, Renew Financial, or GreenSky. We do not run the credit decision.'],
                    ['The lender answers', 'If you apply, the lender sets the terms and whether you are approved. Then the remodel still follows the written contract.'],
                ].map(([title, text], index) => (
                    <div className="step" key={title}><div className="k">0{index + 1}</div><h3>{title}</h3><p>{text}</p></div>
                ))}
            </div>
        </div></section>

        <section className="sec"><div className="wrap">
            <div className="shead">
                <div>
                    <Eyebrow>What it can cover</Eyebrow>
                    <h2>The work in the contract.</h2>
                </div>
                <p className="lead">Financing is for a Brothers Remodelers project in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota County. The lender decides what it will finance.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    ['Kitchens', 'A full kitchen remodel or a smaller scope, once it is a written proposal.', '/services/kitchen-remodeling/'],
                    ['Bathrooms', 'Showers, tubs, and the rest of a bathroom remodel under the same contract.', '/services/bathroom-remodeling/'],
                    ['Additions', 'A room added to the house, permitted and priced before anyone talks about a payment.', '/services/home-additions/'],
                    ['Whole home', 'Several rooms sequenced as one project, with one scope to finance.', '/services/whole-home-remodeling/'],
                ].map(([title, text, to]) => (
                    <Link key={title} to={to} className="min-w-0 border-t-2 border-[var(--navy)] pt-4 hover:border-[var(--sand-600)]">
                        <h3 className="font-display text-xl font-bold uppercase">{title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-700">{text}</p>
                    </Link>
                ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-neutral-600">A change after you start is still a written change order before the extra work. The two-year workmanship warranty on the construction is separate from whatever the lender’s agreement says.</p>
        </div></section>

        <section className="sec bg-paper"><div className="wrap faq">
            <div className="faq-aside">
                <Eyebrow>FAQ</Eyebrow>
                <h2>Questions before you apply</h2>
                <p className="lead">What this site actually says about paying over time.</p>
                <div className="btns">
                    <a className="btn btn-primary" href={company.phoneHref}>Call {company.phone}</a>
                </div>
            </div>
            <div>
                <h2 className="sr-only">Financing questions</h2>
                <div className="divide-y divide-neutral-200 border-y border-neutral-200">
                    {financingFaqs.map(([question, answer]) => (
                        <div key={question} className="py-5">
                            <h3 className="font-display text-lg font-bold uppercase">{question}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-700">{answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div></section>

        <section className="sec" id="financing-sources"><div className="wrap">
            <Eyebrow>Sources</Eyebrow>
            <h2>Where these facts come from</h2>
            <ul className="fin-sources">
                <li><a href="https://www.flsenate.gov/Laws/Statutes/2026/163.08">Florida Statutes § 163.08</a> — residential qualifying improvements, including wind resistance, efficient heating and cooling, insulation, water heaters, generators, flood and sewer work, and renewable energy.</li>
                <li><a href="https://www.flsenate.gov/Laws/Statutes/2026/163.081">Florida Statutes § 163.081</a> — repayment as a non-ad valorem assessment with the property taxes, the recorded lien, the sale disclosure, a lender’s ability to require payoff on sale or refinance, and repayment of the balance without a prepayment penalty other than nominal administrative costs.</li>
                <li><a href="https://ygrene.com/faq/">Ygrene FAQ</a> — PACE for Florida homeowners, equity-based approval, a soft credit pull, repayment on the tax bill, the lien, sale or refinance, no residential prepayment penalty, and a decision in 30 minutes or less in its service areas.</li>
                <li><a href="https://renewfinancial.com/">Renew Financial</a> — PACE repaid as part of the property taxes, qualification not based on a credit score, a lien on the property, and repayment often required at refinance or sale. The homepage also has a path for RenewPACE Florida customers.</li>
                <li><a href="https://www.svcfin.com/">Service Finance</a> — promotional and standard installment terms for home improvement.</li>
                <li><a href="https://apps.svcfin.com/dealerportal/FAQS.aspx">Service Finance questions</a> — no-interest, deferred-interest, and long-term installment plans, a fixed amount and term rather than a credit card, and no prepayment penalty.</li>
                <li><a href="https://www.greensky.com/docs/core/documentation/deferred-interest-leave-behind/">GreenSky, deferred interest</a> — interest billed during a “no interest if paid in full” period and waived only if the purchase balance is paid before the period ends.</li>
                <li><a href="https://www.greensky.com/home-improvement/">GreenSky home improvement</a> — fixed-rate installment plans and promotional plans with no interest if the balance is paid in full during the promotional period.</li>
                <li><a href="https://pages.greenskycredit.com/rs/066-SXM-034/images/GSCP_GFY_1Plan_2531.pdf">GreenSky plan sheet</a> — unsecured loans with a fixed rate, so the non-promotional monthly payment stays the same.</li>
            </ul>
        </div></section>

        <CompactQuote
            heading="Ask about financing at the visit."
            text="We will price the work in a line-item written proposal. Service Finance, Ygrene, Renew Financial, and GreenSky are available, subject to credit approval. The lender sets the terms."
        />
    </SiteLayout>
);

export const CareersPage = () => (
    <SiteLayout>
        <Meta title="Remodeling Careers | Brothers Remodelers" description="Join Brothers Remodelers. We hire carpenters, laborers and project managers across Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties." />
        <PageHero title="Careers" subtitle="We hire people who take pride in the punch list." image={officeImage} crumbs={[{ label: 'Careers' }]} />
        <Section width="narrow">
            <Prose>
                <p>We are regularly hiring lead carpenters, skilled laborers and project managers. Pay is competitive and weekly, tools and PPE are provided, and we promote from the field.</p>
                <p>Send your experience and the trades you are strongest in to <a className="font-semibold underline" href={`mailto:${company.email}`}>{company.email}</a>, or use the form below and note the role in the details field.</p>
            </Prose>
            <div className="mt-10"><QuoteForm compact sourcePage="/careers/" /></div>
        </Section>
    </SiteLayout>
);

export const FaqPage = () => (
    <SiteLayout>
        <Meta title="Frequently Asked Questions | Brothers Remodelers" description="Answers about licensing, pricing, timelines, change orders, warranties and service areas for Brothers Remodelers." />
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(faqPageGraph({
                url: `${SITE}/faq/`,
                name: 'Frequently Asked Questions | Brothers Remodelers',
                description: 'Answers about licensing, pricing, timelines, change orders, warranties and service areas for Brothers Remodelers.',
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'FAQ', item: `${SITE}/faq/` },
                ],
                faqs,
            }))}</script>
        </Helmet>
        <PageHero title="Frequently Asked Questions" subtitle="Straight answers to what owners ask before signing a construction contract." image={heroImage} crumbs={[{ label: 'FAQ' }]} />
        <Section width="narrow"><FaqList items={faqs} /></Section>
        <CtaBand />
    </SiteLayout>
);

const EstimatePage = ({ title, description, h1, crumb, path, pageType }) => (
    <SiteLayout>
        <Meta title={title} description={description} />
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(pageGraph({
                type: pageType,
                url: `${SITE}${path}`,
                name: title,
                description,
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: crumb, item: `${SITE}${path}` },
                ],
            }))}</script>
        </Helmet>
        <section className="sec bg-paper" style={{ paddingTop: 72 }}>
            <div className="wrap">
                <div className="crumbs on-light"><Link to="/">Home</Link> <span>/</span> {crumb}</div>
                <div className="split contact">
                    <div>
                        <Eyebrow>Free estimate</Eyebrow>
                        <h1 className="page-h1">{h1}</h1>
                        <p className="lead" style={{ marginBottom: 40, maxWidth: 620 }}>Tell us a little about the job. We will call you back to set up a site visit, then send a written proposal.</p>
                        <QuoteForm bare />
                    </div>
                    <aside style={{ paddingTop: 8 }}>
                        <div className="contact-cards">
                            <div><p className="k">Call</p><a className="v" href={company.phoneHref}>{company.phone}</a></div>
                            <div><p className="k">Email</p><a className="v sm" href={`mailto:${company.email}`}>{company.email}</a></div>
                            <div><p className="k">Tampa office</p><div className="v sm">13542 N Florida Ave<br />Tampa, FL 33613</div></div>
                            <div><p className="k">Hours</p><div className="v sm">Mon–Sat, 7:00am–6:00pm</div></div>
                            <div><p className="k">License</p><div className="v sm">CGC1542451, held by Daniel Alejandro Cardenas Romero d/b/a Brothers Remodelers</div></div>
                        </div>
                        <GulfCoastMap inset={false} className="no-inset" />
                    </aside>
                </div>
            </div>
        </section>
    </SiteLayout>
);

export const ContactPage = () => (
    <EstimatePage
        title="Get an Estimate | Brothers Remodelers"
        description={`Get a remodeling estimate from Brothers Remodelers. Call ${company.phone} or send the form. Office at ${company.address}.`}
        h1="Contact us."
        crumb="Contact"
        path="/contact/"
        pageType="ContactPage"
    />
);

export const QuotePage = () => (
    <EstimatePage
        title="Request a Quote | Brothers Remodelers"
        description="Tell us about the job. We will call you back to set up a site visit, then send a written proposal."
        h1="Request a quote."
        crumb="Request a Quote"
        path="/quote/"
        pageType="WebPage"
    />
);

export const PrivacyPage = () => (
    <SiteLayout>
        <Meta title="Privacy Policy | Brothers Remodelers" description="How Brothers Remodelers collects, uses and protects the information you submit through quote requests and contact forms." />
        <PageHero title="Privacy Policy" crumbs={[{ label: 'Privacy' }]} />
        <Section width="narrow">
            <Prose>
                <p>We collect only the details you submit through our quote and contact forms: name, email, phone, project location and project description. We use them to prepare your estimate and to contact you about your project.</p>
                <p>We do not sell or rent your information. We share it only with team members and trade partners who need it to price or perform your work.</p>
                <p>To request deletion of your information, email <a className="font-semibold underline" href={`mailto:${company.email}`}>{company.email}</a>.</p>
                <h2 id="information-we-collect" className="!mt-10 text-3xl font-bold leading-tight">Information we collect and how we use it</h2>
                <p>We collect the name, phone, email, ZIP or project location, and project details you submit. We use that information only to contact you about your request, schedule estimates, and provide our services. We do not sell, rent, or trade your personal information, and we do not share your phone number or text-messaging consent with third parties or affiliates for their marketing.</p>
                <h2 id="calls-and-text-messages" className="!mt-10 text-3xl font-bold leading-tight">Calls and text messages</h2>
                <p>By submitting a form, you consent to calls and text messages from {company.name} about your project and estimate. Message and data rates may apply, and message frequency varies. Reply STOP to opt out or HELP for help. To have your information updated or deleted, contact <a className="font-semibold underline" href="mailto:support@brothersremodelers.com">support@brothersremodelers.com</a>.</p>
            </Prose>
        </Section>
    </SiteLayout>
);

export const TermsPage = () => (
    <SiteLayout>
        <Meta title="Terms of Service | Brothers Remodelers" description="Terms governing use of the Brothers Remodelers website, estimates, and communications." />
        <PageHero title="Terms of Service" crumbs={[{ label: 'Terms' }]} />
        <Section width="narrow">
            <Prose>
                <p>Content on this website is provided for general information about our construction services. Pricing examples and timelines are illustrative and are not offers.</p>
                <p>Estimates become binding only when issued in a signed written contract that states scope, schedule and payment milestones.</p>
                <p>By submitting a form you consent to be contacted about your project by phone, text or email.</p>
            </Prose>
        </Section>
    </SiteLayout>
);
