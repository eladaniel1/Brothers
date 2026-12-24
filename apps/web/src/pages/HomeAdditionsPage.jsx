import React from 'react';
import { Helmet } from 'react-helmet';
import { brandSchemaFor } from '@/data/brands';
import HubPage from '@/components/HubPage';
import { serviceHubGraph } from '@/data/schema';
import { Link } from 'react-router-dom';
import { company, brownstoneImage } from '@/data/site';
import { hubExtraFaqs } from '@/components/HubDepth';

const META_TITLE = 'Home Additions & Extensions in Tampa Bay & Sarasota | Brothers Remodelers';
const META_DESC =
    'Licensed home addition contractor serving Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties. Rear additions, second-story builds and room expansions — engineered foundations, wind-code framing, roof tie-ins and permits managed end to end. Free estimates.';

const scope = [
    'Footings, foundation walls and slab work engineered to Florida code',
    'Concrete block and engineered wood framing to wind-load requirements',
    'Roof tie-ins, step flashing and high-wind-rated assemblies',
    'Window and door openings with impact-rated glazing',
    'Insulation, air sealing and Florida energy code compliance',
    'Mechanical, plumbing and electrical rough-in coordinated under one permit set',
];

const processSteps = [
    {
        title: 'Consultation & feasibility',
        text: 'We walk the property, measure setbacks and confirm what the lot and zoning will allow. You leave the meeting knowing whether an addition is feasible, roughly what it costs, and what the building department will require before a drawing is started.',
    },
    {
        title: 'Design & engineering',
        text: 'An addition is structural work first and finishes second. We coordinate architect and engineer partners to produce stamped drawings — foundation, framing, wind-load and energy calcs — so the estimate reflects what will actually be built and permitted.',
    },
    {
        title: 'Permits & procurement',
        text: 'We file the building, electrical, plumbing and mechanical permits with the city or county, then order long-lead items — trusses, windows, impact doors, lumber packages — so they arrive on schedule and do not stall the build.',
    },
    {
        title: 'Foundation & framing',
        text: 'Footings and foundation walls are formed and poured to the engineer’s drawings, inspected, then block or engineered framing is raised to wind code. The new structure is tied into the existing roof and envelope with continuous flashing.',
    },
    {
        title: 'Mechanical & finish',
        text: 'Plumbing, electrical and HVAC rough-in is coordinated under one permit set. Insulation, drywall, windows, doors and finishes close the addition out, and the new space is blended into the existing house inside and out.',
    },
    {
        title: 'Inspection & closeout',
        text: 'Final building, electrical, plumbing and mechanical inspections are scheduled and passed. The punch list is walked with you, warranty documents are handed over, and the addition is move-in ready.',
    },
];

const costFactors = [
    ['Foundation and structure', 'An addition starts in the ground. Footings, foundation walls or pilings, and the slab or framed floor assembly are engineered to Florida code and inspected before anything rises above grade. Soil conditions, flood-zone elevation and the size of the footprint all set the baseline cost.'],
    ['Square footage and story', 'Cost scales with finished square footage. A single-story rear addition is the most economical per square foot; a second-story build carries structural reinforcement of the existing home, a new stair, and a second level of framing, mechanical and finish.'],
    ['Roof tie-in and envelope', 'Tying a new roof into an existing one is detail work — step flashing, valley flashing and a continuous weather barrier must keep water out for decades. High-wind-rated shingles or metal, impact-rated glazing and the building envelope all affect the line item.'],
    ['Mechanical, plumbing and electrical', 'New space needs heat, cooling, power, lighting and often plumbing. Extending the existing HVAC, upgrading an electrical panel, or adding a bathroom or wet bar all add trades and permit inspections, which we price up front from the engineered drawings.'],
    ['Permit and inspection fees', 'A permitted addition in Florida requires building, electrical, plumbing and mechanical inspections, and often a zoning or site-plan review, and that department’s fee is a line in the proposal. We file and schedule every inspection.'],
    ['Finish selections', 'Owner-selected finishes — flooring, cabinetry, trim, windows, fixtures — carry allowances in the proposal. Upgrading an allowance raises that line item only, with no hidden markups buried elsewhere.'],
    ['Existing conditions', 'Termite damage, outdated wiring, rotted framing or an undersized electrical panel found during construction are common in older homes. We flag and price any repair before the work continues, never as a surprise change order.'],
];

const faqs = [
    [
        'How long does a home addition take?',
        'You receive a written schedule before construction, after the drawings, the permit path, and the material lead times are known. A second-story build adds structural work and inspections. We do not publish a generic duration.',
    ],
    [
        'Do I need a permit to build a home addition in Florida?',
        'Yes. An addition is new structure, so the city or the county that has the parcel reviews the drawings, and zoning is checked before a footing is formed. Electrical or plumbing permits are added only when the new room has those systems. We file that set and book the foundation inspection first.',
    ],
    [
        'How much does a home addition cost?',
        'Cost depends on foundation and structure, finished square footage, whether it is one or two stories, the roof tie-in, mechanical scope, permit fees, finish selections and existing conditions. After a site visit and feasibility conversation, we return a line-item proposal with allowances stated plainly — after the site visit, so you can see where the money goes and compare bids on equal terms.',
    ],
    [
        'Do I need an architect or engineer for an addition?',
        'Almost always. A structural addition requires stamped engineering drawings for the foundation and framing, and most building departments require a site plan showing setbacks and height. We work from your existing drawings, or we can introduce you to architect and engineer partners if you do not have them yet, coordinated during pre-construction so the estimate reflects what will actually be built.',
    ],
    [
        'Can I live in the house during an addition?',
        'Often yes for a rear addition, since we isolate the work area with temporary partitions, dust barriers and separate access, and the existing kitchen and baths usually stay in service. For a second-story build or an addition that opens the existing roof, many families arrange temporary housing for the roughest phase. We help you plan the logistics either way.',
    ],
    [
        'What is the difference between an addition and an extension?',
        'In practice the terms are used interchangeably for new enclosed, conditioned space added to the home — a rear great room, a primary suite, a second story or a room over a garage. A screened lanai or patio cover is typically considered an exterior improvement rather than a full addition. We scope the work to match what the building department will actually permit and inspect.',
    ],
    [
        'Do additions need to meet Florida wind-load and energy code?',
        'Yes. Florida building code sets wind-load requirements that vary by wind zone and exposure, which drives the framing, tie-downs, roof assembly and impact-rated glazing. The energy code governs insulation, air sealing and window performance. We engineer and document all of it so the addition passes inspection and performs in a storm.',
    ],
    [
        'Do you work in HOA communities?',
        'Yes. An addition is the project an association reviews most carefully, because it changes the outside of the house. We send the drawings they ask for and the certificate they name.',
    ],
    [
        'What warranty do you offer on additions?',
        'Addition workmanship is warranted for two years. Window, door, and equipment warranties stay with those manufacturers and are part of the addition closeout.',
    ],
    ...hubExtraFaqs['home-additions'],
];

const relatedServices = [
    { slug: 'general-contracting', label: 'General Contracting' },
    { slug: 'kitchen-remodeling', label: 'Kitchen Remodeling' },
    { slug: 'bathroom-remodeling', label: 'Bathroom Remodeling' },
    { slug: 'concrete-foundations', label: 'Concrete & Foundations' },
];

const hubSchema = serviceHubGraph({
    slug: 'home-additions',
    serviceType: 'Home Additions & Extensions',
    name: META_TITLE,
    description: META_DESC,
    summary: 'Home additions and extensions including engineered foundations, wind-code framing, roof tie-ins, impact-rated glazing and full mechanical rough-in, managed end to end by a licensed Florida general contractor.',
    brand: brandSchemaFor('home-additions'),
    faqs,
});

const HomeAdditionsPage = () => (
    <HubPage
        slug="home-additions"
        head={(
            <Helmet>
                <title>{META_TITLE}</title>
                <meta name="description" content={META_DESC} />
                <link rel="canonical" href="https://brothersremodelers.com/services/home-additions/" />
                <meta name="robots" content="index, follow" />
                <script type="application/ld+json">{JSON.stringify(hubSchema)}</script>
            </Helmet>
        )}
        title="Home Additions & Extensions in Tampa Bay & Sarasota"
        crumb="Home Additions & Extensions"
        subtitle="Rear additions, second-story builds and room expansions — engineered foundations, wind-code framing and roof tie-ins managed from permit to final inspection by one licensed Florida contractor."
        image={brownstoneImage}
        heading="New space, engineered to belong to the house"
        intro={(
            <>
                <p>
                    A home addition is structural work first and finishes second. Every addition touches
                    foundations, framing, the roof, the building envelope, mechanical systems and the existing
                    house itself — and every one of them has to land in the right sequence or the new space
                    leaks, settles or fails inspection.
                </p>
                <p>
                    Brothers Remodelers runs the whole addition under one Florida Certified General Contractor
                    license. We coordinate the architect and engineer, form and frame to the stamped drawings
                    and Florida wind-load requirements, tie the new envelope into the existing roof, and keep a
                    a written schedule so the addition lands on the drawings.
                    You get a line-item proposal before construction begins and priced change orders before
                    anything changes.
                </p>
            </>
        )}
        glance={[
            ['Typical timeline', 'A written schedule after the drawings, the permit path, and material lead times are known.'],
            ['Permits required', 'Building, electrical, plumbing and mechanical permits, plus zoning or site-plan review.'],
            ['Main cost drivers', 'Foundation, square footage, story, roof tie-in, mechanical scope, finishes, existing conditions.'],
            ['Warranty', 'Two-year workmanship warranty plus manufacturer coverage on installed products.'],
        ]}
        scopeHeading="What a home addition includes"
        scope={scope}
        processHeading="Our home addition process"
        steps={processSteps.map((step) => [step.title, step.text])}
        planner="addition"
        costHeading="What affects the cost of a home addition"
        costIntro="An addition estimate is the foundation, the tie-in, and the openings. Those lines are how you compare an addition bid."
        costFactors={costFactors}
        brandsTitle="Home addition"
        topicId="additions"
        related={relatedServices}
        faqs={faqs}
        planHeading="Plan your addition"
        plan={(
            <p>
                An addition visit checks setbacks and the tie-in, then comes back as a line-item proposal.{' '}
                <Link to="/quote/" className="link">Ask for the addition proposal</Link>.
            </p>
        )}
        whereHeading="Where we build additions"
        where={(
            <>
                We build home additions across the Tampa Bay and Sarasota region, including{' '}
                <Link to="/areas-we-serve/hillsborough/tampa/" className="link">Tampa</Link>,{' '}
                <Link to="/areas-we-serve/pinellas/st-petersburg/" className="link">St. Petersburg</Link>,{' '}
                <Link to="/areas-we-serve/pasco/wesley-chapel/" className="link">Wesley Chapel</Link>,{' '}
                <Link to="/areas-we-serve/sarasota/sarasota/" className="link">Sarasota</Link>{' '}
                and{' '}
                <Link to="/areas-we-serve/manatee/bradenton/" className="link">Bradenton</Link>.
            </>
        )}
        ctaHeading="Get a home addition estimate"
    />
);

export default HomeAdditionsPage;
