import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import SiteLayout, { CtaBand, LICENSE_URL } from '@/components/SiteLayout';
import { FaqColumns } from '@/components/HubBlocks';
import GulfCoastMap from '@/components/maps/GulfCoastMap';
import { company } from '@/data/site';
import { serviceGroups } from '@/data/navigation';
import ProjectPlanner from '@/components/ProjectPlanner';
import LcpImage from '@/components/LcpImage';
import { imageSources } from '@/lib/images';
import { homeGraph } from '@/data/schema';

const chapters = [
    {
        title: 'Kitchens',
        text: 'New layouts, cabinets, counters, plumbing and electrical, managed start to finish.',
        to: '/services/kitchen-remodeling/',
        cta: 'Kitchen remodeling',
        image: '/images/project-kitchen-island.webp',
        alt: 'White kitchen with a long island and three black pendant lights',
        links: [['Cabinet refacing', '/services/cabinet-refacing/'], ['Cabinet installation', '/services/kitchen-remodeling/cabinet-installation/'], ['Countertop installation', '/services/kitchen-remodeling/countertop-installation/'], ['Outdoor kitchens', '/services/outdoor-kitchens/']],
    },
    {
        title: 'Bathrooms',
        text: 'Showers, tubs, tile and vanities, built on a waterproofed base.',
        to: '/services/bathroom-remodeling/',
        cta: 'Bathroom remodeling',
        image: '/images/bathroom.webp',
        alt: 'Bathroom with a glass shower, navy vanity and wood-framed mirror',
        links: [['Tub to shower conversion', '/services/bathroom-remodeling/tub-to-shower-conversion/'], ['Walk-in showers', '/services/bathroom-remodeling/walk-in-showers/'], ['Walk-in tubs', '/services/bathroom-remodeling/walk-in-tubs/']],
    },
    {
        title: 'Additions and whole homes',
        text: 'More room on the lot you already own, framed to engineered drawings and Florida wind code.',
        to: '/services/home-additions/',
        cta: 'Home additions',
        image: '/images/service-additions.webp',
        alt: 'Timber-clad rear addition on a house',
        links: [['Whole-home remodeling', '/services/whole-home-remodeling/'], ['Accessory dwelling units', '/services/accessory-dwelling-units/'], ['Garage conversions', '/services/garage-conversions/'], ['Sunrooms and lanais', '/services/sunrooms-lanais/']],
    },
];

const counties = [
    ['Hillsborough', '/areas-we-serve/hillsborough/', 'Tampa, Brandon, Riverview, Westchase, Lutz, Temple Terrace, Plant City, Apollo Beach'],
    ['Pinellas', '/areas-we-serve/pinellas/', 'St. Petersburg, Clearwater, Largo, Palm Harbor, Dunedin, Tarpon Springs, Seminole'],
    ['Pasco', '/areas-we-serve/pasco/', "Wesley Chapel, Land O' Lakes, Trinity, New Port Richey, Zephyrhills"],
    ['Manatee', '/areas-we-serve/manatee/', 'Bradenton, Lakewood Ranch, Palmetto, Parrish, Ellenton, Anna Maria'],
    ['Sarasota', '/areas-we-serve/sarasota/', 'Sarasota, Venice, North Port, Osprey, Nokomis, Englewood, Siesta Key'],
];

const steps = [
    ['Site visit', 'We see the space, take measurements and go over what you want done.'],
    ['Written proposal', 'A line-item scope and price you can read and compare.'],
    ['Permits & ordering', 'We file the permits and order materials before work starts.'],
    ['Build', 'Licensed trades do the work. Inspections are booked as each stage is ready.'],
    ['Final walkthrough', 'Final inspection, punch list and a walkthrough with you.'],
];

const guides = [
    ['Kitchen remodel cost', '/guides/kitchen-remodel-cost/', 'Cost benchmarks, and what changes the price in Tampa Bay.'],
    ['Bathroom remodel cost', '/guides/bathroom-remodel-cost/', 'Cost benchmarks, and what changes the price in Tampa.'],
    ['Window replacement cost', '/guides/window-replacement-cost-florida/', 'Standard glass, impact glass and what the code asks for.'],
    ['AC replacement cost', '/guides/ac-replacement-cost-florida/', 'Efficiency ratings, sizing, ducts and utility rebates.'],
    ['Permits by city and county', '/guides/remodeling-permits-tampa-bay-sarasota/', 'Which office reviews your job, and what it needs to see.'],
    ['The FEMA 50% rule', '/guides/fema-50-percent-rule/', 'When a remodel in a flood zone means raising the house.'],
];

const faqs = [
    ['Are you a licensed contractor?', 'Yes. Licensed Florida Certified General Contractor, CGC1542451. Verify it on the Florida DBPR license search at myfloridalicense.com.'],
    ['Which areas do you serve?', 'Hillsborough, Pinellas, Pasco, Manatee and Sarasota counties. Our office is at 13542 N Florida Ave, Tampa, FL 33613.'],
    ['Do you pull the permits?', 'Yes. We prepare and file the permit applications with your city or county and schedule the inspections the job needs.'],
    ['Will I get a written contract?', 'Yes. Every job has a written contract with the scope of work, the price and the payment schedule. If something changes, it goes on a signed change order before the work is done.'],
    ['Can I finance my project?', 'Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval.'],
    ['How do I get an estimate?', 'Call (855) 445-2551 or send the estimate form. We set up a visit to see the space, then send you a written proposal.'],
];

const HomePage = () => (
    <SiteLayout>
        <Helmet>
            <title>Tampa Bay Remodeling | Brothers Remodelers</title>
            <meta name="description" content="Remodeling in Tampa Bay and Sarasota by Brothers Remodelers. License CGC1542451. Kitchens, baths, and additions. Two-year workmanship warranty." />
            <link rel="canonical" href="https://brothersremodelers.com/" />
            <link rel="preload" as="image" href="/images/hero-great-room-768.webp" fetchpriority="high" />
            <meta property="og:title" content="Tampa Bay Remodeling | Brothers Remodelers" />
            <meta property="og:description" content="Remodeling in Tampa Bay and Sarasota by Brothers Remodelers. License CGC1542451. Kitchens, baths, and additions. Two-year workmanship warranty." />
            <meta property="og:url" content="https://brothersremodelers.com/" />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Brothers Remodelers" />
            <meta property="og:image" content="https://brothersremodelers.com/images/hero-great-room.webp" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Tampa Bay Remodeling | Brothers Remodelers" />
            <meta name="twitter:description" content="Remodeling in Tampa Bay and Sarasota by Brothers Remodelers. License CGC1542451. Kitchens, baths, and additions. Two-year workmanship warranty." />
            <meta name="twitter:image" content="https://brothersremodelers.com/images/hero-great-room.webp" />
            <script type="application/ld+json">{JSON.stringify(homeGraph())}</script>
        </Helmet>

        <section className="h-hero">
            <div className="h-hero-photo">
                <LcpImage src="/images/hero-great-room.webp" alt="Bright double-height great room with a white kitchen behind" sizes="100vw" fetchPriority="high" decoding="sync" width="1600" height="1066" />
            </div>
            <div className="wrap">
                <div className="h-hero-copy">
                    <h1>Home remodeling for Tampa Bay and Sarasota</h1>
                    <p className="lead">Kitchens, baths, additions and whole-home remodels, run by one state-certified general contractor from the first permit to the final inspection.</p>
                    <div className="btns">
                        <Link className="btn btn-primary" to="/contact/">Get a Free Estimate</Link>
                        <a className="btn btn-ghost" href={company.phoneHref}>Call {company.phone}</a>
                    </div>
                </div>
            </div>
        </section>

        <ProjectPlanner heading="See what your project costs here" />

        <section className="h-chapters">
            <h2 className="sr-only">What we remodel</h2>
            {chapters.map((item) => (
                <article className="h-chapter" key={item.to}>
                    <div className="h-chapter-photo"><img {...imageSources(item.image, '(max-width: 1020px) 100vw, 62vw')} alt={item.alt} loading="lazy" /></div>
                    <div className="h-chapter-copy">
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                        <ul>{item.links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
                        <Link className="text-link" to={item.to}>{item.cta}</Link>
                    </div>
                </article>
            ))}
        </section>

        <section className="h-license"><div className="wrap">
            <h2>Look us up before you call us.</h2>
            <p className="h-license-num"><a href={LICENSE_URL}>{company.licenseNumber}</a></p>
            <div className="h-license-foot">
                <p className="lead">That is our Florida Certified General Contractor license. Type it into the <a className="link" href={LICENSE_URL}>state license search</a> and read the record yourself.</p>
                <dl>
                    <div><dt>Two-year warranty</dt><dd>On our workmanship, on top of the manufacturer’s coverage.</dd></div>
                    <div><dt>Itemized price</dt><dd>A line-item scope you can compare against any other bid.</dd></div>
                    <div><dt>Signed changes</dt><dd>Any change is written and priced before the work is done.</dd></div>
                </dl>
            </div>
        </div></section>

        <section className="h-all"><div className="wrap">
            <h2>Everything we build</h2>
            <div className="directory">
                {serviceGroups.map((group) => (
                    <div key={group.title}>
                        <h3>{group.title}</h3>
                        <ul>{group.links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
                    </div>
                ))}
            </div>
        </div></section>

        <section className="sec"><div className="wrap h-process">
            <div className="h-process-side">
                <h2>How a project runs</h2>
                <p className="lead">You know what is being built, what it costs and what happens next before any demolition starts.</p>
                <img {...imageSources('/images/plans-table.webp', '(max-width: 1020px) 100vw, 40vw')} alt="Contractor marking up a set of building plans" loading="lazy" />
            </div>
            <ol>
                {steps.map(([title, text], index) => (
                    <li key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
                ))}
            </ol>
        </div></section>

        <section className="h-cost"><div className="wrap">
            <div className="shead">
                <h2>Read the numbers before you call</h2>
                <p className="lead">What each job costs on this coast, what moves the price, and which rules apply to your house.</p>
            </div>
            <ul className="h-guides">
                {guides.map(([title, to, text]) => (
                    <li key={to}><h3><Link to={to}>{title}</Link></h3><p>{text}</p></li>
                ))}
            </ul>
        </div></section>

        <section className="h-areas">
            <GulfCoastMap inset={false} />
            <div className="h-areas-copy">
                <h2>Five counties on the Gulf Coast</h2>
                <p className="lead">From Wesley Chapel down to Venice, run out of our office in north Tampa.</p>
                <div className="county-list">
                    {counties.map(([name, to, cities]) => (
                        <div className="county" key={name}><h3><Link to={to}>{name}</Link></h3><p>{cities}</p></div>
                    ))}
                </div>
                <Link className="text-link" to="/areas-we-serve/">All service areas</Link>
            </div>
        </section>

        <section className="sec"><div className="wrap fin">
            <div>
                <h2>Pay for it over time</h2>
                <p className="lead">Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval.</p>
                <Link className="btn btn-navy" to="/financing/">See Financing Options</Link>
            </div>
            <ul className="lender-logos" aria-label="Financing partners">
                <li><img src="/images/lenders/service-finance.png" alt="Service Finance" loading="lazy" /></li>
                <li><img src="/images/lenders/ygrene.svg" alt="Ygrene" loading="lazy" /></li>
                <li><img src="/images/lenders/renew-financial.png" alt="Renew Financial" loading="lazy" /></li>
                <li><img src="/images/lenders/greensky.png" alt="GreenSky" loading="lazy" /></li>
            </ul>
        </div></section>

        <section className="sec bg-tint"><div className="wrap">
            <div className="head-row">
                <h2>Questions people ask before they sign</h2>
                <Link className="text-link" to="/faq/">More questions and answers</Link>
            </div>
            <FaqColumns items={faqs} />
        </div></section>
        <CtaBand />
    </SiteLayout>
);

export default HomePage;
