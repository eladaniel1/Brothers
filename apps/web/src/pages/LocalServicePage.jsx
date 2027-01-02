import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout, { CtaBand, PageHero, Section } from '@/components/SiteLayout';
import { Cells, FaqColumns } from '@/components/HubBlocks';
import DataTable from '@/components/DataTable';
import EstimateBand from '@/components/EstimateBand';
import ProjectPlanner from '@/components/ProjectPlanner';
import { brandSchemaFor } from '@/data/brands';
import { CONTRACTOR_ID, ORGANIZATION_ID, WEBSITE_ID, contractorNode, organizationNode, websiteNode } from '@/data/schema';
import { LAST_UPDATED, LAST_UPDATED_ISO, getCityEssay } from '@/data/essays';
import { getLocalCity, isTradePageCity, tradePageCities } from '@/data/localCities';
import { getLocalTrade, localTrades } from '@/data/localTrades';
import { company, services } from '@/data/site';
import { getTradePrices } from '@/data/tradePrices';

const SITE = 'https://brothersremodelers.com';

// One trade in one city, e.g. /services/ac-repair/st-petersburg/. Written
// answer-first for search and AI assistants: a short direct answer, a key-facts
// table, local context and considerations, brands and local FAQs. The generic
// scope and process live on the main service page, linked from here, so the 13
// city pages for a trade do not repeat the same blocks.
const plannerRooms = { 'kitchen-remodeling': 'kitchen', 'bathroom-remodeling': 'bathroom' };

const Columns = ({ paragraphs }) => (
    <div className="t-body cols mt-8">
        {paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
    </div>
);

// "AC Replacement" reads as "AC replacement" mid-sentence, not "ac replacement".
const lowerName = (name) => name.toLowerCase().replace(/\b(ac|hvac)\b/g, (m) => m.toUpperCase());

const LocalServicePage = () => {
    const { slug, citySlug } = useParams();
    const trade = getLocalTrade(slug);
    const city = getLocalCity(citySlug);
    const service = services.find((s) => s.slug === slug);
    if (!trade || !city || !service || !isTradePageCity(city.slug)) {
        return <Navigate to={trade && service ? `/services/${slug}/` : '/services/'} replace />;
    }

    const essay = getCityEssay(slug, city.slug);
    if (!essay) return <Navigate to={`/services/${slug}/`} replace />;
    const h1 = essay.title.split(' | ')[0];
    const prices = getTradePrices(slug, city);
    const plannerRoom = plannerRooms[slug];
    const permitLabel = city.permitOffice.replace(/^the /i, '').replace(/\.$/, '');
    const permitHead = city.permitOffice.split(/,| for /)[0];
    const permitShort = /City of /i.test(permitHead) && /County/i.test(city.permitOffice)
        ? 'City or county'
        : /City of /i.test(permitHead)
            ? `City of ${city.name}`
            : city.county.replace(/ County$/, '');
    const url = `${SITE}/services/${slug}/${city.slug}/`;
    const nearby = tradePageCities.filter((item) => item.slug !== city.slug && (city.nearby || []).includes(item.slug));
    const nearbyShown = nearby.length ? nearby : tradePageCities.filter((item) => item.slug !== city.slug).slice(0, 4);
    const otherTrades = localTrades.filter((t) => t.slug !== slug);

    const graph = {
        '@context': 'https://schema.org',
        '@graph': [
            organizationNode,
            websiteNode,
            contractorNode,
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: essay.title,
                description: essay.description,
                dateModified: LAST_UPDATED_ISO,
                isPartOf: { '@id': WEBSITE_ID },
                about: { '@id': `${url}#service` },
                publisher: { '@id': ORGANIZATION_ID },
                breadcrumb: { '@id': `${url}#breadcrumb` },
            },
            {
                '@type': 'Service',
                '@id': `${url}#service`,
                name: h1,
                serviceType: trade.name,
                url,
                description: essay.answer,
                provider: { '@id': CONTRACTOR_ID },
                areaServed: {
                    '@type': 'City',
                    name: city.name,
                    containedInPlace: { '@type': 'AdministrativeArea', name: `${city.county}, Florida` },
                },
                brand: brandSchemaFor(slug),
            },
            {
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                mainEntity: essay.faqs.map(({ q, a }) => ({
                    '@type': 'Question',
                    name: q,
                    acceptedAnswer: { '@type': 'Answer', text: a },
                })),
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${url}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
                    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services/` },
                    { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE}/services/${slug}/` },
                    { '@type': 'ListItem', position: 4, name: city.name, item: url },
                ],
            },
            {
                '@type': 'HowTo',
                name: `How ${lowerName(trade.name)} runs in ${city.name}`,
                step: essay.steps.map((step, index) => ({
                    '@type': 'HowToStep',
                    position: index + 1,
                    name: step.title,
                    text: step.text,
                })),
            },
        ],
    };

    return (
        <SiteLayout>
            <Helmet>
                <title>{essay.title}</title>
                <meta name="description" content={essay.description} />
                <link rel="canonical" href={url} />
                <meta property="og:title" content={essay.title} />
                <meta property="og:description" content={essay.description} />
                <meta property="og:url" content={url} />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Brothers Remodelers" />
                <meta property="og:image" content={`${SITE}${service.image}`} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={essay.title} />
                <meta name="twitter:description" content={essay.description} />
                <meta name="twitter:image" content={`${SITE}${service.image}`} />
                <script type="application/ld+json">{JSON.stringify(graph)}</script>
            </Helmet>
            <PageHero
                title={h1}
                subtitle={`${trade.name} in ${city.name}, ${city.county}. License ${company.licenseNumber}.`}
                image={service.image}
                imageAlt={`${trade.name} in ${city.name}, Florida`}
                crumbs={[{ label: 'Services', to: '/services/' }, { label: service.title, to: `/services/${slug}/` }, { label: city.name }]}
            />
            <div className="hub">
                <dl className="glance">
                    <div><dt>Florida GC license</dt><dd>{company.licenseNumber}</dd></div>
                    <div><dt>County</dt><dd>{city.county.replace(/ County$/, '')}</dd></div>
                    <div><dt>{permitShort}</dt><dd>{permitLabel}</dd></div>
                    <div><dt>Workmanship warranty</dt><dd>Two years</dd></div>
                </dl>
                <Section>
                    <div className="lede-split">
                        <h2>Who handles {lowerName(trade.name)} in {city.name}?</h2>
                        <div>
                            <p id="aeo-answer" className="lead">{essay.answer}</p>
                            <p className="small mute mt-4">Last updated {LAST_UPDATED}</p>
                        </div>
                    </div>
                </Section>
                <Section className="border-t">
                    <h2>What the {lowerName(trade.name)} work includes</h2>
                    <Columns paragraphs={essay.included} />
                </Section>
                <Section className="bg-navy">
                    <h2>How the job runs</h2>
                    <Cells items={essay.steps.map((step) => [step.title, step.text])} numbered />
                </Section>
                <Section>
                    <h2>Permits and the local rules</h2>
                    <Columns paragraphs={[...essay.permits, ...essay.local]} />
                </Section>
                {plannerRoom
                    ? <ProjectPlanner room={plannerRoom} city={city.slug} heading={`See what a job like yours costs in ${city.name}`} />
                    : <EstimateBand text={`Written price for ${trade.name} in ${city.name}, line by line, after we see the job.`} defaultCity={city.county} />}
                <Section>
                    {prices && (
                        <>
                            <h2>{prices.question}</h2>
                            <p className="t-body mt-8">{prices.answer} {prices.note}</p>
                            <DataTable table={prices.table} />
                            <p className="small mute mt-4">
                                {'Published market prices, checked in December 2026. They are not a Brothers Remodelers quote. Sources: '}
                                {prices.sources.map((source, index) => (
                                    <React.Fragment key={source.href}>
                                        {index > 0 && '; '}
                                        <a href={source.href} target="_blank" rel="noopener noreferrer" className="underline">{source.label}</a>
                                    </React.Fragment>
                                ))}
                                .
                            </p>
                        </>
                    )}
                    {prices ? <h3 className="t-h3 mt-10">What affects the cost</h3> : <h2>What affects the cost</h2>}
                    <Columns paragraphs={essay.cost} />
                    <p className="btns mt-10">
                        {prices?.guides.map(([label, to]) => <Link key={to} className="btn btn-line" to={to}>{label}</Link>)}
                        <Link className="btn btn-navy" to={`/services/${slug}/`}>{trade.name} service details</Link>
                        <Link className="btn btn-line" to={city.areaUrl.endsWith('/') ? city.areaUrl : `${city.areaUrl}/`}>{city.name} service area</Link>
                    </p>
                </Section>
                <Section className="bg-tint">
                    <h2>Questions homeowners ask</h2>
                    <FaqColumns items={essay.faqs.map(({ q, a }) => [q, a])} />
                </Section>
                <Section>
                    <div className="hub-links">
                        <div>
                            <h3 className="t-h3">Same trade nearby</h3>
                            <ul className="link-fill">
                                {nearbyShown.map((c) => (
                                    <li key={c.slug}>
                                        <Link className="link-row" to={`/services/${slug}/${c.slug}/`}>{trade.name} in {c.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="t-h3">Other trades in {city.name}</h3>
                            <ul className="link-fill">
                                {otherTrades.map((t) => (
                                    <li key={t.slug}>
                                        <Link className="link-row" to={`/services/${t.slug}/${city.slug}/`}>{t.name} in {city.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Section>
            </div>
            <CtaBand heading={`Get an estimate in ${city.name}`} />
        </SiteLayout>
    );
};

// "<Trade> by city" links for a service page. Renders nothing for services
// without local pages.
export const LocalCityLinks = ({ slug }) => {
    const trade = getLocalTrade(slug);
    if (!trade) return null;
    return (
        <div>
            <h3 className="t-h3">{trade.name} by city</h3>
            <ul className="link-fill five">
                {tradePageCities.map((c) => (
                    <li key={c.slug}>
                        <Link to={`/services/${slug}/${c.slug}/`} className="link-row">
                            {trade.name} in {c.name}
                            <ArrowRight className="link-row-arrow" />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LocalServicePage;
