import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout, { CtaBand, PageHero, Section } from '@/components/SiteLayout';
import EstimateBand from '@/components/EstimateBand';
import { FaqColumns } from '@/components/HubBlocks';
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
    <ul className="link-fill">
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

// Neighbouring paragraphs become one two-column passage, so text fills the page.
const groupBlocks = (blocks) => blocks.reduce((out, block) => {
    const last = out[out.length - 1];
    if (block.p && last?.ps) last.ps.push(block);
    else out.push(block.p ? { ps: [block] } : block);
    return out;
}, []);

const textLength = (parts) => [parts].flat().reduce((sum, part) => sum + (part.t ?? part).length, 0);

const Blocks = ({ blocks }) => blocks.map((block, index) => {
    if (block.ps) {
        const long = block.ps.reduce((sum, item) => sum + textLength(item.p), 0) > 420;
        return (
            <div key={index} className={`t-body topic-text ${long ? 'cols' : ''}`}>
                {block.ps.map((item, i) => <p key={i} id={item.id} className="break-words"><Rich parts={item.p} /></p>)}
            </div>
        );
    }
    if (block.ul) {
        return (
            <ul key={index} className="topic-list">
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
            <div key={index} className="topic-cards">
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
            <ul key={index} className="topic-list sources">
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
            dateModified: page.updated ?? page.date,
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
            dateModified: page.updated ?? page.date,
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
            dateModified: page.updated ?? page.date,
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
                <div className={page.photo ? 'topic-intro' : undefined}>
                    <div>
                        {page.hero ? <p className="topic-hero break-words">{page.hero}</p> : null}
                        {page.bylineNote ? <p className="t-body mt-5">{page.bylineNote}</p> : null}
                        <p className="t-h4 mt-8">Licensed Florida Certified General Contractor, CGC1542451</p>
                        <p className="t-body mt-1">Active Florida DBPR license CGC1542451 for Republic Renovations Inc, doing business as Brothers Remodelers.</p>
                    </div>
                    {page.photo ? <img src={page.photo} alt={page.photoAlt} width="960" height="720" loading="lazy" /> : null}
                </div>
                {page.stats?.length ? (
                    <dl className="topic-stats">
                        {page.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt>{stat.label}</dt>
                                <dd>{stat.num}</dd>
                            </div>
                        ))}
                    </dl>
                ) : null}
                {page.sections.map((section) => (
                    <section key={section.h2} id={section.id} className="topic-sec scroll-mt-28">
                        <h2 className="t-h2 break-words">{section.h2}</h2>
                        <Blocks blocks={groupBlocks(section.blocks)} />
                    </section>
                ))}
            </Section>
            <EstimateBand
                heading={page.quoteHeading}
                text={page.quoteText}
                defaultService={page.serviceName}
                defaultCity={page.defaultCity}
                serviceChoices={[page.serviceName]}
                budgetOptions={budgetForPath(page.path)}
            />
            <Section>
                <h2 className="t-h2 break-words">Where we work</h2>
                <p className="lead mt-4">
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
                <h2 className="t-h2 mt-20 break-words">Questions homeowners ask</h2>
                <FaqColumns items={page.faqs.map((faq) => [faq.q, faq.a])} />
                <h2 className="t-h2 mt-20 break-words">Related pages</h2>
                <LinkGrid links={page.related} />
            </Section>
            <CtaBand heading={page.cta} />
        </SiteLayout>
    );
};

export default TopicPage;
