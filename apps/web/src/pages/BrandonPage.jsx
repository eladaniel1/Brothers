import React from 'react';
import LocalTradeLinks from '@/components/LocalTradeLinks';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import SiteLayout, { CtaBand, PageHero, Section } from '@/components/SiteLayout';
import GetEstimateCTA from '@/components/GetEstimateCTA';
import { cityImage, company } from '@/data/site';
import { SITE, areaGraph } from '@/data/schema';

const crumbs = [
    { label: 'Areas We Serve', to: '/areas-we-serve' },
    { label: 'Hillsborough County', to: '/areas-we-serve/hillsborough' },
    { label: 'Brandon' },
];

const brandonServices = [
    {
        title: 'Kitchen Remodeling',
        to: '/services/kitchen-remodeling',
        text: 'From cabinet and counter replacement to full layout changes with relocated plumbing and new circuits. We sequence every trade — demolition, rough-in, millwork, stone — so the busiest room in a Brandon house comes back online on schedule.',
    },
    {
        title: 'Bathroom Remodeling',
        to: '/services/bathroom-remodeling',
        text: 'Gut renovations that start behind the tile: rebuilt wet walls, waterproofing membranes, curbless showers and ventilation sized to code. Florida humidity makes the assembly under the tile matter as much as the tile itself.',
    },
    {
        title: 'Home Additions',
        to: '/services/home-additions',
        text: 'Extra bedrooms, in-law suites, sunrooms and second stories — engineered, permitted and tied into the existing roof and mechanicals, with wind-rated assemblies where the structure requires them.',
    },
    {
        title: 'Whole-Home Remodeling',
        to: '/services/general-contracting',
        text: 'One contract for a full interior renovation: floors, kitchens, baths, lighting and mechanical updates sequenced as a single project instead of a string of separate jobs.',
    },
    {
        title: 'General Contracting',
        to: '/services/general-contracting',
        text: 'Permit filings, trade procurement, daily supervision and closeout documentation — one accountable contractor from budgeting through final sign-off, so you are not coordinating subs yourself.',
    },
    {
        title: 'Concrete Services',
        to: '/services/concrete-foundations',
        text: 'Footings, slabs, driveways, walkways and lanai or pool-deck concrete with documented mix designs and tested pours — including the drainage details that keep slab work sound through Florida’s wet season.',
    },
];

const remodelReasons = [
    ['A kitchen that no longer fits how you cook', 'Closed-off layouts, worn finishes and limited counter space are the most common starting points we see. Opening a kitchen to the living area and adding storage changes how the whole house works.'],
    ['Bathrooms that need a full rebuild', 'Aging waterproofing, poor ventilation and dated fixtures are functional problems, not just cosmetic ones. A gut renovation fixes all three in one project.'],
    ['More space without a move', 'A growing household or a work-from-home routine often needs another room. An addition keeps the commute, the schools and the equity already built into the house.'],
    ['A layout that fights the household', 'Removing a wall, widening a passage or reworking a hallway can make an existing floor plan feel like a different house — without adding a single square foot.'],
    ['Interior modernization', 'Replacing worn flooring, upgrading lighting and circuits, and updating trim and finishes bring an older interior current in one coordinated pass.'],
    ['Several projects at once', 'Combining a kitchen, baths and new floors into one renovation means one schedule and trades mobilized once — usually faster and cheaper than three separate jobs.'],
];

const homeownerInfo = [
    ['Define the scope in writing', 'A written scope states what is included and what is not. It keeps bids comparable and prevents mid-project surprises.'],
    ['Compare estimates line by line', 'A line-item proposal with stated allowances is easier to evaluate than a single bottom line. Ask what is fixed price and what is allowance-based.'],
    ['Select finishes before demolition', 'Cabinetry, stone and glazing carry the longest lead times. Locking selections early is the single best way to protect a schedule.'],
    ['Confirm who pulls permits', 'Structural, electrical, plumbing and glazing work typically requires permits. Agree in writing on who files them and who is present for inspections.'],
    ['Ask how the site is protected', 'If you are staying in the house during work, confirm dust containment, floor protection and daily cleanup before the contract is signed.'],
    ['Set a communication rhythm', 'A weekly schedule, photo updates and a named person who answers the phone keep a renovation predictable.'],
    ['Understand the change-order policy', 'Ask what happens when something behind a wall changes the work. A written, priced change order before work proceeds is the honest answer.'],
    ['Plan the timeline around inspections', 'Municipal inspection windows and material lead times shape the calendar more than labor does. Ask for an outline schedule that accounts for both.'],
];

const process = [
    ['Initial Consultation', 'We walk the house, listen to what you want to change, and talk honestly about budget and sequence.'],
    ['Project Assessment', 'We measure, photograph and flag existing conditions — structure, plumbing, electrical and moisture.'],
    ['Planning & Scope', 'Layouts, finish selections and long-lead items are locked into a written scope before anything is demolished.'],
    ['Estimate & Proposal', 'A line-item fixed-price proposal with allowances stated plainly, usually within five business days.'],
    ['Construction', 'The job runs on a live schedule, with weekly photo updates and protected work areas.'],
    ['Project Completion', 'Sign-offs, punch list, warranty documents and a clean handover you can move into.'],
];


const faqItems = [
    ['What remodeling services does Brothers Remodelers provide in Brandon?', 'Brothers Remodelers provides kitchen remodeling, bathroom remodeling, home additions, whole-home remodeling, concrete services, and general contracting for homeowners in Brandon and the surrounding Hillsborough County area. Every project begins with a free site walkthrough and a written line-item proposal.'],
    ['How much does home remodeling cost in Brandon, Florida?', 'Remodeling cost depends on the scope, size, materials and condition of the home, so we do not quote numbers before seeing the space. After a walkthrough you receive a line-item fixed-price proposal with allowances stated for owner-selected finishes, which makes bids easy to compare on equal terms.'],
    ['How long does a remodeling project take?', 'Duration varies with the scope: a single bathroom typically runs a few weeks, while a whole-home renovation runs several months once permits are approved. Your proposal includes an outline schedule that accounts for material lead times and municipal inspection windows.'],
    ['Do I need a permit for remodeling in Brandon?', 'Many structural, electrical, plumbing and window or door replacement projects require permits, filed with Hillsborough County or the city of Tampa depending on the property’s jurisdiction. Brothers Remodelers coordinates applications, plans and inspections, and keeps the permit board current on site.'],
    ['Does Brothers Remodelers handle the entire remodeling project?', 'Yes. As a Florida certified general contractor, we act as the single point of accountability — permits, trade procurement, daily supervision, inspections and closeout documentation. You are not left coordinating plumbers, electricians and carpenters yourself.'],
    ['Can Brothers Remodelers remodel multiple areas of my home?', 'Yes. Whole-home renovations are a core part of our work. Running a kitchen, baths and flooring as one coordinated project means one schedule and trades sequenced once instead of mobilized separately.'],
    ['How do I request a remodeling estimate in Brandon?', 'Call us or submit the quote form on this page. We schedule a free site walkthrough, then send a written line-item proposal with an outline schedule, usually within five business days.'],
];

const brandonUrl = `${SITE}/areas-we-serve/hillsborough/brandon/`;
const structuredData = [
    areaGraph({
        url: brandonUrl,
        name: 'Brandon Home Remodeling & General Contractor | Brothers Remodelers',
        description: 'Brothers Remodelers serves Brandon, FL homeowners with kitchen and bathroom remodeling, additions, whole-home renovations and concrete work. Request a free quote.',
        serviceName: 'Home remodeling in Brandon',
        placeName: 'Brandon',
        placeType: 'City',
        containedIn: 'Hillsborough County, Florida',
        crumbs: [
            { name: 'Home', item: `${SITE}/` },
            { name: 'Areas We Serve', item: `${SITE}/areas-we-serve/` },
            { name: 'Hillsborough County', item: `${SITE}/areas-we-serve/hillsborough/` },
            { name: 'Brandon', item: brandonUrl },
        ],
        faqs: faqItems,
    }),
];

const BrandonPage = () => (
    <SiteLayout>
        <Helmet>
            <title>Brandon Home Remodeling &amp; General Contractor | Brothers Remodelers</title>
            <meta
                name="description"
                content="Brothers Remodelers serves Brandon, FL homeowners with kitchen and bathroom remodeling, additions, whole-home renovations and concrete work. Request a free quote."
            />
            {structuredData.map((sd, i) => (
                <script key={i} type="application/ld+json">{JSON.stringify(sd)}</script>
            ))}
        </Helmet>

        <PageHero
            title={<>Brandon Home Remodeling &amp; General Contracting</>}
            subtitle={<>Brothers Remodelers provides residential remodeling and general contracting services for homeowners in Brandon, Florida, and throughout Hillsborough County — from kitchen and bathroom remodels to home additions, whole-home renovations and concrete work.</>}
            image={cityImage('hillsborough')}
            imageAlt=""
            crumbs={crumbs}
            actions={(
                <>
                    <Link className="btn btn-primary" to="/quote/">Request a Free Quote</Link>
                    <Link className="btn btn-line" to="/services/">Explore Our Services</Link>
                </>
            )}
        />

        {/* Direct answer / AEO */}
        <Section width="narrow">
            <h2 className="t-h2">
                Looking for a Remodeling Contractor in Brandon, FL?
            </h2>
            <p className="t-body mt-5">
                Brothers Remodelers is a licensed residential remodeling and general contracting company serving
                homeowners in Brandon, an unincorporated community in Hillsborough County, Florida. Services include
                kitchen remodeling, bathroom remodeling, home additions, whole-home remodeling, concrete work, and
                general contracting. Brandon homeowners get written line-item
                proposals and full permit coordination.
            </p>
        </Section>

        {/* Services */}
        <Section width="wide" className="border-t border-neutral-200">
            <h2 className="t-h2">Home Remodeling Services in Brandon</h2>
            <p className="t-body mt-4">
                Six core disciplines, one licensed contractor. Every Brandon project runs under the same standard:
                a written scope and a live schedule.
            </p>
            <div className="mt-10 grid w-full items-stretch gap-x-10 gap-y-8 md:grid-cols-2">
                {brandonServices.map((s) => (
                    <article key={s.title} className="flex h-full min-w-0 flex-col border-t border-neutral-300 pt-5">
                        <h3 className="t-h4">
                            <Link to={s.to} className="hover:text-[hsl(var(--brand))]">{s.title}</Link>
                        </h3>
                        <p className="t-body mt-2">{s.text}</p>
                        <Link
                            to={s.to}
                            className="text-link mt-auto pt-3"
                        >
                            {s.title} details
                        </Link>
                    </article>
                ))}
            </div>
        </Section>

        {/* Why Brandon homeowners remodel */}
        <Section width="wide" className="bg-neutral-50">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                    <h2 className="t-h2">Home Remodeling Considerations for Brandon Homeowners</h2>
                    <p className="t-body mt-4">
                        Most remodels we see in the Brandon area trace back to a handful of practical needs — a house
                        that no longer fits the household that lives in it. These are the six we hear most often.
                    </p>
                </div>
                <ul className="space-y-5">
                    {remodelReasons.map(([title, text]) => (
                        <li key={title} className="flex gap-3 border-b border-neutral-200 pb-5 last:border-0">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" />
                            <div>
                                <h3 className="font-semibold">{title}</h3>
                                <p className="t-body mt-1">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>

        {/* Brandon & Hillsborough County */}
        <Section width="standard">
            <h2 className="t-h2">Serving Brandon and Hillsborough County</h2>
            <div className="t-body mt-5 space-y-4">
                <p>
                    Brandon is an unincorporated community in central Hillsborough County, Florida, east of Tampa.
                    Our Hillsborough County service area is built around Tampa and the communities that surround it —
                    including Brandon and neighboring Riverview, Valrico and Bloomingdale.
                </p>
                <p>
                    Because Brandon sits outside Tampa city limits, most permitting for remodeling projects in the
                    area is handled by Hillsborough County rather than the city of Tampa. We file with the correct
                    jurisdiction the first time and coordinate every inspection along the way.
                </p>
                <p>
                    See the full <Link to="/areas-we-serve/hillsborough/" className="link">Hillsborough County service area page</Link> or
                    browse all <Link to="/areas-we-serve/" className="link">areas we serve</Link> across the Tampa Bay and Sarasota region.
                </p>
            </div>
        </Section>

        {/* Local homeowner information */}
        <Section width="wide" className="border-t border-neutral-200">
            <h2 className="t-h2">What a Brandon Homeowner Should Know Before Starting</h2>
            <p className="t-body mt-4">
                A successful remodel is decided before demolition starts. These are the eight things we tell every
                homeowner to work through — with us or with any contractor.
            </p>
            <div className="mt-10 grid w-full items-stretch gap-x-10 gap-y-8 md:grid-cols-2">
                {homeownerInfo.map(([title, text], i) => (
                    <div key={title} className="flex h-full min-w-0 flex-col border-t border-neutral-300 pt-5">
                        <h3 className="t-h4 flex items-center">
                            <span className="mr-3 text-[hsl(var(--brand))]">{i + 1}</span>
                            {title}
                        </h3>
                        <p className="t-body mt-2">{text}</p>
                    </div>
                ))}
            </div>
        </Section>

        {/* Process */}
        <Section width="wide" className="bg-neutral-50">
            <h2 className="t-h2">Our Remodeling Process</h2>
            <ol className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2">
                {process.map(([title, text], i) => (
                    <li key={title} className="flex gap-6 border-b border-neutral-200 pb-8 last:border-0">
                        <span className="step-num">{i + 1}</span>
                        <div>
                            <h3 className="t-h3">{title}</h3>
                            <p className="t-body mt-2">{text}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>


        {/* Trust */}
        <Section width="wide" className="bg-navy">
            <h2 className="t-h2">Why Brandon Homeowners Choose Brothers Remodelers</h2>
            <ul className="t-body mt-10 grid gap-3 md:grid-cols-2">
                <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Florida certified general contractor — license #CGC1542451, fully licensed and insured.</li>
                <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Written line-item proposals and permit coordination.</li>
                <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Written line-item proposals and signed change orders before work proceeds.</li>
                <li className="flex gap-2"><Check className="mt-1.5 h-4 w-4 shrink-0" aria-hidden="true" />Two-year workmanship warranty plus manufacturer warranties, documented at closeout.</li>
            </ul>
            <p className="mt-8 text-sm ">
                Read <Link to="/reviews/" className="link">client reviews</Link>, learn
                more <Link to="/about/" className="link">about our company</Link>, or
                review our <Link to="/safety/" className="link">licensing and insurance documentation</Link>.
            </p>
        </Section>

        {/* FAQ */}
        <Section width="narrow">
            <h2 className="t-h2">Frequently Asked Questions</h2>
            <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
                {faqItems.map(([q, a]) => (
                    <div key={q} className="py-5">
                        <h3 className="t-h4">{q}</h3>
                        <p className="t-body mt-2">{a}</p>
                    </div>
                ))}
            </div>
        </Section>

        {/* Quote */}
        <Section width="wide" className="border-t border-neutral-200">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
                <div>
                    <h2 className="t-h2">Request a Free Quote</h2>
                    <p className="t-body mt-4">
                        Tell us about your Brandon remodeling project. We walk the site, then send a line-item proposal
                        within five business days — or call and an estimator picks up.
                    </p>
                    <a
                        href={company.phoneHref}
                        className="btn btn-line mt-6"
                    >
                        <Phone className="h-4 w-4" strokeWidth={2.2} />
                        {company.phone}
                    </a>
                    <p className="mt-4 text-sm text-neutral-500">{company.hours} · {company.license}</p>
                </div>
                <GetEstimateCTA heading="Get an Estimate" text="Tell us about your Brandon remodeling project and get a free, no-obligation line-item proposal within five business days." />
            </div>
        </Section>

        <LocalTradeLinks areaUrl="/areas-we-serve/hillsborough/brandon" />
        <CtaBand heading="Planning a Brandon remodeling project?" text="Send us your scope and we will come out, measure, and return a line-item proposal within five business days." />
    </SiteLayout>
);

export default BrandonPage;
