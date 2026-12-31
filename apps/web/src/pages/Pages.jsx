import React from 'react';
import { lowerTitle, withArticle } from '@/lib/format';
import { Helmet } from 'react-helmet';
import { brandSchemaFor } from '@/data/brands';
import { SITE, areaGraph, faqPageGraph, pageGraph, serviceHubGraph } from '@/data/schema';
import { Link, useParams, Navigate } from 'react-router-dom';

import SiteLayout, { CtaBand, PageHero, Section } from '@/components/SiteLayout';
import QuoteForm from '@/components/QuoteForm';
import { imageSources } from '@/lib/images';
import GulfCoastMap from '@/components/maps/GulfCoastMap';
import HubPage from '@/components/HubPage';
import EstimateBand from '@/components/EstimateBand';
import { Cells, FaqColumns } from '@/components/HubBlocks';
import ServiceCardGrid from '@/components/ServiceCardGrid';
import { topicIndex } from '@/data/topicRoutes';
import { areas, company, concreteImage, faqs, heroImage, kitchenImage, processSteps, services } from '@/data/site';
import { serviceEnhancements } from '@/data/serviceEnhancements';
import { hubExtraFaqs } from '@/components/HubDepth';
import { cityPageByNeighborhood } from '@/data/cities';
import { neighborhoodToCity } from '@/data/allCities';

const Meta = ({ title, description, noindex = false, path, crumb }) => (
    <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {noindex && <meta name="robots" content="noindex, follow" />}
        {path && (
            <script type="application/ld+json">{JSON.stringify(pageGraph({
                url: `${SITE}${path}`,
                name: title,
                description,
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: crumb, item: `${SITE}${path}` },
                ],
            }))}</script>
        )}
    </Helmet>
);

// County map beside every county and its main communities.
const CountyMap = ({ heading, text, children }) => (
    <section className="h-areas">
        <GulfCoastMap inset={false} />
        <div className="h-areas-copy">
            <h2>{heading}</h2>
            {text ? <p className="lead">{text}</p> : null}
            <div className={text ? 'county-list' : 'county-list mt-8'}>
                {areas.map((a) => (
                    <div className="county" key={a.slug}><h3><Link to={`/areas-we-serve/${a.slug}/`}>{a.city.replace(' County', '')}</Link></h3><p>{a.neighborhoods.slice(0, 7).join(', ')}</p></div>
                ))}
            </div>
            {children}
        </div>
    </section>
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
        <h2 className="t-h2">Cities We Serve</h2>
        <p className="t-body mt-3 max-w-2xl">
            Brothers Remodelers offers this service across the Tampa Bay and Sarasota region. The communities listed below are the verified cities and neighborhoods we serve, grouped by county.
        </p>
        <dl className="mt-6 space-y-4">
            {serviceCities.map((c) => (
                <div key={c.county} className="panel">
                    <dt className="t-label">{c.county}</dt>
                    <dd className="t-body mt-1">{c.cities}</dd>
                </div>
            ))}
        </dl>
    </Section>
);

export const ServicesPage = () => (
    <SiteLayout>
        <Meta title="Home Remodeling Services in Tampa Bay & Sarasota" description="Explore our home remodeling services: whole-home renovations, kitchen and bathroom remodeling, home additions, commercial build-outs, concrete and foundations across the Tampa Bay and Sarasota region." />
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
        <PageHero title="Home Remodeling Services in Tampa Bay & Sarasota" subtitle="Licensed home remodeling and general contracting services delivered by one Florida contractor across the Tampa Bay and Sarasota region." image={heroImage} crumbs={[{ label: 'Services' }]} />
        <Section width="wide">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                    <h2 className="t-h2 max-w-2xl">Remodeling services we provide</h2>
                    <p className="t-body mt-3 max-w-xl">One licensed contractor runs every trade on your project, from permits and engineering to final inspection.</p>
                </div>
            </div>
            <ServiceCardGrid items={services} />
            <div className="mt-16">
                <h2 className="t-h2 max-w-2xl">Projects and cost guides</h2>
                <ul className="svc-index">
                    {topicIndex.map((item) => (
                        <li key={item.to}>
                            <Link to={item.to}>
                                <h3>{item.label}</h3>
                                <p>{item.blurb}</p>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
        <CtaBand />
    </SiteLayout>
);

// Services whose scope matches a project type in the planner.
const plannerRooms = { 'accessory-dwelling-units': 'addition' };

export const ServiceDetailPage = () => {
    const { slug } = useParams();
    const service = services.find((s) => s.slug === slug);
    if (!service) return <Navigate to="/services/" replace />;

    const metaTitle = service.metaTitle || `${service.title} in the Tampa Bay & Sarasota Region | Brothers Remodelers`;
    const metaDescription = service.metaDescription || `${service.summary} Licensed and insured ${lowerTitle(service.title)} contractors serving Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties.`;
    const canonicalUrl = `https://brothersremodelers.com/services/${service.slug}/`;
    const pageTitle = service.slug === 'windows' ? 'Impact Windows' : service.slug === 'doors' ? 'Impact Doors' : service.slug === 'garage-doors' ? 'Wind-Rated Garage Doors' : service.title;
    const trade = lowerTitle(service.title);
    const faqItems = [...service.faqs, ...(hubExtraFaqs[service.slug] ?? [])];
    const enh = serviceEnhancements[service.slug];
    const hubSchema = serviceHubGraph({
        slug: service.slug,
        serviceType: pageTitle,
        name: metaTitle,
        description: metaDescription,
        summary: service.summary,
        brand: brandSchemaFor(service.slug),
        faqs: faqItems,
    });

    return (
        <HubPage
            slug={service.slug}
            head={(
                <Helmet>
                    <title>{metaTitle}</title>
                    <meta name="description" content={metaDescription} />
                    <link rel="canonical" href={canonicalUrl} />
                    <script type="application/ld+json">{JSON.stringify(hubSchema)}</script>
                </Helmet>
            )}
            title={metaTitle.split(' | ')[0]}
            crumb={pageTitle}
            subtitle={service.summary}
            image={service.image}
            heading={service.slug === 'windows' ? 'Impact windows for Tampa Bay and Sarasota' : service.slug === 'doors' ? 'Impact doors for Tampa Bay and Sarasota' : service.slug === 'garage-doors' ? 'Impact and wind-rated garage doors for Tampa Bay and Sarasota' : `${service.title} done right the first time`}
            intro={<p>{service.intro}</p>}
            glance={enh ? [
                ['Typical timeline', enh.timeline],
                ['Permits required', enh.permitTypes],
                ['Main cost drivers', enh.costDrivers],
                ['Warranty', `Two-year workmanship warranty on this ${trade} scope, plus manufacturer coverage on the products installed.`],
            ] : null}
            scopeHeading="What is included"
            scope={service.scope}
            options={service.options}
            processHeading={`Our ${trade} process`}
            steps={service.processSteps}
            planner={plannerRooms[service.slug]}
            estimateText={`Request a free line-item proposal for your ${trade} project after a site visit.`}
            costHeading={`What affects the cost of ${trade}`}
            costIntro={`A ${trade} estimate is the lines below, and those lines are what a ${trade} bid should be compared on.`}
            costFactors={enh?.costFactors}
            costOutro={enh?.whyText}
            florida={{
                intro: `${service.title} in this part of Florida has its own wind, moisture, and permit conditions. These are the issues that most often affect ${trade} projects here.`,
                items: service.floridaNotes,
            }}
            depth={Boolean(hubExtraFaqs[service.slug])}
            brandsTitle={service.title}
            citiesBlock={(
                <div>
                    <h3 className="t-h3">Cities we serve</h3>
                    <p className="t-body mt-3">
                        {service.title} is offered in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota. Open a county for the {trade} communities, or the full{' '}
                        <Link to="/areas-we-serve/" className="link">areas list</Link>.
                    </p>
                    <ul className="link-fill">
                        {areas.map((a) => <li key={a.slug}><Link to={a.path ?? `/areas-we-serve/${a.slug}`} className="link-row">{a.city}</Link></li>)}
                    </ul>
                </div>
            )}
            topicId={service.slug}
            related={service.relatedServices}
            faqs={faqItems}
            planHeading={`Plan your ${trade} project`}
            plan={(
                <p>
                    A {trade} visit measures this scope, then comes back as a written line-item proposal.{' '}
                    <Link to="/quote/" className="link">Ask for that {trade} proposal</Link>.
                </p>
            )}
            whereHeading="Where we work"
            where={enh ? (
                <>
                    We provide {trade} across the Tampa Bay and Sarasota region, including{' '}
                    <Link to="/areas-we-serve/hillsborough/tampa/" className="link">Tampa</Link>,{' '}
                    <Link to="/areas-we-serve/pinellas/st-petersburg/" className="link">St. Petersburg</Link>,{' '}
                    <Link to="/areas-we-serve/pasco/wesley-chapel/" className="link">Wesley Chapel</Link>,{' '}
                    <Link to="/areas-we-serve/sarasota/sarasota/" className="link">Sarasota</Link>{' '}
                    and{' '}
                    <Link to="/areas-we-serve/manatee/bradenton/" className="link">Bradenton</Link>.
                </>
            ) : null}
            ctaHeading={`Get ${withArticle(trade)} estimate`}
        />
    );
};

export const AreasPage = () => (
    <SiteLayout>
        <Meta title="Areas We Serve in Tampa Bay & Sarasota | Brothers Remodelers" description="Brothers Remodelers serves Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties with licensed general contracting, renovations and concrete work." />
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
        <PageHero title="Areas We Serve in Tampa Bay & Sarasota" subtitle="Hillsborough, Pinellas, Pasco, Manatee and Sarasota counties." image="/images/palm-entry.webp" crumbs={[{ label: 'Areas We Serve' }]} />
        <CountyMap heading="Five counties, one Tampa office" />
        <Section>
            <div className="area-cards">
                {areas.map((a) => (
                    <article key={a.slug}>
                        <img {...imageSources(a.image, '(max-width: 760px) 100vw, 45vw')} alt="" loading="lazy" />
                        <h2 className="t-h3">{a.city} Contractors</h2>
                        <p className="t-body">{a.blurb}</p>
                        <Link to={a.path ?? `/areas-we-serve/${a.slug}`} className="text-link">{a.city} details</Link>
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
    const areaDescription = `Licensed home remodeler in ${area.city}, FL. Whole-home renovations, kitchens, bathrooms, additions and concrete work with free estimates.`;
    return (
        <SiteLayout>
            <Meta title={`Home Remodeling in ${area.city}, FL | Brothers Remodelers`} description={areaDescription} />
            <Helmet>
                <script type="application/ld+json">{JSON.stringify(areaGraph({
                    url: areaUrl,
                    name: `Home Remodeling in ${area.city}, FL | Brothers Remodelers`,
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
            <PageHero title={`Home Remodeling in ${area.city}, FL`} subtitle={area.blurb} image={area.image} crumbs={[{ label: 'Areas We Serve', to: '/areas-we-serve' }, { label: area.city }]} />
            <Section>
                <div className="lede-split">
                    <h2 className="t-h2">What {area.city} projects require</h2>
                    <p className="lead">{area.notes}</p>
                </div>
                <h3 className="t-h3 mt-16">Neighborhoods we cover</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                    {area.neighborhoods.map((n) => {
                        const hillsSlug = area.slug === 'hillsborough' ? cityPageByNeighborhood[n] : undefined;
                        const match = neighborhoodToCity[n];
                        const link = match ? `/areas-we-serve/${match.countySlug}/${match.slug}` : (hillsSlug ? `/areas-we-serve/hillsborough/${hillsSlug}` : null);
                        return link ? (
                            <Link
                                key={n}
                                to={link}
                                className="chip"
                            >
                                {n}
                            </Link>
                        ) : (
                            <span key={n} className="chip">{n}</span>
                        );
                    })}
                </div>
                {area.slug === 'hillsborough' && (
                    <p className="t-body mt-4">
                        Planning a project in the city itself? See our dedicated{' '}
                        <Link to="/areas-we-serve/hillsborough/tampa/" className="link">
                            Tampa home remodeling and general contracting page
                        </Link>.
                    </p>
                )}
                {area.slug === 'hillsborough' && (
                    <p className="t-body mt-2">
                        Building in the Brandon area? See our dedicated{' '}
                        <Link to="/areas-we-serve/hillsborough/brandon/" className="link">
                            Brandon home remodeling and general contracting page
                        </Link>.
                    </p>
                )}
                {area.slug === 'hillsborough' && (
                    <p className="t-body mt-2">
                        We also maintain dedicated city pages for{' '}
                        <Link to="/areas-we-serve/hillsborough/riverview/" className="link">Riverview</Link>,{' '}
                        <Link to="/areas-we-serve/hillsborough/westchase/" className="link">Westchase</Link>,{' '}
                        <Link to="/areas-we-serve/hillsborough/lutz/" className="link">Lutz</Link>,{' '}
                        <Link to="/areas-we-serve/hillsborough/odessa/" className="link">Odessa</Link> and{' '}
                        <Link to="/areas-we-serve/hillsborough/fishhawk/" className="link">FishHawk</Link>.
                    </p>
                )}
                {area.slug === 'sarasota' && (
                    <p className="t-body mt-4">
                        Lakewood Ranch spans Manatee and Sarasota counties; see our{' '}
                        <Link to="/areas-we-serve/manatee/lakewood-ranch/" className="link">
                            Lakewood Ranch page
                        </Link>.
                    </p>
                )}
            </Section>
            <EstimateBand
                heading={`Get a written price in ${area.city}`}
                text="Tell us about the house. We set a time to see it, then send a line-item proposal."
                defaultCity={area.city}
            />
            <Section>
                <h2 className="t-h2">Services available in {area.city}</h2>
                <ul className="link-fill">
                    {services.map((s) => (
                        <li key={s.slug}><Link to={`/services/${s.slug}`} className="link-row">{s.title} in {area.city}</Link></li>
                    ))}
                </ul>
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
                <article key={person.role} data-founder-slot className="min-w-0 border border-[var(--line)] bg-white">
                    <img src={person.photo} alt={person.name} className="aspect-[4/3] w-full object-cover" />
                    <div className="p-4">
                        <p className="t-label">{person.name}</p>
                        <h3 className="t-h3 mt-2">{person.role}</h3>
                    </div>
                </article>
            ))}
        </div>
    );
};

const aboutDescription = 'Brothers Remodelers is three friends from three trades, remodeling Tampa Bay and Sarasota under license CGC1542451. Written proposals. Two-year workmanship warranty.';

export const AboutPage = () => (
    <SiteLayout>
        <Meta title="About Brothers Remodelers | Tampa Bay Home Remodeling" description={aboutDescription} />
        <Helmet>
            <link rel="canonical" href={`${SITE}/about/`} />
            <meta property="og:title" content="About Brothers Remodelers | Tampa Bay Home Remodeling" />
            <meta property="og:description" content={aboutDescription} />
            <meta property="og:url" content={`${SITE}/about/`} />
            <script type="application/ld+json">{JSON.stringify(pageGraph({
                type: 'AboutPage',
                url: `${SITE}/about/`,
                name: 'About Brothers Remodelers | Tampa Bay Home Remodeling',
                description: aboutDescription,
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'About', item: `${SITE}/about/` },
                ],
            }))}</script>
        </Helmet>
        <PageHero
            title="About Brothers Remodelers"
            subtitle="Three friends. Not three brothers. The company is Brothers Remodelers. The people who built it are three best friends, each from a different construction trade."
            image="/images/plans-table.webp"
            imageAlt="Hands marking up a set of building plans"
            crumbs={[{ label: 'About' }]}
        />

        <section className="sec"><div className="wrap">
            <div className="about-origin">
            <h2>Three friends. One standard.</h2>
            <div className="prose">
                <p className="lead">We're not actually brothers. We're three friends who came up in different trades: one a general contractor, one a roofer, one a kitchen and bath specialist. Somewhere along the way we realized we do better work together than apart.</p>
                <p>Between the three of us, we've done every part of a remodel: the permit and the structure, the outside of the house that has to keep Florida weather out, and the kitchens and baths you actually live in. Nobody on your project is guessing, and nothing falls through the gap between one contractor and the next.</p>
                <p>We started Brothers because we kept seeing the same thing happen to homeowners: a vague quote, a contractor who stops answering, a final bill that doesn't match the first one. We'd rather earn the next referral than squeeze the last dollar out of this job.</p>
            </div>
            </div>
            <FounderCards people={founders} />
        </div></section>

        <section className="sec bg-tint"><div className="wrap">
            <h2>What you can hold us to</h2>
            <ul className="hold-list">
                {[
                    'A written, line-item proposal before you sign anything.',
                    'Permits and inspections handled by us.',
                    'Any change to scope or price put in writing and approved by you before the work happens.',
                    "A final walkthrough, and the job isn't done until you say it is.",
                    'A schedule before work starts, and a heads-up right away if anything changes it.',
                    'One person you can call or text with questions from start to finish.',
                    'Your floors, furniture and the rest of the house protected while we work, and the job site cleaned up at the end of each day.',
                    "Straight answers, including telling you when something isn't worth doing.",
                ].map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
            <p className="t-body mt-8 max-w-3xl">We work with top vendors and installers we trust, and you'll always know who's responsible for your job and how to reach them.</p>
        </div></section>

        <CountyMap heading="Tampa Bay and Sarasota. Florida’s Gulf Coast." text="Hillsborough, Pinellas, Pasco, Manatee, and Sarasota counties. That is the map. We do not take work in South Florida.">
            <Link className="arrow-link" to="/areas-we-serve/">See the five counties</Link>
        </CountyMap>


        <EstimateBand
            heading="Tell us what you want done."
            text="Tell us about the house. We will set a time to come see it."
        />
    </SiteLayout>
);

export const ProcessPage = () => (
    <SiteLayout>
        <Meta path="/process/" crumb="Process" title="Our Remodeling Process | Brothers Remodelers" description="From consultation and line-item estimate to pre-construction, build and closeout, see how Brothers Remodelers runs every remodeling project." />
        <PageHero title="Our Remodeling Process" subtitle="Five stages, documented, so you always know what happens next." image={concreteImage} crumbs={[{ label: 'Process' }]} />
        <Section>
            <ol className="cells">
                {processSteps.map(([title, text], i) => (
                    <li key={title}>
                        <span className="step-num">{i + 1}</span>
                        <h2 className="t-h3">{title}</h2>
                        <p>{text}</p>
                    </li>
                ))}
            </ol>
        </Section>
        <CtaBand />
    </SiteLayout>
);

export const ProjectsPage = () => (
    <SiteLayout>
        <Meta noindex title="Projects | Brothers Remodelers" description="Project photos from Brothers Remodelers will be published when they can be verified. Request an estimate in the meantime." />
        <PageHero title="Projects" subtitle="Call or send the estimate form and we will talk through the job." image="/images/kitchen.webp" crumbs={[{ label: 'Projects' }]} />
        <CtaBand />
    </SiteLayout>
);

export const ReviewsPage = () => (
    <SiteLayout>
        <Meta noindex title="Reviews | Brothers Remodelers" description="Brothers Remodelers does not publish reviews it cannot link to a public source. Request an estimate instead." />
        <PageHero title="Reviews" subtitle="Call or send the estimate form and we will talk through the job." image="/images/kitchen.webp" crumbs={[{ label: 'Reviews' }]} />
        <CtaBand />
    </SiteLayout>
);

export const SafetyPage = () => (
    <SiteLayout>
        <Meta path="/safety/" crumb="Safety" title="Safety, Licensing & Insurance | Brothers Remodelers" description="Brothers Remodelers holds a Florida Certified General Contractor license, general liability, workers' compensation and disability coverage, with site-specific safety plans on every job." />
        <PageHero title="Safety, Licensing & Insurance" subtitle="Documentation your building, lender or landlord can verify before we mobilize." image={concreteImage} crumbs={[{ label: 'Safety' }]} />
        <Section>
            <ul className="cells first">
                <li><h2 className="t-h3">Insurance certificates</h2><p>{company.license}. Certificates of insurance are issued to your HOA, managing agent or lender on request, usually the same business day.</p></li>
                <li><h2 className="t-h3">Jobsite safety</h2><p>Every job gets a site-specific safety plan: heat and hydration protocols, dust containment and negative air in occupied homes, daily housekeeping, and OSHA-trained supervision on site.</p></li>
                <li><h2 className="t-h3">Inspections and closeout</h2><p>All required building department, special and progress inspections are scheduled by us and recorded in your closeout package alongside sign-offs and warranty documents.</p></li>
            </ul>
        </Section>
        <CtaBand />
    </SiteLayout>
);

const financingFaqs = [
    ['Do you offer financing?', 'Yes. Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. Current promotions are 8.99% for 20 years, 12 months with no payments and no interest, and 6.99% for 10 years. Terms vary. Ask during your estimate.'],
    ['What is PACE?', 'Property Assessed Clean Energy financing. Ygrene offers it to homeowners in Florida. Renew Financial offers it too, including RenewPACE for Florida customers. You repay an assessment on the property, with your property taxes. It is not a personal loan.'],
    ['How is PACE repaid?', 'On the property tax bill, as a non-ad valorem assessment. Florida law allows an authorized program to collect it with the property taxes. You pay it when the tax bill comes, or through an escrow account if that is how you pay taxes now.'],
    ['Does PACE put a lien on the house?', 'Yes. Florida law says the assessment is a lien from the date the financing agreement is recorded, of equal dignity with county taxes. Ygrene describes a first-priority lien, ahead of a mortgage, that stays until the balance is repaid and the county removes the lien.'],
    ['What happens if I sell or refinance?', 'If you sell, you tell the buyer the property has this assessment. A mortgage lender may require the remaining balance paid off before a sale or a refinance. Ygrene and Renew Financial both treat that payoff as the usual case, and clearing the lien can take time.'],
    ['What is an installment plan, and what is unsecured?', 'Service Finance offers promotional and standard installment plans: no interest, deferred interest, or a longer term. The amount and the term are fixed. It is not a credit card. A GreenSky loan is unsecured, with a fixed rate, so the regular monthly payment stays the same. Unsecured means it is not a mortgage on the house.'],
    ['How does a “no interest if paid in full” promotion work?', 'On a GreenSky deferred-interest plan, interest is billed during the promotional period. It is waived if you pay the entire purchase balance before that period ends. If you do not, you owe the interest from the promotional period, plus interest after it. A Service Finance promotion is written into the contract. Ask us about the 12-month offer on this page, then read the agreement before you sign.'],
    ['Will they check my credit?', 'Ygrene bases PACE approval on home equity and the ability to pay the assessment, not a minimum credit score. The credit check is a soft pull and does not change your score. Renew Financial does not base qualification on a credit score. For Service Finance and GreenSky, the credit check is in the application they send you.'],
    ['How long does a decision take?', 'With Ygrene, an online application in a service area can come back in 30 minutes or less. Service Finance, Renew Financial, and GreenSky give their timing in the application.'],
    ['Can I pay it off early?', 'On residential PACE, you can repay the remaining balance at any time, without a prepayment penalty other than nominal administrative costs. Ygrene has no prepayment penalty on residential property. Service Finance has no prepayment penalty.'],
    ['What projects can PACE cover in Florida?', 'Florida law lists residential qualifying improvements: wind-resistant roof work, impact or hurricane windows and doors, efficient heating and cooling, insulation, efficient water heaters, a permanent generator, flood and sewer work, and renewable energy such as solar. What qualifies also depends on the local program. The work we do is the work in your written contract.'],
    ['What are the three promotions?', '8.99% for 20 years, 12 months with no payments and no interest, and 6.99% for 10 years. They are subject to credit approval. Ask which offer fits the project. The monthly payment, if there is one, comes from the lender.'],
    ['Does financing replace the contract?', 'No. You still get a written scope, a price, and a payment schedule. A change is still a written change order before the extra work.'],
    ['How do I apply through Brothers?', `Call ${company.phone} or send the form. We set the site visit and send the line-item written proposal. You then apply with Service Finance, Ygrene, Renew Financial, or GreenSky. Approval comes from the lender.`],
    ['What if I am not approved?', 'You can still take the written proposal and decide how to pay. Approval is the lender’s decision.'],
];

const financingDescription = 'Financing for a Brothers Remodelers project is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. The lender sets the terms. Ask at your estimate.';

export const FinancingPage = () => (
    <SiteLayout>
        <Meta title="Home Remodeling Financing in Florida | Brothers Remodelers" description={financingDescription} />
        <Helmet>
            <link rel="canonical" href={`${SITE}/financing/`} />
            <meta property="og:title" content="Home Remodeling Financing in Florida | Brothers Remodelers" />
            <meta property="og:description" content={financingDescription} />
            <meta property="og:url" content={`${SITE}/financing/`} />
            <script type="application/ld+json">{JSON.stringify(faqPageGraph({
                url: `${SITE}/financing/`,
                name: 'Home Remodeling Financing in Florida | Brothers Remodelers',
                description: financingDescription,
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'Financing', item: `${SITE}/financing/` },
                ],
                faqs: financingFaqs,
            }))}</script>
        </Helmet>
        <PageHero
            title="Home Remodeling Financing in Florida"
            subtitle="Remodel now. Pay over time. Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval."
            image="/images/kitchen.webp"
            imageAlt="Remodeled kitchen"
            crumbs={[{ label: 'Financing' }]}
        />

        <section className="sec"><div className="wrap">
            <div className="fin-head">
                <h2>Three offers. Ask which one fits.</h2>
                <p className="lead">Service Finance, Ygrene, Renew Financial, and GreenSky. Approval and the program are set by the lender.</p>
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
            <ul className="lender-logos row" aria-label="Financing partners">
                <li><img src="/images/lenders/service-finance.png" alt="Service Finance" /></li>
                <li><img src="/images/lenders/ygrene.svg" alt="Ygrene" /></li>
                <li><img src="/images/lenders/renew-financial.png" alt="Renew Financial" /></li>
                <li><img src="/images/lenders/greensky.png" alt="GreenSky" /></li>
            </ul>
        </div></section>

        <section className="sec bg-tint" id="why-finance"><div className="wrap">
            <div className="fin-head">
                <h2>Why homeowners finance their remodel</h2>
                <p className="lead">Financing lets you do the remodel you actually need now, even if you do not have the full amount in cash. You do not have to wait years, or shrink the job to whatever is left in the account.</p>
            </div>
            <div className="fin-cards">
                <article className="fin-card">
                    <h3>Do the remodel now</h3>
                    <p>The bathroom, kitchen, or addition you need does not have to wait on a full savings balance. You price the real scope, then ask a lender whether a payment plan is available.</p>
                </article>
                <article className="fin-card">
                    <h3>Keep your savings</h3>
                    <p>The whole price does not have to leave your account on the first day. Money set aside for an emergency can stay there.</p>
                </article>
                <article className="fin-card">
                    <h3>A payment that fits</h3>
                    <p>The cost can be spread into a monthly payment. You read the lender’s offer and decide if it fits the budget.</p>
                </article>
                <article className="fin-card">
                    <h3>Fix it before it grows</h3>
                    <p>A leaking shower, an old bathroom, or a kitchen that no longer works gets bigger and more expensive when it sits. Doing the work means you live in the finished rooms while you pay.</p>
                </article>
            </div>
            <div className="fin-start">
                <h3>How it works</h3>
                <div className="steps three">
                    <div className="step"><div className="k">1</div><h3>Get your written quote</h3><p>We visit the house and send a line-item written proposal. That is the project.</p></div>
                    <div className="step"><div className="k">2</div><h3>Apply with a partner</h3><p>You apply with Service Finance, Ygrene, Renew Financial, or GreenSky. The lender decides.</p></div>
                    <div className="step"><div className="k">3</div><h3>Pick the offer</h3><p>If an offer fits, you choose it and we schedule the work in the written contract.</p></div>
                </div>
                <div className="btns" style={{ marginTop: 28 }}>
                    <a className="btn btn-primary" href="#quote">Get a written quote</a>
                    <a className="btn btn-line" href={company.phoneHref}>Call {company.phone}</a>
                </div>
            </div>
        </div></section>

        <section className="sec" id="financing-options"><div className="wrap">
            <div className="fin-head">
                <h2>PACE, or an installment plan.</h2>
                <p className="lead">Two ways to pay for the work. Approval and terms are set by the lender.</p>
            </div>
            <div className="fin-options">
                <article className="fin-option">
                    <h3>PACE</h3>
                    <p>Property Assessed Clean Energy financing from Ygrene, for homeowners in Florida, and from Renew Financial, including RenewPACE for Florida customers. You repay an assessment on the property, with your property taxes. It is not a personal loan.</p>
                    <dl>
                        <div><dt>How you repay</dt><dd>On the property tax bill. You pay it when the bill comes, or through escrow if that is how you pay property taxes now.</dd></div>
                        <div><dt>What approval looks at</dt><dd>With Ygrene, home equity and whether you can pay the assessment. There is no minimum credit score, and the credit check is a soft pull. Renew Financial does not base qualification on a credit score.</dd></div>
                        <div><dt>Lien</dt><dd>Yes. The assessment becomes a lien when the agreement is recorded, with the same standing as county taxes. With Ygrene it sits ahead of a mortgage until the balance is paid and the county removes it.</dd></div>
                        <div><dt>Good for</dt><dd>Permanent improvements Florida law lists for a house: wind-resistant roof work, impact or hurricane windows and doors, efficient heating and cooling, insulation, efficient water heaters, a permanent generator, flood and sewer work, and renewable energy such as solar. The work we do is the work in your written contract.</dd></div>
                    </dl>
                    <p className="fin-note">The assessment stays on the property until it is paid. When you sell, you tell the buyer. A mortgage lender may require the balance paid off before a sale or a refinance. Ygrene and Renew Financial both treat that payoff as the usual case, and clearing the lien can take time.</p>
                </article>
                <article className="fin-option">
                    <h3>Installment plans</h3>
                    <p>Service Finance offers promotional and standard installment plans: no interest, deferred interest, or a longer term. The amount and the term are fixed. It is not a credit card. A GreenSky loan is unsecured, with a fixed rate, so the regular monthly payment stays the same.</p>
                    <dl>
                        <div><dt>How you repay</dt><dd>In payments to the lender. Service Finance sends a monthly statement. On a GreenSky plan, the regular payment stays the same.</dd></div>
                        <div><dt>What approval looks at</dt><dd>The lender reviews the application and sets the terms. The credit details are in the application they send you.</dd></div>
                        <div><dt>Lien</dt><dd>A GreenSky loan is unsecured. It is not a mortgage on the house. Service Finance is an installment contract for a set amount and term.</dd></div>
                        <div><dt>Good for</dt><dd>The home-improvement work in your written contract. Service Finance finances products such as HVAC, windows, doors, flooring, plumbing, and insulation. A GreenSky account pays the contractor you apply with.</dd></div>
                    </dl>
                    <p className="fin-note">On a deferred-interest promotion, interest accrues during the promotional period. It is waived if you pay the purchase balance in full before the period ends. If you do not, that interest comes due. A Service Finance promotion is written into the contract. Read it before you sign, and ask which of the three offers fits the project.</p>
                </article>
            </div>
        </div></section>

        <section className="sec bg-navy"><div className="wrap">
            <div className="fin-head">
                <h2>The project is priced first.</h2>
                <p className="lead">Financing pays for a scope you have already read. It does not replace the proposal.</p>
            </div>
            <div className="steps four">
                {[
                    ['See the house', 'We visit, measure, and talk through the work. The price comes after we have seen the house.'],
                    ['Read the proposal', 'You get a line-item written proposal. That is the project you would be asking a lender to finance.'],
                    ['Ask at the estimate', 'Tell us you want to look at Service Finance, Ygrene, Renew Financial, or GreenSky. Approval comes from the lender.'],
                    ['The lender answers', 'If you apply, the lender sets the terms and whether you are approved. Then the remodel still follows the written contract.'],
                ].map(([title, text], index) => (
                    <div className="step" key={title}><div className="k">{index + 1}</div><h3>{title}</h3><p>{text}</p></div>
                ))}
            </div>
        </div></section>

        <section className="sec"><div className="wrap">
            <div className="fin-head">
                <h2>The work in the contract.</h2>
                <p className="lead">Financing is for a Brothers Remodelers project in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota County. The lender decides what it will finance.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    ['Kitchens', 'A full kitchen remodel or a smaller scope, once it is a written proposal.', '/services/kitchen-remodeling/'],
                    ['Bathrooms', 'Showers, tubs, and the rest of a bathroom remodel under the same contract.', '/services/bathroom-remodeling/'],
                    ['Additions', 'A room added to the house, permitted and priced before anyone talks about a payment.', '/services/home-additions/'],
                    ['Whole home', 'Several rooms sequenced as one project, with one scope to finance.', '/services/whole-home-remodeling/'],
                ].map(([title, text, to]) => (
                    <Link key={title} to={to} className="min-w-0 border-t border-neutral-300 pt-4 hover:border-[var(--navy)]">
                        <h3 className="t-h4">{title}</h3>
                        <p className="t-body mt-2">{text}</p>
                    </Link>
                ))}
            </div>
            <p className="t-body mt-6 max-w-3xl">A change after you start is still a written change order before the extra work. The two-year workmanship warranty on the construction is separate from whatever the lender’s agreement says.</p>
        </div></section>

        <section className="sec bg-tint"><div className="wrap">
            <div className="lede-split">
                <h2>Questions before you apply</h2>
                <div>
                    <p className="lead">The questions to settle before you apply.</p>
                    <div className="btns mt-6"><a className="btn btn-primary" href={company.phoneHref}>Call {company.phone}</a></div>
                </div>
            </div>
            <FaqColumns items={financingFaqs} />
        </div></section>

        <section className="sec" id="financing-sources"><div className="wrap">
            <div className="fin-head">
                <h2>Where these facts come from</h2>
            </div>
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

        <EstimateBand
            heading="Ask about financing at the visit."
            text="We will price the work in a line-item written proposal. Service Finance, Ygrene, Renew Financial, and GreenSky are available, subject to credit approval. The lender sets the terms."
        />
    </SiteLayout>
);

export const CareersPage = () => (
    <SiteLayout>
        <Meta path="/careers/" crumb="Careers" title="Remodeling Careers in Tampa Bay | Brothers Remodelers" description="Join Brothers Remodelers. We hire carpenters, laborers and project managers across Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties." />
        <PageHero title="Remodeling Careers in Tampa Bay" subtitle="We hire people who take pride in the punch list." image="/images/hero-carpenter.webp" crumbs={[{ label: 'Careers' }]} />
        <Section className="bg-tint">
            <QuoteForm
                variant="tight"
                sourcePage="/careers/"
                aside={(
                    <>
                        <h2 className="t-h2">Work with us</h2>
                        <div className="lead mt-5 space-y-4">
                            <p>We are regularly hiring lead carpenters, skilled laborers and project managers. Pay is competitive and weekly, tools and PPE are provided, and we promote from the field.</p>
                            <p>Send your experience and the trades you are strongest in to <a className="link" href={`mailto:${company.email}`}>{company.email}</a>, or send the form and we will call you.</p>
                        </div>
                        <dl className="hub-proof">
                            <div><dt>Roles</dt><dd>Lead carpenters, laborers, project managers</dd></div>
                            <div><dt>Pay</dt><dd>Competitive, paid weekly</dd></div>
                            <div><dt>Tools and PPE</dt><dd>Provided</dd></div>
                            <div><dt>Promotion</dt><dd>From the field</dd></div>
                        </dl>
                        <img {...imageSources('/images/construction-site.webp', '(max-width: 1020px) 100vw, 45vw')} alt="" loading="lazy" className="mt-9 h-56 w-full object-cover" />
                    </>
                )}
            />
        </Section>
    </SiteLayout>
);

export const FaqPage = () => (
    <SiteLayout>
        <Meta title="Home Remodeling Questions and Answers | Brothers Remodelers" description="Answers about licensing, pricing, timelines, change orders, warranties and service areas for Brothers Remodelers." />
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(faqPageGraph({
                url: `${SITE}/faq/`,
                name: 'Home Remodeling Questions and Answers | Brothers Remodelers',
                description: 'Answers about licensing, pricing, timelines, change orders, warranties and service areas for Brothers Remodelers.',
                crumbs: [
                    { name: 'Home', item: `${SITE}/` },
                    { name: 'FAQ', item: `${SITE}/faq/` },
                ],
                faqs,
            }))}</script>
        </Helmet>
        <PageHero title="Home Remodeling Questions and Answers" subtitle="Straight answers to what owners ask before signing a construction contract." image={heroImage} crumbs={[{ label: 'FAQ' }]} />
        <Section><FaqColumns items={faqs} /></Section>
        <CtaBand />
    </SiteLayout>
);

const quoteHelps = [
    ['Photos of the room or the area', 'Take one from each corner, plus the electrical panel if the job adds appliances or lighting. You can attach them to the form.'],
    ['Rough measurements', 'Length, width and ceiling height are enough. We measure properly at the visit.'],
    ['What stays and what goes', 'Tell us if the sink, the shower, a wall or the floor is staying where it is. Moving them is what changes a price most.'],
    ['The address or ZIP code', 'It tells us which city or county issues the permit, and whether a flood zone or wind rules apply.'],
    ['A budget range', 'A range helps us suggest finishes that fit. Our cost guides show published market prices if you are not sure where to start.'],
    ['Your timing', 'Mention a move, a sale or a guest arriving. It decides what has to be ordered first.'],
];

const quoteFaqs = [
    ['Is the quote really free?', 'Yes. The visit and the written proposal cost nothing, and you do not have to go ahead.'],
    ['Can you give me a price over the phone?', 'We can talk about published market ranges on the phone. Your price comes after we see the house, because what is behind the walls and what the permit asks for can change it.'],
    ['What will the proposal show?', 'A price on each line, the allowances for finishes you still have to choose, and what is not included. That lets you compare it with another bid.'],
    ['What if the scope changes after I sign?', 'Any change is written up as a change order, with its price, before that work is done.'],
];

const EstimatePage = ({ title, description, h1, crumb, path, pageType, lead, children = null }) => (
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
        <section className="sec bg-tint" style={{ paddingTop: 72 }}>
            <div className="wrap">
                <div className="crumbs"><Link to="/">Home</Link> <span>/</span> {crumb}</div>
                <div className="split contact">
                    <div>
                        <h1 className="page-h1">{h1}</h1>
                        <p className="lead" style={{ marginBottom: 40 }}>{lead}</p>
                        <QuoteForm bare />
                    </div>
                    <aside style={{ paddingTop: 8 }}>
                        <div className="contact-cards">
                            <div><p className="k">Call</p><a className="v" href={company.phoneHref}>{company.phone}</a></div>
                            <div><p className="k">Email</p><a className="v sm" href={`mailto:${company.email}`}>{company.email}</a></div>
                            <div><p className="k">Tampa office</p><div className="v sm">{company.streetAddress}<br />{company.addressLocality}, {company.addressRegion} {company.postalCode}</div></div>
                            <div><p className="k">Hours</p><div className="v sm">Mon–Sat, 7:00am–6:00pm</div></div>
                            <div><p className="k">License</p><div className="v sm">Licensed Florida Certified General Contractor, CGC1542451</div></div>
                        </div>
                        <GulfCoastMap inset={false} className="no-inset" />
                    </aside>
                </div>
            </div>
        </section>
        {children}
    </SiteLayout>
);

export const ContactPage = () => (
    <EstimatePage
        title="Contact Us for a Remodeling Estimate | Brothers Remodelers"
        description={`Get a remodeling estimate from Brothers Remodelers. Call ${company.phone} or send the form. Office at ${company.address}.`}
        h1="Contact Brothers Remodelers"
        crumb="Contact"
        path="/contact/"
        pageType="ContactPage"
        lead="Call, email or send the form. It works for a new project, a question about a proposal, or a job already under way."
    />
);

export const QuotePage = () => (
    <EstimatePage
        title="Request a Free Remodeling Quote | Brothers Remodelers"
        description="Tell us about the job. We will call you back to set up a site visit, then send a written proposal."
        h1="Request a Free Remodeling Quote"
        crumb="Request a Quote"
        path="/quote/"
        pageType="WebPage"
        lead="Tell us a little about the job. We will call you back to set up a site visit, then send a written proposal."
    >
        <Section>
            <h2 className="t-h2">What helps us price your job</h2>
            <Cells items={quoteHelps} />
            <h2 className="t-h2 mt-16">Questions about the quote</h2>
            <FaqColumns items={quoteFaqs} />
        </Section>
    </EstimatePage>
);

export const PrivacyPage = () => (
    <SiteLayout>
        <Meta path="/privacy/" crumb="Privacy" title="Privacy Policy | Brothers Remodelers" description="How Brothers Remodelers collects, uses and protects the information you submit through quote requests and contact forms." />
        <PageHero title="Privacy Policy" crumbs={[{ label: 'Privacy' }]} />
        <Section>
            <div className="lede-split legal">
                <h2 className="t-h3">In short</h2>
                <div className="t-body space-y-4">
                    <p>We collect only the details you submit through our quote and contact forms: name, email, phone, project location and project description. We use them to prepare your estimate and to contact you about your project.</p>
                    <p>We do not sell or rent your information. We share it only with team members and trade partners who need it to price or perform your work.</p>
                    <p>To request deletion of your information, email <a className="link" href={`mailto:${company.email}`}>{company.email}</a>.</p>
                </div>
            </div>
            <div className="lede-split legal">
                <h2 id="information-we-collect" className="t-h3">Information we collect and how we use it</h2>
                <div className="t-body space-y-4">
                    <p>We collect the name, phone, email, ZIP or project location, and project details you submit. We use that information only to contact you about your request, schedule estimates, and provide our services. We do not sell, rent, or trade your personal information, and we do not share your phone number or text-messaging consent with third parties or affiliates for their marketing.</p>
                </div>
            </div>
            <div className="lede-split legal">
                <h2 id="calls-and-text-messages" className="t-h3">Calls and text messages</h2>
                <div className="t-body space-y-4">
                    <p>By submitting a form, you consent to calls and text messages from {company.name} about your project and estimate. Message and data rates may apply, and message frequency varies. Reply STOP to opt out or HELP for help. To have your information updated or deleted, contact <a className="link" href="mailto:support@brothersremodelers.com">support@brothersremodelers.com</a>.</p>
                </div>
            </div>
        </Section>
    </SiteLayout>
);

export const TermsPage = () => (
    <SiteLayout>
        <Meta path="/terms/" crumb="Terms" title="Terms of Service | Brothers Remodelers" description="Terms governing use of the Brothers Remodelers website, estimates, and communications." />
        <PageHero title="Terms of Service" crumbs={[{ label: 'Terms' }]} />
        <Section>
            <div className="lede-split legal">
                <h2 className="t-h3">What this website is</h2>
                <div className="t-body space-y-4">
                    <p>Content on this website is provided for general information about our construction services. Pricing examples and timelines are illustrative and are not offers.</p>
                </div>
            </div>
            <div className="lede-split legal">
                <h2 className="t-h3">When an estimate is binding</h2>
                <div className="t-body space-y-4">
                    <p>Estimates become binding only when issued in a signed written contract that states scope, schedule and payment milestones.</p>
                </div>
            </div>
            <div className="lede-split legal">
                <h2 className="t-h3">How we contact you</h2>
                <div className="t-body space-y-4">
                    <p>By submitting a form you consent to be contacted about your project by phone, text or email.</p>
                </div>
            </div>
        </Section>
    </SiteLayout>
);
