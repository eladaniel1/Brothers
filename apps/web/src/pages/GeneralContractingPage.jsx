import React from 'react';
import { Helmet } from 'react-helmet';
import BrandsSection from '@/components/BrandsSection';
import { brandSchemaFor } from '@/data/brands';
import { serviceHubGraph } from '@/data/schema';
import { Link } from 'react-router-dom';
import { Check, Clock, FileCheck, Layers, Ruler, ShieldCheck, Wrench, Users } from 'lucide-react';
import SiteLayout, { CtaBand, Eyebrow, PageHero, Section } from '@/components/SiteLayout';
import GetEstimateCTA from '@/components/GetEstimateCTA';
import TopicHubLinks from '@/components/TopicHubLinks';
import { company, heroImage } from '@/data/site';
import { AnswerBlock, HubDepth, hubExtraFaqs } from '@/components/HubDepth';
import { TradeCopy } from '@/components/TradeCopy';
import { LeadPhoto, PhotoStrip } from '@/components/ServicePhotos';

const META_TITLE = 'General Contracting in Tampa Bay & Sarasota | Brothers Remodelers';
const META_DESC =
    'Licensed Florida general contractor managing whole-home renovations, additions and build-outs across Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties. Single-source accountability from permits to closeout. Free estimates.';

const scope = [
    'Pre-construction budgeting and constructability review',
    'Permit filings coordinated with city and county building departments',
    'Trade procurement, buyout and construction scheduling',
    'A written schedule on every project',
    'Priced change orders before any work changes',
    'Punch list, closeout documentation and warranty handover',
];

const processSteps = [
    {
        icon: Ruler,
        title: 'Consultation & scope',
        text: 'We walk the property, listen to the goal, and tell you honestly what the project requires, what it costs, and what it does not. You leave the meeting with a clear picture of scope, sequence and feasibility.',
    },
    {
        icon: Layers,
        title: 'Estimate & design',
        text: 'A line-item proposal with allowances stated plainly for owner-selected finishes. Where engineering or design is needed, we coordinate with architect and engineer partners so drawings are ready before pricing is locked.',
    },
    {
        icon: FileCheck,
        title: 'Permits & procurement',
        text: 'We file the building, mechanical, electrical and plumbing permits with the city or county, then order long-lead materials — cabinetry, stone, trusses, windows — so they arrive on schedule and do not stall the build.',
    },
    {
        icon: Wrench,
        title: 'Construction & supervision',
        text: 'Trades are sequenced, the schedule is live, and weekly photo updates keep you informed. Work areas are isolated in occupied homes with dust barriers and floor protection.',
    },
    {
        icon: Check,
        title: 'Inspections & closeout',
        text: 'Every required inspection is scheduled and passed. The punch list is walked with you, warranty documents are handed over, and the site is cleaned for a move-in-ready handover.',
    },
];

const costFactors = [
    ['Scope and square footage', 'The single largest driver. A single-room renovation costs a fraction of a whole-home remodel. Square footage, number of trades involved, and whether the work is structural or cosmetic all set the baseline.'],
    ['Structural and mechanical work', 'Moving load-bearing walls, adding footings, rerouting plumbing stacks or upgrading an electrical panel are structural and mechanical costs that dwarf finish work. We price these from engineered drawings before construction begins.'],
    ['Permit and inspection fees', 'Permitted work in Florida requires building, electrical, plumbing and mechanical inspections, and that department’s fee is a line in the proposal. We file and schedule every inspection.'],
    ['Material selections', 'Owner-selected finishes — cabinetry, stone, tile, fixtures, windows — carry allowances in the proposal. Upgrading an allowance raises that line item only, with no hidden markups buried elsewhere.'],
    ['Existing conditions', 'Water damage, outdated wiring, termite repair or floor patching found during demolition are common in older homes. We flag and price any repair before the work continues, never as a surprise change order.'],
    ['Project duration and phasing', 'Longer schedules carry more supervision and overhead. When a budget cannot cover the full scope at once, we phase it: structural, mechanical and waterproofing first, cosmetic finishes second, so nothing built has to be reopened.'],
];

const faqs = [
    [
        'What does a general contractor do?',
        'A general contractor is the single point of accountability for a construction project. Brothers Remodelers manages pre-construction budgeting, permits, trade procurement, on-site supervision, inspections and closeout — so one licensed contractor owns the schedule, the quality and the budget from start to finish.',
    ],
    [
        'How long does a whole-home renovation take?',
        'The whole-house schedule is written after the permit set and the longest material lead time are known. You have that schedule before demolition. We do not publish a generic duration.',
    ],
    [
        'How much does a general contracting project cost?',
        'Cost depends on square footage, structural and mechanical scope, permit fees, material selections and existing conditions. After a site visit you get the scope in writing, with allowances stated plainly, so you can see where the money goes.',
    ],
    [
        'Do you handle permits and inspections?',
        'Yes. We coordinate permit applications, wind-load and energy calculations, and every required building, electrical, plumbing and mechanical inspection with the local building department. The permit board stays current on site and inspection records go into your closeout package.',
    ],
    [
        'Can I live in the house during a renovation?',
        'Often yes for partial renovations, since we isolate the work area with temporary partitions, dust barriers and separate access. For whole-home renovations that take the kitchen or primary bath out of service, many families arrange temporary housing for the roughest phase. We help you plan the logistics either way.',
    ],
    [
        'How do you handle change orders?',
        'Nothing changes without a written, priced change order signed before the work proceeds. If demolition reveals an existing condition that needs repair, we flag it, price it, and wait for your approval before continuing — never as a surprise after the fact.',
    ],
    [
        'Do you work with my architect or designer?',
        'Constantly. We work from your existing drawings, or we can introduce you to architect and engineer partners if you do not have them yet. Design and engineering are coordinated during pre-construction so the estimate reflects what will actually be built.',
    ],
    [
        'What warranty do you offer?',
        'Whole-house workmanship is warranted for two years. Product warranties stay with the manufacturers and are gathered in the project closeout.',
    ],
    ...hubExtraFaqs['general-contracting'],
];

const relatedServices = [
    { slug: 'kitchen-remodeling', label: 'Kitchen Remodeling' },
    { slug: 'bathroom-remodeling', label: 'Bathroom Remodeling' },
    { slug: 'home-additions', label: 'Home Additions' },
    { slug: 'concrete-foundations', label: 'Concrete & Foundations' },
];

const hubSchema = serviceHubGraph({
    slug: 'general-contracting',
    serviceType: 'General Contracting',
    name: META_TITLE,
    description: META_DESC,
    summary: 'Single-source general contracting for whole-home renovations, additions and commercial build-outs, including pre-construction budgeting, permits, trade procurement, on-site supervision and closeout, managed by a licensed Florida general contractor.',
    brand: brandSchemaFor('general-contracting'),
    faqs,
});

const GeneralContractingPage = () => (
    <SiteLayout>
        <Helmet>
            <title>{META_TITLE}</title>
            <meta name="description" content={META_DESC} />
            <link rel="canonical" href="https://brothersremodelers.com/services/general-contracting/" />
            <script type="application/ld+json">{JSON.stringify(hubSchema)}</script>
        </Helmet>

        <PageHero
            title="General Contracting in Tampa Bay & Sarasota"
            subtitle="Single-source management of whole-home renovations, additions and build-outs — from pre-construction budgeting through final inspection, under one licensed Florida contractor."
            image={heroImage}
            crumbs={[{ label: 'Services', to: '/services' }, { label: 'General Contracting' }]}
        />

        <Section width="wide">
            <AnswerBlock slug="general-contracting" />
            <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                <div>
                    <Eyebrow>Overview</Eyebrow>
                    <h2 className="font-display mt-4 text-3xl font-bold uppercase md:text-4xl">
                        One contractor accountable for the whole project
                    </h2>
                    <div className="mt-4 space-y-4 leading-relaxed text-neutral-600">
                        <p>
                            A remodeling project can touch a dozen trades — demolition, framing, plumbing, electrical,
                            HVAC, drywall, cabinetry, stone, tile, paint — and every one of them has to land in the
                            right sequence or the schedule slips and the budget follows it. General contracting is the
                            discipline of owning that sequence under one license and one point of contact.
                        </p>
                        <p>
                            Brothers Remodelers acts as that single point of accountability. We run pre-construction
                            budgeting, coordinate designers and engineers, file the permits, procure the trades, and keep
                            a written schedule so the project lands on the drawings.
                            You get a line-item proposal before construction begins and priced change orders before
                            anything changes.
                        </p>
                    </div>
                    <LeadPhoto slug="general-contracting" />

                    <div className="mt-8 border-l-2 border-[hsl(var(--brand))] bg-neutral-50 p-5">
                        <p className="text-sm font-bold uppercase tracking-widest text-neutral-500">At a glance</p>
                        <dl className="mt-3 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                            <div>
                                <dt className="font-semibold text-neutral-800">Typical timeline</dt>
                                <dd className="text-neutral-600">A written schedule after the permit path and material lead times are known.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-neutral-800">Permits required</dt>
                                <dd className="text-neutral-600">Building, electrical, plumbing and mechanical permits, filed by us.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-neutral-800">Main cost drivers</dt>
                                <dd className="text-neutral-600">Square footage, structural and mechanical scope, permits, finishes, existing conditions.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-neutral-800">Warranty</dt>
                                <dd className="text-neutral-600">Two-year workmanship warranty plus manufacturer coverage on installed products.</dd>
                            </div>
                        </dl>
                    </div>

                    <h3 className="font-display mt-10 text-2xl font-bold uppercase">What general contracting includes</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {scope.map((item) => (
                            <li key={item} className="flex gap-2 border border-neutral-200 p-3 text-sm text-neutral-700">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" />
                                {item}
                            </li>
                        ))}
                    </ul>

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Our general contracting process</h3>
                    <ol className="mt-6 grid gap-6 sm:grid-cols-2">
                        {processSteps.map(({ icon: Icon, title, text }, i) => (
                            <li key={title} className="border-t-2 border-[hsl(var(--brand))] pt-4">
                                <div className="flex items-center gap-3">
                                    <Icon className="h-5 w-5 text-[hsl(var(--brand))]" strokeWidth={2} />
                                    <span className="font-display text-sm font-bold uppercase tracking-widest text-neutral-500">
                                        Step 0{i + 1}
                                    </span>
                                </div>
                                <h4 className="font-display mt-2 text-lg font-bold uppercase">{title}</h4>
                                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
                            </li>
                        ))}
                    </ol>

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">What affects the cost of a general contracting project</h3>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                        A general-contracting estimate is the rooms, the systems, and the inspections. Those lines are how you compare a whole-house bid.
                    </p>
                    <dl className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
                        {costFactors.map(([term, desc]) => (
                            <div key={term} className="py-5">
                                <dt className="font-display text-lg font-bold uppercase">{term}</dt>
                                <dd className="mt-2 text-sm leading-relaxed text-neutral-600">{desc}</dd>
                            </div>
                        ))}
                    </dl>
                    <TradeCopy slug="general-contracting" />

                    <BrandsSection slug="general-contracting" title="General contracting" />

                    <TopicHubLinks id="general-contracting" />

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Related services</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {relatedServices.map((s) => (
                            <Link
                                key={s.slug}
                                to={`/services/${s.slug}`}
                                className="border border-neutral-300 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]"
                            >
                                {s.label}
                            </Link>
                        ))}
                    </div>

                    <PhotoStrip slug="general-contracting" />
                    <HubDepth slug="general-contracting" />
                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Questions we get asked</h3>
                    <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                        {faqs.map(([q, a]) => (
                            <div key={q} className="py-5">
                                <h4 className="font-display text-lg font-bold uppercase">{q}</h4>
                                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{a}</p>
                            </div>
                        ))}
                    </div>

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Plan your project</h3>
                    <div className="mt-4 space-y-4 leading-relaxed text-neutral-600">
                        <p>
                            A whole-house visit walks every room in the scope, then comes back as one line-item proposal.{' '}
                            <Link to="/quote/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Ask for the whole-house proposal</Link>.
                        </p>
                    </div>

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Where we work</h3>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                        We manage general contracting projects across the Tampa Bay and Sarasota region, including{' '}
                        <Link to="/areas-we-serve/hillsborough/tampa/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Tampa</Link>,{' '}
                        <Link to="/areas-we-serve/pinellas/st-petersburg/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">St. Petersburg</Link>,{' '}
                        <Link to="/areas-we-serve/pasco/wesley-chapel/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Wesley Chapel</Link>,{' '}
                        <Link to="/areas-we-serve/sarasota/sarasota/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Sarasota</Link>{' '}
                        and{' '}
                        <Link to="/areas-we-serve/manatee/bradenton/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Bradenton</Link>.{' '}
                    </p>
                </div>

                <div className="lg:sticky lg:top-32 lg:self-start">
                    <GetEstimateCTA heading="Get an Estimate" text="Request a free line-item proposal for your project after a site visit." />
                </div>
            </div>
        </Section>

        <CtaBand heading="Get a general contracting estimate" />
    </SiteLayout>
);

export default GeneralContractingPage;
