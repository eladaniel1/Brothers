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
    reviewerPerson,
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
                <a key={index} href={part.href} className="font-semibold underline decoration-neutral-300 underline-offset-2 hover:text-[hsl(var(--brand))]" rel="noopener noreferrer">
                    {part.t}
                </a>
            );
        }
        const to = part.to.endsWith('/') ? part.to : `${part.to}/`;
        return (
            <Link key={index} to={to} className="font-semibold text-[hsl(var(--ink))] underline decoration-[hsl(var(--brand))] underline-offset-4 hover:text-[hsl(var(--brand))]">
                {part.t}
            </Link>
        );
    });
};

const LinkGrid = ({ links }) => (
    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((item) => (
            <li key={item.to} className="min-w-0">
                <Link to={item.to} className="group flex min-w-0 items-center justify-between gap-3 border border-neutral-200 px-4 py-3 text-sm font-semibold hover:border-[hsl(var(--brand))]">
                    <span className="min-w-0 break-words">{item.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400 group-hover:text-[hsl(var(--brand))]" />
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
                    <h3 className="font-display break-words text-lg font-bold uppercase">{row[0]}</h3>
                    {row.slice(1).map((cell, index) => (
                        <p key={table.columns[index + 1]} className="mt-2 text-sm leading-relaxed text-neutral-700">
                            <span className="font-semibold text-neutral-900">{table.columns[index + 1]}. </span>
                            {cell}
                        </p>
                    ))}
                </article>
            ))}
        </div>
        <div className="hidden max-w-full overflow-x-auto md:block">
            <table className="w-full table-fixed border-collapse text-left text-sm">
                <caption className="sr-only">{table.caption}</caption>
                <thead className="bg-neutral-50">
                    <tr>
                        {table.columns.map((column) => (
                            <th key={column} scope="col" className="border-b border-neutral-200 px-3 py-3 font-display text-xs font-bold uppercase tracking-wide text-neutral-700">{column}</th>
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
            <p key={index} id={block.id} className="mt-4 break-words leading-relaxed text-neutral-700">
                <Rich parts={block.p} />
            </p>
        );
    }
    if (block.ul) {
        return (
            <ul key={index} className="mt-4 space-y-3">
                {block.ul.map((item) => (
                    <li key={item} className="flex gap-3 break-words leading-relaxed text-neutral-700">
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
                        <p className="text-xs font-bold uppercase tracking-widest text-[hsl(var(--brand))]">{card.tag}</p>
                        <h3 className="font-display mt-2 break-words text-lg font-bold uppercase">{card.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-700">{card.fact}</p>
                        <p className="mt-3 text-sm leading-relaxed text-neutral-600">{card.note}</p>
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
                {fig.caption ? <figcaption className="mt-2 break-words text-sm leading-relaxed text-neutral-600">{fig.caption}</figcaption> : null}
            </figure>
        );
    }
    if (block.sources) {
        return (
            <ul key={index} className="mt-4 space-y-2">
                {block.sources.map((source) => (
                    <li key={source.href} className="min-w-0 break-words text-sm leading-relaxed">
                        <a href={source.href} className="font-semibold underline decoration-neutral-300 underline-offset-2 hover:text-[hsl(var(--brand))]" rel="noopener noreferrer">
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
            author: reviewerPerson,
            reviewedBy: reviewerPerson,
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
            author: reviewerPerson,
            reviewedBy: reviewerPerson,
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
                <p className="text-sm font-semibold text-neutral-700">Technically Reviewed by Daniel Alejandro Cardenas Romero, Florida Certified General Contractor (CGC1542451)</p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600">Active Florida DBPR license CGC1542451. Daniel Alejandro Cardenas Romero qualifies Republic Renovations Inc, doing business as Brothers Remodelers.</p>
                {page.bylineNote ? <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600">{page.bylineNote}</p> : null}
                {page.hero ? <p className="mt-4 max-w-3xl break-words leading-relaxed text-neutral-700">{page.hero}</p> : null}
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
                            <div key={stat.label} className="min-w-0 border border-neutral-200 bg-[var(--cream)] p-4">
                                <p className="font-display break-words text-[1.7rem] font-bold leading-none text-[var(--navy)]">{stat.num}</p>
                                <p className="mt-2 text-xs font-semibold uppercase leading-snug tracking-wide text-neutral-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                ) : null}
                {page.sections.map((section) => (
                    <section key={section.h2} id={section.id} className="mt-12 scroll-mt-28">
                        <h2 className="font-display break-words text-3xl font-bold uppercase md:text-4xl">{section.h2}</h2>
                        <Blocks blocks={section.blocks} />
                    </section>
                ))}
            </Section>
            <section id="quote" className="bg-[var(--paper)]">
                <div className="wrap py-6 lg:py-7">
                    <QuoteForm
                        variant="tight"
                        defaultService={page.serviceName}
                        defaultCity={page.defaultCity}
                        serviceChoices={[page.serviceName]}
                        budgetOptions={budgetForPath(page.path)}
                        aside={(
                            <>
                                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--bronze)]">Free estimate</p>
                                <h2 className="font-display mt-1 break-words font-bold uppercase text-[#111]" style={{ fontSize: '1.7rem', lineHeight: 1.02 }}>{page.quoteHeading}</h2>
                                <p className="mt-2 break-words text-sm leading-snug text-neutral-700">{page.quoteText}</p>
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
            <Section>
                <h2 className="font-display break-words text-3xl font-bold uppercase md:text-4xl">Where we work</h2>
                <p className="mt-4 max-w-3xl leading-relaxed text-neutral-700">
                    Brothers Remodelers serves Hillsborough, Pinellas, Pasco, Manatee and Sarasota counties. The office is at {company.address}.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {areas.map((area) => (
                        <Link key={area.slug} to={`/areas-we-serve/${area.slug}/`} className="min-w-0 border border-neutral-200 p-4 hover:border-[hsl(var(--brand))]">
                            <h3 className="font-display break-words text-lg font-bold uppercase">{area.city.replace(' County', '')}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{area.neighborhoods.slice(0, 4).join(', ')}</p>
                        </Link>
                    ))}
                </div>
                <h2 className="font-display mt-12 break-words text-3xl font-bold uppercase md:text-4xl">Questions homeowners ask</h2>
                <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                    {page.faqs.map((faq) => (
                        <div key={faq.q} className="py-5">
                            <h3 className="font-display break-words text-lg font-bold uppercase">{faq.q}</h3>
                            <p className="mt-2 break-words text-sm leading-relaxed text-neutral-700">{faq.a}</p>
                        </div>
                    ))}
                </div>
                <h2 className="font-display mt-12 break-words text-3xl font-bold uppercase md:text-4xl">Related pages</h2>
                <LinkGrid links={page.related} />
            </Section>
            <CtaBand heading={page.cta} />
        </SiteLayout>
    );
};

export default TopicPage;
