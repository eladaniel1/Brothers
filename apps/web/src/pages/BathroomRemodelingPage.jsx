import React from 'react';
import { Helmet } from 'react-helmet';
import BrandsSection from '@/components/BrandsSection';
import { LocalCityLinks } from '@/pages/LocalServicePage';
import { brandSchemaFor } from '@/data/brands';
import { serviceHubGraph } from '@/data/schema';
import { Link } from 'react-router-dom';
import { Check, Clock, Droplets, FileCheck, Layers, Ruler, ShieldCheck, Wrench } from 'lucide-react';
import SiteLayout, { CtaBand, Eyebrow, PageHero, Section } from '@/components/SiteLayout';
import GetEstimateCTA from '@/components/GetEstimateCTA';
import TopicHubLinks from '@/components/TopicHubLinks';
import { company } from '@/data/site';
import { AnswerBlock, HubDepth, hubExtraFaqs } from '@/components/HubDepth';
import { TradeCopy } from '@/components/TradeCopy';
import { LeadPhoto, PhotoStrip } from '@/components/ServicePhotos';

const bathroomImage = '/images/bathroom.webp';

const META_TITLE = 'Bathroom Remodeling in Tampa Bay & Sarasota | Brothers Remodelers';
const META_DESC =
    'Licensed bathroom remodeling contractor serving Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties. Full bathroom rebuilds — waterproofing, tile, plumbing, vanities and permits managed end to end. Free estimates.';

const scope = [
    'Full demolition to studs and blocking',
    'Sheet or liquid waterproofing membrane assemblies',
    'Curbless and low-threshold shower pans',
    'Large-format tile, mosaic and stone setting',
    'Plumbing and valve replacement by licensed trades',
    'Ventilation upgrades to code CFM',
];

const processSteps = [
    {
        icon: Ruler,
        title: 'Consultation & layout',
        text: 'We measure the existing bathroom, confirm fixture locations and clearances, and talk through how the room is used — who needs grab bars, a curbless shower, a double vanity or better storage. You leave knowing what the layout can and cannot do.',
    },
    {
        icon: Layers,
        title: 'Design & selections',
        text: 'Tile, vanity, counter, plumbing fixtures and lighting are pinned down before pricing, so the estimate reflects the bathroom you actually want — not a placeholder. Drain locations and wet-wall routing are confirmed against the layout.',
    },
    {
        icon: FileCheck,
        title: 'Permits & procurement',
        text: 'We file the plumbing, electrical and building permits with the city or county, then order long-lead items like stone, glass shower enclosures and custom vanities so they arrive on schedule.',
    },
    {
        icon: Wrench,
        title: 'Demolition & rough-in',
        text: 'The bathroom is taken to the studs. Licensed plumbers and electricians reroute supply and drain lines, replace valves, add dedicated circuits for lighting and ventilation, and install blocking for grab bars and accessories.',
    },
    {
        icon: Droplets,
        title: 'Waterproofing & tile',
        text: 'Sheet or liquid waterproofing membrane is installed over a sloped shower pan and inspected before any tile is set. Large-format tile, mosaics and stone are then laid, leveled and grouted.',
    },
    {
        icon: Check,
        title: 'Fixtures & closeout',
        text: 'Vanity, counter, faucets, shower fixtures, glass enclosure, mirrors, lighting and paint are installed. Final inspections are scheduled, the punch list is walked with you, and warranty documents are handed over.',
    },
];

const costFactors = [
    ['Plumbing moves', 'Moving a toilet, a shower, or a vanity reroutes the supply and the drain through the slab. A bathroom that keeps the drains where they are avoids that trench. A bathroom that slides the shower across the room does not.'],
    ['Waterproofing assembly', 'A properly waterproofed shower uses a sheet or liquid membrane over a sloped pan. Skipping or under-specifying this layer is what causes leaks and mold years later. We never build a wet area without a documented waterproofing assembly.'],
    ['Tile and stone selection', 'Large-format porcelain, natural stone and handmade mosaics each carry different material and labor costs. Intricate patterns, niches and full-height wall tile take more setting time than a standard field tile install.'],
    ['Shower enclosure', 'A custom glass frameless enclosure is templated after tile is set and is a meaningful line item. Semi-frameless or framed options cost less while still meeting code.'],
    ['Vanity and cabinetry', 'A stock vanity costs the least; semi-custom and custom vanities with soft-close hardware, integrated storage and stone tops raise the price but extend the bathroom’s useful life.'],
    ['Permits and inspections', 'The bathroom inspection that cannot be skipped is the waterproofing, before tile. Plumbing and any new circuit are inspected while the wall is open. The fee is the city’s or the county’s, and it is a line in the proposal.'],
    ['Existing conditions', 'Water damage, rotted subfloor, outdated wiring or galvanized drain lines found during demolition are common in older homes. We flag and price any repair before the work continues, never as a surprise change order.'],
];

const faqs = [
    [
        'How long does a bathroom remodel take?',
        'The bathroom schedule is written after the valve, the pan, and the glass lead time are known, and you have it before the wet wall is opened. We do not publish a generic duration.',
    ],
    [
        'Do I need a permit to remodel a bathroom in Florida?',
        'Yes when the valve, the pan, or a circuit changes. Inside a city the bathroom permit is the city’s. In unincorporated Pinellas, including Palm Harbor, it is the county. The waterproofing is inspected before tile.',
    ],
    [
        'How much does a bathroom remodel cost?',
        'Cost depends on how far the plumbing moves, the waterproofing assembly, tile and stone selection, the shower enclosure, vanity and cabinetry, and the condition of the existing space. After a site visit and selections conversation, we return a line-item proposal with allowances stated plainly so you can see where the money goes and compare bids on equal terms.',
    ],
    [
        'What is waterproofing and why does it matter?',
        'Waterproofing is the membrane assembly behind the tile in a shower or wet area — sheet or liquid membrane applied over a sloped pan, with corners and penetrations sealed. It is what keeps water out of the wall cavity and subfloor. We inspect the waterproofing before a single tile is set, because a failed assembly is the most common cause of bathroom leaks and mold.',
    ],
    [
        'Can I live in the house during a bathroom remodel?',
        'Usually yes, as long as you have another bathroom. The remodeled bathroom itself will be out of service for the duration. We isolate the work zone with dust barriers, protect floors, and keep the demolition-to-rough-in phase tight. For a single-bathroom home, many families arrange access to a second bathroom or temporary housing for the roughest phase.',
    ],
    [
        'Can you build a curbless or walk-in shower?',
        'Yes. Curbless and low-threshold showers require a sloped pan and a waterproofed recessed or linear drain, and we confirm the floor assembly can accommodate the slope before pricing. They are a common request for aging-in-place and accessible bathrooms, and we install blocking for future grab bars even when they are not requested today.',
    ],
    [
        'Do you work in HOA communities?',
        'Yes. A bathroom association review is usually about the window or an exterior change, not the tile. We send the certificate they ask for and keep their work hours.',
    ],
    [
        'What warranty do you offer on bathroom work?',
        'Bathroom workmanship is warranted for two years. Tile, fixture, and glass warranties belong to those manufacturers and travel with the bathroom closeout.',
    ],
    ...hubExtraFaqs['bathroom-remodeling'],
];

const relatedServices = [
    { slug: 'kitchen-remodeling', label: 'Kitchen Remodeling' },
    { slug: 'general-contracting', label: 'General Contracting' },
    { slug: 'home-additions', label: 'Home Additions' },
    { slug: 'concrete-foundations', label: 'Concrete & Foundations' },
];

const hubSchema = serviceHubGraph({
    slug: 'bathroom-remodeling',
    serviceType: 'Bathroom Remodeling',
    name: META_TITLE,
    description: META_DESC,
    summary: 'Full bathroom rebuilds including waterproofing, tile and stone setting, plumbing and valve replacement, vanities, shower enclosures and permits, managed end to end by a licensed Florida general contractor.',
    brand: brandSchemaFor('bathroom-remodeling'),
    faqs,
});

const BathroomRemodelingPage = () => (
    <SiteLayout>
        <Helmet>
            <title>{META_TITLE}</title>
            <meta name="description" content={META_DESC} />
            <link rel="canonical" href="https://brothersremodelers.com/services/bathroom-remodeling/" />
            <script type="application/ld+json">{JSON.stringify(hubSchema)}</script>
        </Helmet>

        <PageHero
            title="Bathroom Remodeling in Tampa Bay & Sarasota"
            subtitle="Full bathroom rebuilds — waterproofed wet areas, tile and stone, plumbing and vanities — managed from permit to final inspection by one licensed Florida contractor."
            image={bathroomImage}
            crumbs={[{ label: 'Services', to: '/services' }, { label: 'Bathroom Remodeling' }]}
        />

        <Section width="wide">
            <AnswerBlock slug="bathroom-remodeling" />
            <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
                <div>
                    <Eyebrow>Overview</Eyebrow>
                    <h2 className="font-display mt-4 text-3xl font-bold uppercase md:text-4xl">
                        A bathroom built to stay dry, code-compliant and usable for decades
                    </h2>
                    <div className="mt-4 space-y-4 leading-relaxed text-neutral-600">
                        <p>
                            Bathrooms fail at the waterproofing, not at the tile. A full bathroom remodel touches
                            demolition, rough plumbing, electrical, waterproofing, tile setting, cabinetry, stone and
                            paint — and every one of them has to land in the right sequence or the room leaks, molds or
                            misses its finish date.
                        </p>
                        <p>
                            Brothers Remodelers runs the whole rebuild under one Florida Certified General Contractor
                            license. We build the waterproofing assembly first and inspect it before a single tile is
                            set, file the permits, and keep the schedule in writing so the bathroom lands on
                            the drawings and on the schedule. You get a line-item proposal before demolition and priced
                            change orders before anything changes.
                        </p>
                    </div>
                    <LeadPhoto slug="bathroom-remodeling" />

                    <div className="mt-8 border-l-2 border-[hsl(var(--brand))] bg-neutral-50 p-5">
                        <p className="text-sm font-bold uppercase tracking-widest text-neutral-500">At a glance</p>
                        <dl className="mt-3 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                            <div>
                                <dt className="font-semibold text-neutral-800">Typical timeline</dt>
                                <dd className="text-neutral-600">A written schedule after the permit path and material lead times are known.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-neutral-800">Permits required</dt>
                                <dd className="text-neutral-600">Plumbing, electrical and building permits, filed by us with the city or county.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-neutral-800">Main cost drivers</dt>
                                <dd className="text-neutral-600">Plumbing moves, waterproofing, tile and stone, shower enclosure, vanity, permits.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold text-neutral-800">Warranty</dt>
                                <dd className="text-neutral-600">Two-year workmanship warranty plus manufacturer coverage on installed products.</dd>
                            </div>
                        </dl>
                    </div>

                    <h3 className="font-display mt-10 text-2xl font-bold uppercase">What a bathroom remodel includes</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {scope.map((item) => (
                            <li key={item} className="flex gap-2 border border-neutral-200 p-3 text-sm text-neutral-700">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--brand))]" />
                                {item}
                            </li>
                        ))}
                    </ul>

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Our bathroom remodeling process</h3>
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

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">What affects the cost of a bathroom remodel</h3>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                        A bathroom estimate is the pan, the valve, the slab, and the finish. Those lines are how you compare a bath bid.
                    </p>
                    <dl className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
                        {costFactors.map(([term, desc]) => (
                            <div key={term} className="py-5">
                                <dt className="font-display text-lg font-bold uppercase">{term}</dt>
                                <dd className="mt-2 text-sm leading-relaxed text-neutral-600">{desc}</dd>
                            </div>
                        ))}
                    </dl>
                    <TradeCopy slug="bathroom-remodeling" />

                    <LocalCityLinks slug="bathroom-remodeling" />

                    <BrandsSection slug="bathroom-remodeling" title="Bathroom remodeling" />

                    <TopicHubLinks id="bathroom" />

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

                    <PhotoStrip slug="bathroom-remodeling" />
                    <HubDepth slug="bathroom-remodeling" />
                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Questions we get asked</h3>
                    <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                        {faqs.map(([q, a]) => (
                            <div key={q} className="py-5">
                                <h4 className="font-display text-lg font-bold uppercase">{q}</h4>
                                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{a}</p>
                            </div>
                        ))}
                    </div>

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Plan your bathroom project</h3>
                    <div className="mt-4 space-y-4 leading-relaxed text-neutral-600">
                        <p>
                            A bathroom visit records the pan, the valve, and the fan, then comes back as a line-item proposal.{' '}
                            <Link to="/quote/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Ask for the bathroom proposal</Link>.
                        </p>
                    </div>

                    <h3 className="font-display mt-12 text-2xl font-bold uppercase">Where we build bathrooms</h3>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                        We remodel bathrooms across the Tampa Bay and Sarasota region, including{' '}
                        <Link to="/areas-we-serve/hillsborough/tampa/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Tampa</Link>,{' '}
                        <Link to="/areas-we-serve/pinellas/st-petersburg/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">St. Petersburg</Link>,{' '}
                        <Link to="/areas-we-serve/pasco/wesley-chapel/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Wesley Chapel</Link>,{' '}
                        <Link to="/areas-we-serve/sarasota/sarasota/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Sarasota</Link>{' '}
                        and{' '}
                        <Link to="/areas-we-serve/manatee/bradenton/" className="font-semibold underline decoration-[hsl(var(--brand))] underline-offset-2 hover:text-[hsl(var(--brand))]">Bradenton</Link>.{' '}
                    </p>
                </div>

                <div className="lg:sticky lg:top-32 lg:self-start">
                    <GetEstimateCTA heading="Get an Estimate" text="Request a free line-item proposal for your bathroom remodel after a site visit." />
                </div>
            </div>
        </Section>

        <CtaBand heading="Get a bathroom remodeling estimate" />
    </SiteLayout>
);

export default BathroomRemodelingPage;
