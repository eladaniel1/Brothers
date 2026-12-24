import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout, { CtaBand, PageHero, Section } from '@/components/SiteLayout';
import QuoteForm from '@/components/QuoteForm';
import { areas, company } from '@/data/site';
import {
    CONTRACTOR_ID,
    ORGANIZATION_ID,
    SITE,
    WEBSITE_ID,
    breadcrumbNode,
    contractorNode,
    faqNode,
    organizationNode,
    websiteNode,
} from '@/data/schema';
import { budgetForPath } from '@/data/budgetTiers';
import { getTopicPage } from '@/data/topicPages';

const Rich = ({ parts }) => {
    const list = Array.isArray(parts) ? parts : [parts];
    return list.map((part, index) => {
        if (typeof part === 'string') return <React.Fragment key={index}>{part}</React.Fragment>;
        if (part.href) {
            return (
                <a key={index} href={part.href} className="link" rel="noopener noreferrer">
                    {part.t}
                </a>
            );
        }
        const to = part.to.endsWith('/') ? part.to : `${part.to}/`;
        return (
            <Link key={index} to={to} className="link">
                {part.t}
            </Link>
        );
    });
};

const LinkGrid = ({ links }) => (
    <ul className="link-list mt-4">
        {links.map((item) => (
            <li key={item.to} className="min-w-0">
                <Link to={item.to} className="link-row min-w-0">
                    <span className="min-w-0 break-words">{item.label}</span>
                    <ArrowRight className="link-row-arrow" />
                </Link>
            </li>
        ))}
    </ul>
);

const DataTable = ({ table }) => (
    <div className="mt-6 min-w-0 max-w-full">
        <div className="grid gap-3 md:hidden">
            {table.rows.map((row) => (
                <article key={row[0]} className="min-w-0 border border-neutral-200 p-4">
                    <h3 className="t-h4 break-words">{row[0]}</h3>
                    {row.slice(1).map((cell, index) => (
                        <p key={table.columns[index + 1]} className="t-body mt-2">
                            <span className="font-semibold text-neutral-900">{table.columns[index + 1]}. </span>
                            {cell}
                        </p>
                    ))}
                </article>
            ))}
        </div>
        <div className="hidden max-w-full overflow-x-auto md:block">
            <table className="w-full table-auto border-collapse text-left text-sm">
                <caption className="sr-only">{table.caption}</caption>
                <thead className="bg-neutral-50">
                    <tr>
                        {table.columns.map((column) => (
                            <th key={column} scope="col" className="t-label border-b border-neutral-200 px-3 py-3">{column}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {table.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-neutral-200 align-top">
                            {row.map((cell, index) => (
                                index === 0
                                    ? <th key={cell} scope="row" className="break-words px-3 py-3 font-semibold text-neutral-900">{cell}</th>
                                    : <td key={table.columns[index]} className="break-words px-3 py-3 leading-relaxed text-neutral-700">{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const Blocks = ({ blocks }) => blocks.map((block, index) => {
    if (block.p) {
        return (
            <p key={index} id={block.id} className="t-body mt-4 break-words">
                <Rich parts={block.p} />
            </p>
        );
    }
    if (block.ul) {
        return (
            <ul key={index} className="mt-4 space-y-3">
                {block.ul.map((item) => (
                    <li key={item} className="t-body flex gap-3 break-words">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[hsl(var(--brand))]" />
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        );
    }
    if (block.cards) {
        return (
            <div key={index} className="mt-6 grid gap-4 md:grid-cols-2">
                {block.cards.map((card) => (
                    <article key={card.name} className="flex min-w-0 flex-col border border-neutral-200 p-4">
                        <p className="t-label">{card.tag}</p>
                        <h3 className="t-h4 mt-2 break-words">{card.name}</h3>
                        <p className="t-body mt-2">{card.fact}</p>
                        <p className="t-body mt-3">{card.note}</p>
                    </article>
                ))}
            </div>
        );
    }
    if (block.table) return <DataTable key={index} table={block.table} />;
    if (block.figure) {
        const fig = block.figure;
        return (
            <figure key={index} className="mt-6 min-w-0">
                <img
                    src={fig.src}
                    alt={fig.alt}
                    width={fig.width || 1200}
                    height={fig.height || 800}
                    loading="lazy"
                    className="aspect-[3/2] w-full max-w-full object-cover"
                />
                {fig.caption ? <figcaption className="t-body mt-2 break-words">{fig.caption}</figcaption> : null}
            </figure>
        );
    }
    if (block.sources) {
        return (
            <ul key={index} className="mt-4 space-y-2">
                {block.sources.map((source) => (
                    <li key={source.href} className="t-body min-w-0 break-words">
                        <a href={source.href} className="link" rel="noopener noreferrer">
                            {source.label}
                        </a>
                    </li>
                ))}
            </ul>
        );
    }
    return null;
});

const schemaFor = (page, url) => {
    const crumbs = [
        { name: 'Home', item: `${SITE}/` },
        ...page.crumbs.map((crumb) => ({
            name: crumb.label,
            item: crumb.to ? `${SITE}${crumb.to.endsWith('/') ? crumb.to : `${crumb.to}/`}` : url,
        })),
    ];
    const breadcrumbId = `${url}#breadcrumb`;
    const nodes = [organizationNode, websiteNode, contractorNode];
    if (page.kind === 'guide') {
        nodes.push({
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: page.h1,
            description: page.metaDescription,
            datePublished: page.date,
            dateModified: page.date,
            author: { '@id': ORGANIZATION_ID },
            publisher: { '@id': ORGANIZATION_ID },
            mainEntityOfPage: url,
            image: `${SITE}${page.image}`,
        });
        nodes.push({
            '@type': 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: page.metaTitle,
            description: page.metaDescription,
            dateModified: page.date,
            isPartOf: { '@id': WEBSITE_ID },
            breadcrumb: { '@id': breadcrumbId },
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#aeo-answer'] },
        });
    } else {
        const serviceId = `${url}#service`;
        nodes.push({
            '@type': 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: page.metaTitle,
            description: page.metaDescription,
            dateModified: page.date,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': serviceId },
            breadcrumb: { '@id': breadcrumbId },
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#aeo-answer'] },
        });
        nodes.push({
            '@type': 'Service',
            '@id': serviceId,
            name: page.h1,
            serviceType: page.serviceType,
            url,
            description: page.metaDescription,
            provider: { '@id': CONTRACTOR_ID },
            areaServed: page.areaServed || [
                'Hillsborough County',
                'Pinellas County',
                'Pasco County',
                'Manatee County',
                'Sarasota County',
            ].map((name) => ({ '@type': 'AdministrativeArea', name: `${name}, Florida` })),
        });
    }
    nodes.push(breadcrumbNode(breadcrumbId, crumbs));
    nodes.push(faqNode(`${url}#faq`, page.faqs.map((faq) => [faq.q, faq.a])));
    return { '@context': 'https://schema.org', '@graph': nodes };
};

const TopicPage = () => {
    const { pathname } = useLocation();
    const page = getTopicPage(pathname);
    if (!page) return <Navigate to="/services/" replace />;

    const url = `${SITE}${page.path}`;
    const graph = schemaFor(page, url);
    const image = `${SITE}${page.image}`;

    return (
        <SiteLayout>
            <Helmet>
                <title>{page.metaTitle}</title>
                <meta name="description" content={page.metaDescription} />
                <link rel="canonical" href={url} />
                <meta property="og:title" content={page.metaTitle} />
                <meta property="og:description" content={page.metaDescription} />
                <meta property="og:url" content={url} />
                <meta property="og:type" content={page.kind === 'guide' ? 'article' : 'website'} />
                <meta property="og:site_name" content="Brothers Remodelers" />
                <meta property="og:image" content={image} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={page.metaTitle} />
                <meta name="twitter:description" content={page.metaDescription} />
                <meta name="twitter:image" content={image} />
                <script type="application/ld+json">{JSON.stringify(graph)}</script>
            </Helmet>
            <PageHero
                title={page.h1}
                image={page.image}
                imageAlt={page.imageAlt}
                crumbs={page.crumbs}
                afterTitle={(
                    <p id="aeo-answer" className="lead">{page.answer}</p>
                )}
            />
            <Section>
                <p className="text-sm font-semibold text-neutral-700">Licensed Florida Certified General Contractor, CGC1542451</p>
                <p className="t-body mt-2 max-w-3xl">Active Florida DBPR license CGC1542451 for Republic Renovations Inc, doing business as Brothers Remodelers.</p>
                {page.bylineNote ? <p className="t-body mt-2 max-w-3xl">{page.bylineNote}</p> : null}
                {page.hero ? <p className="t-body mt-4 max-w-3xl break-words">{page.hero}</p> : null}
                {page.photo ? (
                    <img
                        src={page.photo}
                        alt={page.photoAlt}
                        width="960"
                        height="720"
                        loading="lazy"
                        className="mt-6 aspect-[4/3] w-full max-w-3xl object-cover"
                    />
                ) : null}
                {page.stats?.length ? (
                    <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {page.stats.map((stat) => (
                            <div key={stat.label} className="min-w-0 border border-neutral-200 bg-neutral-50 p-5">
                                <p className="t-h3 break-words">{stat.num}</p>
                                <p className="mt-2 text-sm text-neutral-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                ) : null}
                {page.sections.map((section) => (
                    <section key={section.h2} id={section.id} className="topic-sec scroll-mt-28">
                        <h2 className="t-h3 break-words">{section.h2}</h2>
                        <div className="min-w-0"><Blocks blocks={section.blocks} /></div>
                    </section>
                ))}
            </Section>
            <section id="quote" className="bg-tint">
                <div className="wrap py-14 lg:py-20">
                    <QuoteForm
                        variant="tight"
                        defaultService={page.serviceName}
                        defaultCity={page.defaultCity}
                        serviceChoices={[page.serviceName]}
                        budgetOptions={budgetForPath(page.path)}
                        aside={(
                            <>
                                <h2 className="t-h2 break-words">{page.quoteHeading}</h2>
                                <p className="lead mt-4 break-words">{page.quoteText}</p>
                                <dl className="mt-8 grid gap-4 border-y border-neutral-300 py-5 sm:grid-cols-3">
                                    <div>
                                        <dt className="t-label">License</dt>
                                        <dd className="t-h4">{company.licenseNumber}</dd>
                                    </div>
                                    <div>
                                        <dt className="t-label">Warranty</dt>
                                        <dd className="t-h4">2-year workmanship</dd>
                                    </div>
                                    <div>
                                        <dt className="t-label">Call</dt>
                                        <dd className="t-h4">
                                            <a className="text-[var(--navy)]" href={company.phoneHref}>{company.phone}</a>
                                        </dd>
                                    </div>
                                </dl>
                                <ul className="mt-6 space-y-3">
                                    {[
                                        'Measure on site, then a written scope',
                                        'Line-item written proposal',
                                        'Changes are written change orders before the work',
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-3 text-neutral-700">
                                            <svg viewBox="0 0 16 16" className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true">
                                                <rect width="16" height="16" fill="#0B1F4A" />
                                                <path d="M3.5 8.2 6.4 11l6.1-6.2" fill="none" stroke="#fff" strokeWidth="1.8" />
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
            <Section>
                <h2 className="t-h2 break-words">Where we work</h2>
                <p className="t-body mt-4 max-w-3xl">
                    Brothers Remodelers serves Hillsborough, Pinellas, Pasco, Manatee and Sarasota counties. The office is at {company.address}.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {areas.map((area) => (
                        <Link key={area.slug} to={`/areas-we-serve/${area.slug}/`} className="min-w-0 border border-neutral-200 p-4 hover:border-[hsl(var(--brand))]">
                            <h3 className="t-h4 break-words">{area.city.replace(' County', '')}</h3>
                            <p className="t-body mt-2">{area.neighborhoods.slice(0, 4).join(', ')}</p>
                        </Link>
                    ))}
                </div>
                <section className="topic-sec">
                <h2 className="t-h3 break-words">Questions homeowners ask</h2>
                <div className="min-w-0 divide-y divide-neutral-200 border-b border-neutral-200">
                    {page.faqs.map((faq) => (
                        <div key={faq.q} className="py-5 first:pt-0">
                            <h3 className="t-h4 break-words">{faq.q}</h3>
                            <p className="t-body mt-2 break-words">{faq.a}</p>
                        </div>
                    ))}
                </div>
                </section>
                <h2 className="t-h2 mt-12 break-words">Related pages</h2>
                <LinkGrid links={page.related} />
            </Section>
            <CtaBand heading={page.cta} />
        </SiteLayout>
    );
};

export default TopicPage;
