import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { FaqColumns } from '@/components/HubBlocks';
import SiteLayout, { PageHero } from '@/components/SiteLayout';
import Seo from '@/components/Seo';
import { company } from '@/data/site';
import { BUSINESS_IMAGE, ORGANIZATION_ID } from '@/data/schema';

const DATE_PUBLISHED = '2026-10-28';
const DATE_MODIFIED = '2027-01-01';

const ORG_URL = 'https://brothersremodelers.com/';
const GUIDE_URL = 'https://brothersremodelers.com/guides/remodeling-permits-tampa-bay-sarasota/';

const toc = [
    { id: 'which-remodels-need-a-permit', label: 'Which remodels need a permit' },
    { id: 'small-jobs-under-7500', label: 'Small jobs under $7,500' },
    { id: 'how-to-tell-if-your-home-is-inside-city-limits', label: 'How to tell if your home is inside city limits' },
    { id: 'city-or-county-by-area', label: 'City or county, by area' },
    { id: 'the-notice-of-commencement', label: 'The Notice of Commencement' },
    { id: 'what-affects-how-long-a-permit-takes', label: 'What affects how long a permit takes' },
    { id: 'hoa-and-condo-approvals-are-separate', label: 'HOA and condo approvals are separate' },
    { id: 'how-brothers-remodelers-handles-permits', label: 'How Brothers Remodelers handles permits' },
    { id: 'faq', label: 'FAQ' },
];

const intro = "If your home is inside city limits, your remodeling permit comes from that city's building department. If it's in an unincorporated area, the county issues it. Your mailing address won't tell you which: many homes with a Tampa, Sarasota or Bradenton mailing address are actually in unincorporated county. Your county property appraiser's record is the surest check.";

const needPermit = [
    'Structural changes, such as removing or opening a wall, or adding a beam',
    'Electrical work, such as new circuits or a panel change',
    'Plumbing work, such as moving a sink, toilet or shower',
    'HVAC or other mechanical work',
    'Windows, exterior doors and roofing',
    'Additions and any new square footage',
];

const tellCity = [
    "Go to your county property appraiser's website and search for your address.",
    'Open the parcel record and look for the jurisdiction, municipality or taxing district.',
    "If it names a city, that city issues your permit. If it says unincorporated, the county does.",
    "If you're still not sure, call the city's building department with your address.",
];

const countyRows = [
    ['Hillsborough', 'Tampa, Temple Terrace, Plant City', 'Brandon, Riverview, Lutz, Odessa, Westchase, Carrollwood, Town \'n\' Country, Citrus Park, Seffner, Valrico, FishHawk, Apollo Beach, Ruskin, Sun City Center, Gibsonton, Wimauma'],
    ['Pinellas', 'St. Petersburg, Clearwater, Largo, Pinellas Park, Dunedin, Tarpon Springs, Safety Harbor, Seminole, Oldsmar, Gulfport and the beach cities', 'Palm Harbor, East Lake, Tierra Verde, Lealman'],
    ['Pasco', 'New Port Richey, Port Richey, Zephyrhills, Dade City', 'Wesley Chapel, Land O\' Lakes, Trinity, Holiday, Hudson'],
    ['Sarasota', 'Sarasota, Venice, North Port, Longboat Key', 'Siesta Key, Osprey, Nokomis, Fruitville, Bee Ridge, Laurel, the Sarasota County part of Englewood'],
    ['Manatee', 'Bradenton, Palmetto, Holmes Beach, Anna Maria, Bradenton Beach', 'Lakewood Ranch, Parrish, Ellenton, Myakka City, Cortez'],
];

const affectsTime = [
    'How complex the plans are, and whether engineering is needed',
    'Flood zone review, if your home is in a Special Flood Hazard Area',
    "Product approvals for windows and exterior doors under Florida's wind requirements",
    'How busy the building department is',
    'Corrections the reviewer asks for',
];

const faqs = [
    {
        q: 'Do I need a permit to remodel a kitchen or bathroom?',
        a: 'Usually, yes. A permit is generally required when the remodel moves plumbing, adds electrical circuits, changes walls or involves mechanical work. Replacing cabinets or countertops in place may not need one. Rules vary by city and county, so confirm with your building department.',
    },
    {
        q: 'My address says Tampa. Does the City of Tampa issue my permit?',
        a: "Not necessarily. Many homes with a Tampa mailing address are in unincorporated Hillsborough County, including much of Brandon, Riverview, Carrollwood and Town 'n' Country. Check your parcel on the Hillsborough County Property Appraiser's website to see which jurisdiction you're in.",
    },
    {
        q: 'Who pulls the permit, me or the contractor?',
        a: 'When you hire a licensed contractor, the contractor normally applies for the permit under their license and is responsible for the inspections. As the property owner, you sign documents such as the Notice of Commencement.',
    },
    {
        q: 'What happens if work is done without a permit?',
        a: 'Unpermitted work can cause problems when you sell or insure the home, and you may be required to open up finished work for inspection or remove it. Permitting at the start costs less than fixing it later.',
    },
    {
        q: 'How long does a remodeling permit take?',
        a: 'It depends on the department, the scope of work, and whether engineering or flood review is involved. Simple permits move faster than additions or structural work. Your contractor should give you an expected timeline once the plans are ready.',
    },
];

const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Remodeling Permits in Tampa Bay & Sarasota: City or County?',
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    image: BUSINESS_IMAGE,
    author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Brothers Remodelers', url: ORG_URL },
    publisher: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Brothers Remodelers', url: ORG_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': GUIDE_URL },
};

const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: ORG_URL },
        { '@type': 'ListItem', position: 2, name: 'Remodeling Permits', item: GUIDE_URL },
    ],
};

const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
};

const Bullet = ({ children }) => (
    <li className="flex gap-3 leading-relaxed text-neutral-600">
        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[hsl(var(--brand))]" />
        <span>{children}</span>
    </li>
);

const Numbered = ({ items }) => (
    <ol className="mt-4 space-y-3">
        {items.map((it, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-neutral-600">
                <span className="t-label">{i + 1}.</span>
                <span>{it}</span>
            </li>
        ))}
    </ol>
);

const RemodelingPermitsGuidePage = () => (
    <SiteLayout>
        <Helmet>
            <title>Remodeling Permits in Tampa Bay & Sarasota | Brothers Remodelers</title>
            <meta name="description" content="Who issues your remodeling permit depends on whether your home is inside city limits. How to check, county by county, across Tampa Bay and Sarasota." />
            <link rel="canonical" href={GUIDE_URL} />
            <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
            <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        </Helmet>
        <Seo
            title="Remodeling Permits in Tampa Bay & Sarasota | Brothers Remodelers"
            description="Who issues your remodeling permit depends on whether your home is inside city limits. How to check, county by county, across Tampa Bay and Sarasota."
            url={GUIDE_URL}
            siteName={company.name}
        />

        <PageHero title="Remodeling Permits in Tampa Bay and Sarasota: City or County?" crumbs={[{ label: 'Remodeling Permits' }]} />

        <article className="sec guide">
            <div className="wrap">
                <div className="guide-top">
                    <div>
                        <p className="lead">{intro}</p>
                        <p className="t-label mt-4">Last reviewed January 2027</p>
                    </div>
                    <nav className="guide-toc" aria-label="Table of contents">
                        <p className="t-label">On this page</p>
                        <ol className="mt-3 space-y-2">
                            {toc.map((item, i) => (
                                <li key={item.id} className="flex gap-3 text-sm">
                                    <span className="font-semibold text-[hsl(var(--brand))]">{i + 1}</span>
                                    <a href={`#${item.id}`} className="link">
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </div>

                <section id="which-remodels-need-a-permit" className="scroll-mt-28">
                    <h2 className="t-h2">Which remodels need a permit</h2>
                    <div className="cols">
                        <p className="t-body mt-4">A permit is generally needed when the work involves:</p>
                        <ul className="mt-4 space-y-3">
                            {needPermit.map((item) => <Bullet key={item}>{item}</Bullet>)}
                        </ul>
                        <p className="t-body mt-4">Work that often doesn&apos;t need a permit includes painting, most flooring, and replacing cabinets or countertops without moving plumbing or electrical. Rules vary by city and county, so check before you start. For one room in detail, see{' '}
                            <Link to="/guides/bathroom-remodel-permit-florida/" className="link">which bathroom jobs need a permit</Link>.</p>
                    </div>
                </section>

                <section id="small-jobs-under-7500" className="scroll-mt-28">
                    <h2 className="t-h2">Small jobs under $7,500</h2>
                    <div className="cols">
                        <p className="t-body mt-4">
                            Since July 1, 2026, Florida law lets a single-family homeowner ask for a permit exemption on work valued under $7,500. It does not cover electrical, plumbing, structural, mechanical or gas work, or any property in a flood hazard area. You send a written request with the contract before the work starts.
                        </p>
                        <p className="t-body mt-4">
                            Departments read it differently. Hillsborough County says window replacement may qualify, and Sarasota County says it does not. Our guide to the{' '}
                            <Link to="/guides/florida-7500-permit-exemption/" className="link">$7,500 permit exemption</Link>
                            {' '}compares them.
                        </p>
                    </div>
                </section>

                <section id="how-to-tell-if-your-home-is-inside-city-limits" className="scroll-mt-28">
                    <h2 className="t-h2">How to tell if your home is inside city limits</h2>
                    <div className="cols">
                        <Numbered items={tellCity} />
                    </div>
                </section>

                <section id="city-or-county-by-area" className="scroll-mt-28">
                    <h2 className="t-h2">City or county, by area</h2>
                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-neutral-300 bg-neutral-50">
                                    <th scope="col" className="t-label px-3 py-3">County</th>
                                    <th scope="col" className="t-label px-3 py-3">Incorporated cities (start with the city)</th>
                                    <th scope="col" className="t-label px-3 py-3">Common unincorporated communities (county permits)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200">
                                {countyRows.map(([county, cities, uninc]) => (
                                    <tr key={county} className="align-top">
                                        <th scope="row" className="px-3 py-3 font-semibold text-[hsl(var(--ink))]">{county}</th>
                                        <td className="px-3 py-3 leading-relaxed text-neutral-600">{cities}</td>
                                        <td className="px-3 py-3 leading-relaxed text-neutral-600">{uninc}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="t-body mt-4">Some smaller cities contract their building services to the county, so start with the city and it will point you to the right office. A few communities cross county lines: Lakewood Ranch spans Manatee and Sarasota counties, Longboat Key spans both and issues its own permits, and Englewood extends into Charlotte County.</p>
                </section>

                <section id="the-notice-of-commencement" className="scroll-mt-28">
                    <h2 className="t-h2">The Notice of Commencement</h2>
                    <div className="cols">
                        <p className="t-body mt-4">For many permitted jobs, Florida law requires a Notice of Commencement to be recorded with the county clerk and posted at the job site before work begins. It protects you by putting the job on public record. Your contractor should prepare it and tell you when to sign it, because the property owner signs it.</p>
                    </div>
                </section>

                <section id="what-affects-how-long-a-permit-takes" className="scroll-mt-28">
                    <h2 className="t-h2">What affects how long a permit takes</h2>
                    <div className="cols">
                        <ul className="mt-4 space-y-3">
                            {affectsTime.map((item) => <Bullet key={item}>{item}</Bullet>)}
                        </ul>
                        <p className="t-body mt-4">Every department sets its own review and inspection schedule. That affects your start date more than most homeowners expect.</p>
                    </div>
                </section>

                <section id="hoa-and-condo-approvals-are-separate" className="scroll-mt-28">
                    <h2 className="t-h2">HOA and condo approvals are separate</h2>
                    <div className="cols">
                        <p className="t-body mt-4">Many Tampa Bay and Sarasota neighborhoods and condo associations require their own approval before exterior work, additions or structural changes. That approval doesn&apos;t replace a building permit, and a permit doesn&apos;t replace it. Plan for both.</p>
                    </div>
                </section>

                <section id="how-brothers-remodelers-handles-permits" className="scroll-mt-28">
                    <h2 className="t-h2">How Brothers Remodelers handles permits</h2>
                    <div className="cols">
                        <p className="t-body mt-4">
                            We confirm which building department covers your address, prepare the{' '}
                            <Link to="/process/" className="link">drawings and filings</Link>
                            , and handle the permit application under our Florida{' '}
                            <Link to="/services/general-contracting/" className="link">general contractor</Link>
                            {' '}license, CGC1542451. We also schedule inspections and walk you through the Notice of Commencement. You&apos;ll know which department is involved before your estimate is final.
                        </p>
                        <p className="t-body mt-4">
                            If your home is in a flood zone, read our guide to the{' '}
                            <Link to="/guides/fema-50-percent-rule/" className="link">FEMA 50% rule</Link>
                            .
                        </p>
                    </div>
                </section>

                <section id="faq" className="scroll-mt-28">
                    <h2 className="t-h2">FAQ</h2>
                    <FaqColumns items={faqs.map((f) => [f.q, f.a])} />
                </section>

                <div className="guide-cta bg-navy">
                    <div>
                        <h2 className="t-h2">Not sure which department covers your home?</h2>
                        <p className="t-body mt-3">Send us your address and project scope. We&apos;ll confirm who issues your permit and what it will involve.</p>
                    </div>
                    <Link to="/quote/" className="btn btn-primary">
                        Request a Free Quote
                    </Link>
                </div>
            </div>
        </article>
    </SiteLayout>
);

export default RemodelingPermitsGuidePage;
