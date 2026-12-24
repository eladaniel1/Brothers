import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import SiteLayout, { CtaBand, LICENSE_URL } from '@/components/SiteLayout';
import GulfCoastMap from '@/components/maps/GulfCoastMap';
import { company } from '@/data/site';
import { serviceGroups } from '@/data/navigation';
import LcpImage from '@/components/LcpImage';
import { imageSources } from '@/lib/images';
import { homeGraph } from '@/data/schema';

const featured = [
    { size: 'wide', title: 'Kitchens', text: 'New layouts, cabinets, counters, plumbing and electrical, managed start to finish.', href: '/services/kitchen-remodeling/', image: '/images/project-kitchen-island.webp', alt: 'White kitchen with a long island and three black pendant lights' },
    { size: 'narrow', title: 'Bathrooms', text: 'Showers, tubs, tile and vanities, built on a waterproofed base.', href: '/services/bathroom-remodeling/', image: '/images/walk-in-shower.webp', alt: 'Marble-tiled walk-in shower with a glass door' },
    { size: 'third', title: 'Home additions', text: 'Room additions and extensions, framed to engineered drawings and Florida wind code.', href: '/services/home-additions/', image: '/images/service-additions.webp', alt: 'Timber-clad rear addition on a house' },
    { size: 'third', title: 'Whole-home remodels', text: 'Several rooms or the whole house, planned and sequenced as one project.', href: '/services/whole-home-remodeling/', image: '/images/odessa-house.webp', alt: 'Single-story Florida house with a stone entry and palms' },
    { size: 'third', title: 'Pool decks and concrete', text: 'Slabs, driveways, walkways, patios and pool decks.', href: '/services/concrete-foundations/', image: '/images/pool-deck.webp', alt: 'Pool with a wide deck and lounge chairs' },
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

        <section className="hero">
            <div className="hero-copy">
                <h1>Home remodeling for Tampa Bay and Sarasota</h1>
                <p className="lead">Kitchens, baths, additions and whole-home remodels, run by one state-certified general contractor from the first permit to the final inspection.</p>
                <div className="btns">
                    <Link className="btn btn-primary" to="/contact/">Get a Free Estimate</Link>
                    <a className="btn btn-ghost" href={company.phoneHref}>Call {company.phone}</a>
                </div>
            </div>
            <div className="hero-photo">
                <LcpImage src="/images/hero-great-room.webp" alt="Bright double-height great room with a white kitchen behind" sizes="60vw" fetchPriority="high" decoding="sync" width="1600" height="1066" />
            </div>
        </section>

        <section className="trust" aria-label="Credentials">
            <dl className="wrap">
                <div><dt>License {company.licenseNumber}</dt><dd>Florida Certified General Contractor. <a className="link" href={LICENSE_URL}>Check it with the state</a>.</dd></div>
                <div><dt>Two-year warranty</dt><dd>On our workmanship, on top of the manufacturer’s coverage.</dd></div>
                <div><dt>Permits handled</dt><dd>We file with your city or county and book the inspections.</dd></div>
                <div><dt>Written contracts</dt><dd>Scope, price and payment schedule on paper before we start.</dd></div>
            </dl>
        </section>

        <section className="sec"><div className="wrap">
            <div className="shead">
                <h2>What we remodel</h2>
                <p className="lead">One contractor for the whole job: layout, permits, the trades and the finish work.</p>
            </div>
            <div className="work">
                {featured.map((item) => (
                    <Link className={`work-item ${item.size}`} key={item.href} to={item.href}>
                        <img {...imageSources(item.image, '(max-width: 760px) 100vw, 50vw')} alt={item.alt} loading="lazy" />
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </Link>
                ))}
            </div>
            <div className="directory">
                {serviceGroups.map((group) => (
                    <div key={group.title}>
                        <h3>{group.title}</h3>
                        <ul>{group.links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
                    </div>
                ))}
            </div>
        </div></section>

        <section className="feature">
            <div className="feature-photo"><img {...imageSources('/images/plans-table.webp', '(max-width: 760px) 100vw, 50vw')} alt="Contractor marking up a set of building plans" loading="lazy" /></div>
            <div className="feature-copy">
                <h2>What you can check before you hire us</h2>
                <dl>
                    <div><dt>The license is public</dt><dd>Florida Certified General Contractor {company.licenseNumber}. Look it up on the <a className="link" href={LICENSE_URL}>DBPR license search</a> before we ever visit.</dd></div>
                    <div><dt>The price is itemized</dt><dd>You get a line-item scope you can read and compare against any other bid.</dd></div>
                    <div><dt>Changes are signed first</dt><dd>If something changes, it goes on a written change order, with a price, before the work is done.</dd></div>
                </dl>
                <Link className="text-link" to="/about/">About the company</Link>
            </div>
        </section>

        <section className="sec"><div className="wrap">
            <div className="shead">
                <h2>How a project runs</h2>
                <p className="lead">You know what is being built, what it costs and what happens next before any demolition starts.</p>
            </div>
            <ol className="steps">
                {steps.map(([title, text], index) => (
                    <li className="step" key={title}><span className="step-num">{index + 1}</span><h3>{title}</h3><p>{text}</p></li>
                ))}
            </ol>
        </div></section>

        <section className="sec bg-tint"><div className="wrap areas">
            <div>
                <h2>Five counties on the Gulf Coast</h2>
                <p className="lead">From Wesley Chapel down to Venice, run out of our office in north Tampa.</p>
                <div className="county-list">
                    {counties.map(([name, to, cities]) => (
                        <div className="county" key={name}><h3><Link to={to}>{name}</Link></h3><p>{cities}</p></div>
                    ))}
                </div>
                <Link className="text-link" to="/areas-we-serve/">All service areas</Link>
            </div>
            <GulfCoastMap inset={false} />
        </div></section>

        <section className="sec"><div className="wrap guides">
            <div>
                <h2>Know the cost before you call</h2>
                <p className="lead">Plain guides to what drives the price of a job and which permits apply in this part of Florida.</p>
                <Link className="text-link" to="/guides/remodeling-cost-tampa-bay/">What affects remodeling cost</Link>
            </div>
            <ul>
                {guides.map(([title, to, text]) => (
                    <li key={to}><h3><Link to={to}>{title}</Link></h3><p>{text}</p></li>
                ))}
            </ul>
        </div></section>

        <section className="sec sec-ruled"><div className="wrap fin">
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

        <section className="sec bg-tint"><div className="wrap faq">
            <div className="faq-aside">
                <h2>Questions people ask before they sign</h2>
                <Link className="text-link" to="/faq/">More questions and answers</Link>
            </div>
            <div className="qa">
                {faqs.map(([question, answer], index) => (
                    <details key={question} open={index === 0}>
                        <summary>{question}</summary>
                        <p>{answer}</p>
                    </details>
                ))}
            </div>
        </div></section>
        <CtaBand />
    </SiteLayout>
);

export default HomePage;
