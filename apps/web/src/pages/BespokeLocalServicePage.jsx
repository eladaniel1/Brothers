import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteLayout, { CtaBand, PageHero, Section } from '@/components/SiteLayout';
import BrandsSection from '@/components/BrandsSection';
import CountUp from '@/components/CountUp';
import GetEstimateCTA from '@/components/GetEstimateCTA';
import QuoteForm from '@/components/QuoteForm';
import { brandSchemaFor } from '@/data/brands';
import { company } from '@/data/site';
import { CONTRACTOR_ID, WEBSITE_ID, contractorNode, organizationNode, websiteNode } from '@/data/schema';

const SITE = 'https://brothersremodelers.com';

const ScrollTable = ({ id, caption, columns, children }) => (
    <div className="mt-6 hidden min-w-0 max-w-full md:block">
        <div className="max-w-full overflow-x-auto overscroll-x-contain">
            <table id={id} className="w-full max-w-full border-collapse text-left text-sm">
                <caption className="sr-only">{caption}</caption>
                <thead className="bg-neutral-50">
                    <tr>
                        {columns.map((column) => (
                            <th key={column} scope="col" className="t-label border-b border-neutral-200 px-3 py-3">{column}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>{children}</tbody>
            </table>
        </div>
    </div>
);

// Renders a pre-written trade×city dossier. It does not compose sentences.
const BespokeLocalServicePage = ({ page }) => {
    const url = `${SITE}${page.path}`;
    const graph = {
        '@context': 'https://schema.org',
        '@graph': [
            organizationNode,
            websiteNode,
            {
                ...contractorNode,
                '@type': ['GeneralContractor', 'HomeAndConstructionBusiness', 'LocalBusiness'],
                priceRange: '$$$',
                hasCredential: {
                    '@type': 'EducationalOccupationalCredential',
                    credentialCategory: 'license',
                    name: `Florida Certified General Contractor #${company.licenseNumber}`,
                    recognizedBy: {
                        '@type': 'GovernmentOrganization',
                        name: 'Florida Department of Business and Professional Regulation (DBPR)',
                        url: 'https://www.myfloridalicense.com/',
                    },
                },
            },
            {
                '@type': 'Service',
                '@id': `${url}#service`,
                name: page.title,
                serviceType: page.serviceType,
                url,
                description: page.capsule,
                provider: { '@id': CONTRACTOR_ID },
                areaServed: {
                    '@type': 'City',
                    name: page.schema.cityName,
                    sameAs: page.schema.wikiUrl,
                    geo: {
                        '@type': 'GeoCoordinates',
                        latitude: page.schema.lat,
                        longitude: page.schema.lng,
                    },
                    containedInPlace: {
                        '@type': 'AdministrativeArea',
                        name: page.schema.countyName,
                    },
                    address: {
                        '@type': 'PostalAddress',
                        addressLocality: page.schema.cityName,
                        addressRegion: 'FL',
                        postalCode: page.schema.zipCodes.join(', '),
                        addressCountry: 'US',
                    },
                },
                brand: brandSchemaFor('bathroom-remodeling'),
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: `2026 ${page.schema.cityName} Bathroom Remodeling Cost Tiers`,
                    itemListElement: page.tiers.map((tier) => ({
                        '@type': 'Offer',
                        itemOffered: {
                            '@type': 'Service',
                            name: `${tier.name} in ${page.schema.cityName}, FL`,
                        },
                        priceSpecification: {
                            '@type': 'PriceSpecification',
                            minPrice: tier.minPrice,
                            maxPrice: tier.maxPrice,
                            priceCurrency: 'USD',
                        },
                    })),
                },
            },
            {
                '@type': 'WebPage',
                '@id': `${url}#webpage`,
                url,
                name: page.metaTitle,
                datePublished: page.reviewedDate,
                dateModified: page.reviewedDate,
                lastReviewed: page.reviewedDate,
                isPartOf: { '@id': WEBSITE_ID },
                about: { '@id': `${url}#service` },
                breadcrumb: { '@id': `${url}#breadcrumb` },
                speakable: {
                    '@type': 'SpeakableSpecification',
                    cssSelector: ['#aeo-answer-capsule', '#cost-breakdown-table'],
                },
            },
            {
                '@type': 'BreadcrumbList',
                '@id': `${url}#breadcrumb`,
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
                    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services/` },
                    { '@type': 'ListItem', position: 3, name: 'Bathroom Remodeling', item: `${SITE}/services/bathroom-remodeling/` },
                    { '@type': 'ListItem', position: 4, name: `${page.schema.cityName}, FL`, item: url },
                ],
            },
            {
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                mainEntity: page.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.q,
                    acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
            },
        ],
    };

    return (
        <SiteLayout>
            <Helmet>
                <title>{page.metaTitle}</title>
                <meta name="description" content={page.metaDescription} />
                <link rel="canonical" href={url} />
                <script type="application/ld+json">{JSON.stringify(graph)}</script>
            </Helmet>
            <PageHero
                title={page.title}
                subtitle={page.heroSubtitle}
                image={page.image}
                crumbs={page.crumbs}
            />
            <section className="sec" style={{ paddingTop: 0, paddingBottom: 0 }}>
                <div className="wrap">
                    <dl className="city-stats" style={{ gridTemplateColumns: `repeat(${page.stats.length}, minmax(0, 1fr))` }}>
                        {page.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt className="num">{stat.display || <CountUp value={stat.value} suffix={stat.suffix} />}</dt>
                                <dd className="lbl">{stat.label}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>
            <Section width="page">
                <div className="split city-layout">
                    <div className="prose min-w-0">
                        <dl className="grid gap-3 border border-neutral-200 bg-neutral-50 p-4 sm:grid-cols-2">
                            {page.trust.map((item) => (
                                <div key={item}>
                                    <dt className="sr-only">Project fact</dt>
                                    <dd className="t-label break-words">{item}</dd>
                                </div>
                            ))}
                        </dl>

                        <h2 className="t-h2 break-words">{page.capsuleHeading}</h2>
                        <p id="aeo-answer-capsule" className="mt-5 text-lg leading-relaxed text-neutral-700">{page.capsule}</p>

                        <h2 className="t-h2 mt-12">{page.costHeading}</h2>
                        <p className="t-body mt-4">{page.costIntro}</p>
                        <div className="mt-6 grid min-w-0 gap-3 md:hidden">
                            {page.tiers.map((tier) => (
                                <article key={tier.name} className="min-w-0 max-w-full border border-neutral-200 p-4">
                                    <h3 className="t-h4 break-words">{tier.name}</h3>
                                    <p className="t-label mt-1">{tier.size}</p>
                                    <p className="t-h3 mt-3" style={{ color: 'var(--navy-900)' }}>{tier.costLabel}</p>
                                    <p className="text-sm text-neutral-500">{tier.perSqFt}</p>
                                    <p className="t-body mt-3">{tier.included}</p>
                                    <p className="t-body mt-3"><span className="font-semibold text-neutral-900">Timeline. </span>{tier.timeline}</p>
                                    <p className="t-body mt-2"><span className="font-semibold text-neutral-900">Inspections. </span>{tier.permits}</p>
                                </article>
                            ))}
                        </div>
                        <ScrollTable id="cost-breakdown-table" caption={page.costHeading} columns={page.costColumns}>
                            {page.tiers.map((tier) => (
                                <tr key={tier.name} className="border-b border-neutral-200 align-top">
                                    <th scope="row" className="break-words px-3 py-3 font-semibold text-neutral-900">{tier.name}<span className="mt-1 block font-normal text-neutral-500">{tier.size}</span></th>
                                    <td className="break-words px-3 py-3 leading-relaxed text-neutral-700">{tier.included}</td>
                                    <td className="break-words px-3 py-3 font-semibold text-neutral-900">{tier.costLabel}</td>
                                    <td className="break-words px-3 py-3 text-neutral-700">{tier.perSqFt}</td>
                                    <td className="break-words px-3 py-3 leading-relaxed text-neutral-700">{tier.timeline}</td>
                                    <td className="break-words px-3 py-3 leading-relaxed text-neutral-700">{tier.permits}</td>
                                </tr>
                            ))}
                        </ScrollTable>
                        <p className="t-body mt-3">{page.costFootnote}</p>

                        <h2 className="t-h2 mt-12 break-words">{page.galleryHeading}</h2>
                        <p className="t-body mt-4">{page.galleryIntro}</p>
                        <div className="city-shots">
                            {page.gallery.map((shot) => (
                                <article key={shot.title} className="city-shot">
                                    <img src={shot.image} alt="" style={{ objectPosition: shot.imagePosition }} />
                                    <div className="city-shot-body">
                                        <p className="k">{shot.neighborhood}</p>
                                        <h3>{shot.title}</h3>
                                        <p>{shot.scope}</p>
                                        <p className="tier">{shot.tier}</p>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="city-steps">
                            <h2>{page.processHeading}</h2>
                            <p className="lead">{page.processIntro}</p>
                            <ol>
                                {page.process.map((step, index) => (
                                    <li key={step.title}>
                                        <span className="n">{index + 1}</span>
                                        <h3>{step.title}</h3>
                                        <p>{step.text}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <h2 className="t-h2 mt-12 break-words">{page.neighborhoodHeading}</h2>
                        <p className="t-body mt-4">{page.neighborhoodIntro}</p>
                        <div className="mt-6 grid items-stretch gap-6 md:grid-cols-2">
                            {page.neighborhoods.map((card) => (
                                <article key={card.name} className="city-rule flex h-full min-w-0 flex-col">
                                    <p className="era">{card.eraTag}</p>
                                    <h3 className="t-h4 mt-2">{card.name}</h3>
                                    <p className="t-body mt-2">{card.housingFact}</p>
                                    <p className="t-body mt-auto pt-2">{card.remodelImpact}</p>
                                </article>
                            ))}
                        </div>

                        <h2 className="t-h2 mt-12">{page.permitHeading}</h2>
                        <p className="t-body mt-4">{page.permitIntro}</p>
                        <div className="mt-6 grid min-w-0 gap-3 md:hidden">
                            {page.permitRows.map(([label, detail]) => (
                                <article key={label} className="min-w-0 max-w-full border border-neutral-200 p-4">
                                    <h3 className="t-h4 break-words">{label}</h3>
                                    <p className="t-body mt-2">{detail}</p>
                                </article>
                            ))}
                        </div>
                        <ScrollTable caption={page.permitHeading} columns={page.permitColumns}>
                            {page.permitRows.map(([label, detail]) => (
                                <tr key={label} className="border-b border-neutral-200 align-top">
                                    <th scope="row" className="break-words px-3 py-3 font-semibold text-neutral-900">{label}</th>
                                    <td className="break-words px-3 py-3 leading-relaxed text-neutral-700">{detail}</td>
                                </tr>
                            ))}
                        </ScrollTable>
                        <div className="mt-8 space-y-8">
                            {page.permitLayers.map((layer) => (
                                <section key={layer.title}>
                                    <h3 className="t-h4">{layer.title}</h3>
                                    <p className="t-body mt-3">{layer.body}</p>
                                </section>
                            ))}
                        </div>

                        <h2 className="t-h2 mt-12">{page.specHeading}</h2>
                        <p className="t-body mt-4">{page.specIntro}</p>
                        <div className="mt-6 grid min-w-0 gap-3 md:hidden">
                            {page.specs.map(([item, detail]) => (
                                <article key={item} className="min-w-0 max-w-full border border-neutral-200 p-4">
                                    <h3 className="t-h4 break-words">{item}</h3>
                                    <p className="t-body mt-2">{detail}</p>
                                </article>
                            ))}
                        </div>
                        <ScrollTable caption={page.specHeading} columns={page.specColumns}>
                            {page.specs.map(([item, detail]) => (
                                <tr key={item} className="border-b border-neutral-200 align-top">
                                    <th scope="row" className="break-words px-3 py-3 font-semibold text-neutral-900">{item}</th>
                                    <td className="break-words px-3 py-3 leading-relaxed text-neutral-700">{detail}</td>
                                </tr>
                            ))}
                        </ScrollTable>
                        <BrandsSection slug="bathroom-remodeling" title="Bathroom" />

                        <h2 className="t-h2 mt-12 break-words">{page.reviewsHeading}</h2>
                        <p className="t-body mt-4">{page.reviewsIntro}</p>
                        <div className="mt-6 grid min-w-0 items-stretch gap-4 sm:grid-cols-2">
                            {page.reviews.map((review) => (
                                <blockquote key={review.neighborhood} className="city-rule flex h-full min-w-0 flex-col">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="t-label">{review.neighborhood}</p>
                                    </div>
                                    <p className="t-label mt-2">{review.project}</p>
                                    <p className="t-body mt-auto pt-3">{review.note}</p>
                                </blockquote>
                            ))}
                        </div>
                        <p className="mt-4 text-sm text-neutral-600">
                            <Link to="/reviews/" className="link">Read the published reviews</Link>
                        </p>

                        <div className="mt-12 grid min-w-0 gap-8 border border-neutral-200 bg-neutral-50 p-4 sm:p-6">
                            <div className="min-w-0">
                                <h2 className="t-h3 break-words">{page.quoteHeading}</h2>
                                <p className="t-body mt-3">{page.quoteIntro}</p>
                            </div>
                            <QuoteForm compact defaultService="Bathroom Remodeling" defaultCity="Hillsborough County" />
                        </div>

                        <h2 className="t-h2 mt-12 break-words">{page.faqHeading}</h2>
                        <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                            {page.faqs.map((faq) => (
                                <div key={faq.q} className="py-5">
                                    <h3 className="t-h4">{faq.q}</h3>
                                    <p className="t-body mt-2">{faq.a}</p>
                                </div>
                            ))}
                        </div>

                        <h2 className="t-h3 mt-12">{page.crossHeading}</h2>
                        <p className="t-body mt-3">{page.crossIntro}</p>
                        <ul className="link-list mt-4">
                            {page.crossLinks.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} className="link-row">
                                        {link.label}
                                        <ArrowRight className="link-row-arrow" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <aside className="city-aside">
                        <GetEstimateCTA heading="Get an Estimate" text={page.ctaText} />
                        <div>
                            <p className="t-label">{page.nearbyHeading}</p>
                            <ul className="mt-3 space-y-2">
                                {page.nearby.map((link) => (
                                    <li key={link.to}>
                                        <Link to={link.to} className="link-row">
                                            {link.label}
                                            <ArrowRight className="link-row-arrow" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>
            </Section>
            <CtaBand heading={page.ctaHeading} />
        </SiteLayout>
    );
};

export default BespokeLocalServicePage;
