import React from 'react';
import { Helmet } from 'react-helmet';
import { brandSchemaFor } from '@/data/brands';
import HubPage from '@/components/HubPage';
import { serviceHubGraph } from '@/data/schema';
import { Link } from 'react-router-dom';
import { company, kitchenImage } from '@/data/site';
import { hubExtraFaqs } from '@/components/HubDepth';

const META_TITLE = 'Kitchen Remodeling in Tampa Bay & Sarasota | Brothers Remodelers';
const META_DESC =
    'Licensed kitchen remodeling contractor serving Hillsborough, Pinellas, Pasco, Sarasota and Manatee counties. Full kitchen rebuilds — plumbing moves, cabinetry, stone counters, lighting and permits managed end to end. Free estimates.';

const scope = [
    'Layout studies and appliance clearance verification',
    'Plumbing and gas line relocation by licensed trades',
    'Dedicated circuits, under-cabinet and ceiling lighting',
    'Custom or semi-custom cabinetry installation',
    'Templated stone counters and full-height backsplashes',
    'Tile, flooring and drywall finish and paint',
];

const processSteps = [
    {
        title: 'Consultation & layout',
        text: 'We measure the existing kitchen, confirm appliance clearances and traffic flow, and talk through how you cook, entertain and store. You leave the meeting knowing what the layout can and cannot do.',
    },
    {
        title: 'Design & selections',
        text: 'Cabinetry style and finish, counter material, tile, plumbing and lighting fixtures are pinned down before pricing, so the estimate reflects the kitchen you actually want — not a placeholder.',
    },
    {
        title: 'Permits & procurement',
        text: 'We file the plumbing, electrical and building permits with the city or county, then order long-lead items like cabinetry and stone so they arrive on schedule.',
    },
    {
        title: 'Demolition & rough-in',
        text: 'Cabinets and old finishes come out, then licensed plumbers and electricians reroute lines, add dedicated circuits and update the gas line if the layout calls for it.',
    },
    {
        title: 'Cabinetry, stone & finish',
        text: 'Cabinetry is installed and leveled, stone is templated after the cabinets are set, then counters, backsplash, fixtures and paint close the room out.',
    },
    {
        title: 'Inspection & closeout',
        text: 'Final plumbing and electrical inspections are scheduled, the punch list is walked with you, and warranty documents are handed over with a clean kitchen ready to use.',
    },
];

const costFactors = [
    ['Cabinetry', 'The largest single line on most kitchen budgets. Stock cabinets cost the least; semi-custom and custom cabinetry with soft-close hardware, pull-outs and integrated organization raises the price but extends the kitchen’s useful life.'],
    ['Countertops', 'Stone counters are templated after cabinetry is installed. Quartz and granite are common in Florida kitchens; the edge profile, thickness and number of slab seams all affect cost.'],
    ['Plumbing and electrical moves', 'Relocating a sink or a range reroutes plumbing or gas through the slab. A sink that crosses the kitchen needs a longer trench than a sink that stays on its center.'],
    ['Appliances', 'Most owners buy appliances directly for warranty reasons. Switching to a pro-style range or panel-ready refrigerator can require upgraded electrical circuits or gas lines, which we price up front.'],
    ['Permits and inspections', 'A kitchen that moves water, gas, or a circuit is inspected at rough-in, before the cabinets cover the pipes and the wires. The fee is whatever that city or county charges, and it is a line in the proposal.'],
    ['Existing conditions', 'Water damage, outdated wiring or floor patching found during demolition are common in older homes. We flag and price any repair before the work continues, never as a surprise change order.'],
];

const faqs = [
    [
        'How long does a kitchen remodel take?',
        'The kitchen schedule is written after the permit path and the cabinet lead time are known, and it is in your hands before demolition. Stone is templated after the boxes are set. We do not publish a generic duration.',
    ],
    [
        'Do I need a permit to remodel a kitchen in Florida?',
        'Yes when the sink, the gas, or a circuit moves. The city reviews that kitchen if the house is inside Tampa, St. Petersburg, Clearwater, or Sarasota. The county reviews it when the parcel is unincorporated. We file those kitchen permits and book the rough inspection before the cabinets go in.',
    ],
    [
        'How much does a kitchen remodel cost?',
        'Cost depends on cabinetry, counter material, how far the plumbing and electrical move, appliance upgrades and the condition of the existing space. After a site visit and selections conversation, we return a line-item proposal with allowances stated plainly so you can see where the money goes and compare bids on equal terms.',
    ],
    [
        'Can I live in the house during a kitchen remodel?',
        'Often yes, but the kitchen itself will be out of service. We set up a temporary prep area with a sink substitute where the layout allows, isolate the work zone with dust barriers, and keep the demolition-to-rough-in phase tight. Many families plan simple meals and a separate cleanup station for the duration.',
    ],
    [
        'Do you supply the appliances?',
        'We coordinate delivery and installation, but most clients purchase appliances directly so the manufacturer warranty registers in their name. We provide the rough-in specifications — electrical circuits, gas line, water and drain locations — so the appliances you choose fit the layout.',
    ],
    [
        'Do you work in HOA communities?',
        'Yes. For a kitchen, the association usually wants the cabinet finish and any exterior change. We send the certificate the association asks for and work inside its hours.',
    ],
    [
        'What warranty do you offer on kitchen work?',
        'Kitchen workmanship is warranted for two years. Cabinet, stone, and fixture warranties are the manufacturers’, and both sets are in the kitchen closeout.',
    ],
    ...hubExtraFaqs['kitchen-remodeling'],
];

const relatedServices = [
    { slug: 'bathroom-remodeling', label: 'Bathroom Remodeling' },
    { slug: 'general-contracting', label: 'General Contracting' },
    { slug: 'home-additions', label: 'Home Additions' },
    { slug: 'concrete-foundations', label: 'Concrete & Foundations' },
];

const hubSchema = serviceHubGraph({
    slug: 'kitchen-remodeling',
    serviceType: 'Kitchen Remodeling',
    name: META_TITLE,
    description: META_DESC,
    summary: 'Full kitchen rebuilds including relocated plumbing, custom and semi-custom cabinetry, stone countertops, lighting and permits, managed end to end by a licensed Florida general contractor.',
    brand: brandSchemaFor('kitchen-remodeling'),
    faqs,
});

const KitchenRemodelingPage = () => (
    <HubPage
        slug="kitchen-remodeling"
        head={(
            <Helmet>
                <title>{META_TITLE}</title>
                <meta name="description" content={META_DESC} />
                <link rel="canonical" href="https://brothersremodelers.com/services/kitchen-remodeling/" />
                <script type="application/ld+json">{JSON.stringify(hubSchema)}</script>
            </Helmet>
        )}
        title="Kitchen Remodeling in Tampa Bay & Sarasota"
        crumb="Kitchen Remodeling"
        subtitle="Full kitchen rebuilds — relocated plumbing, custom cabinetry, stone counters and lighting — managed from permit to final inspection by one licensed Florida contractor."
        image={kitchenImage}
        heading="A kitchen built around how you actually cook"
        intro={(
            <>
                <p>
                    Kitchens carry more trades per square foot than any other room in the house. A full kitchen
                    remodel touches demolition, rough plumbing, gas, electrical loads, cabinetry, stone
                    fabrication, tile, drywall and paint — and every one of them has to land in the right
                    sequence or the room misses its finish date.
                </p>
                <p>
                    Brothers Remodelers runs the whole rebuild under one Florida Certified General Contractor
                    license. We sequence the trades, file the permits, and keep a written schedule on
                    site so the kitchen lands on the drawings and on the schedule. You get a line-item proposal
                    before demolition and priced change orders before anything changes.
                </p>
            </>
        )}
        glance={[
            ['Typical timeline', 'A written schedule after the permit path and material lead times are known.'],
            ['Permits required', 'Plumbing, electrical and building permits, filed by us with the city or county.'],
            ['Main cost drivers', 'Cabinetry, countertops, plumbing/electrical moves, appliances and existing conditions.'],
            ['Warranty', 'Two-year workmanship warranty plus manufacturer coverage on installed products.'],
        ]}
        scopeHeading="What a kitchen remodel includes"
        scope={scope}
        processHeading="Our kitchen remodeling process"
        steps={processSteps.map((step) => [step.title, step.text])}
        planner="kitchen"
        costHeading="What affects the cost of a kitchen remodel"
        costIntro="A kitchen estimate is the lines below: what moves, what stays, and what the slab has to give up."
        costFactors={costFactors}
        brandsTitle="Kitchen remodeling"
        topicId="kitchen"
        related={relatedServices}
        faqs={faqs}
        planHeading="Plan your kitchen project"
        plan={(
            <p>
                A kitchen visit records the sink, the range, and the circuits, then comes back as a line-item proposal.{' '}
                <Link to="/quote/" className="link">Ask for the kitchen proposal</Link>.
            </p>
        )}
        whereHeading="Where we build kitchens"
        where={(
            <>
                We remodel kitchens across the Tampa Bay and Sarasota region, including{' '}
                <Link to="/areas-we-serve/hillsborough/tampa/" className="link">Tampa</Link>,{' '}
                <Link to="/areas-we-serve/pinellas/st-petersburg/" className="link">St. Petersburg</Link>,{' '}
                <Link to="/areas-we-serve/pasco/wesley-chapel/" className="link">Wesley Chapel</Link>,{' '}
                <Link to="/areas-we-serve/sarasota/sarasota/" className="link">Sarasota</Link>{' '}
                and{' '}
                <Link to="/areas-we-serve/manatee/bradenton/" className="link">Bradenton</Link>.
            </>
        )}
        ctaHeading="Get a kitchen remodeling estimate"
    />
);

export default KitchenRemodelingPage;
