import {
    DATE, DBPR, FBC, S553_79, S713, S720, byline,
} from '../batch5/sources.js';

const sources = [
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: S720, label: 'Florida Statutes section 720.3035, homeowner association architectural control' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const enclosurePage = {
    path: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/',
    kind: 'service',
    date: DATE,
    h1: 'Pool Enclosures and Screen Rooms in Tampa Bay & Sarasota',
    metaTitle: 'Pool Enclosures in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Pool enclosures and screen rooms in Tampa Bay and Sarasota: wind-load cages, mesh, and permits. Distinct from a conditioned sunroom. CGC1542451.',
    serviceType: 'Pool enclosure',
    serviceName: 'Sunroom or lanai',
    defaultCity: 'Sarasota County',
    image: '/images/pool-deck.webp',
    imageAlt: 'Residential pool deck beside the water',
    photo: '/images/pergola-shade.webp',
    photoAlt: 'A shaded outdoor structure beside a house, not a finished screen cage',
    crumbs: [
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais' },
        { label: 'Pool enclosures' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'What is a pool enclosure in Tampa Bay?',
    answer: 'A pool enclosure in Tampa Bay and Sarasota is an engineered aluminum screen cage over the water and the deck, permitted for wind. Brothers Remodelers coordinates the cage. It is not a conditioned sunroom. Screen is not an impact-rated wall. Conditioning that space later is a sunroom permit.',
    stats: [
        { num: 'Screen', label: 'A cage sheds rain and insects. It is not air-conditioned space' },
        { num: 'Engineered', label: 'Wind design is stamped for the address' },
        { num: 'Mesh', label: '18/14 and tighter no-see-um weaves are product choices, named in the proposal' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'A cage is not a sunroom',
            blocks: [
                { p: ['The parent page is ', { t: 'sunrooms and lanais', to: '/services/sunrooms-lanais/' }, '. A sunroom addition is glazed, conditioned space with a foundation detail. A pool enclosure is a screened structure over a pool and usually the deck. People search both with the same words. The contract uses one of them. The pool itself, the shell and the bond, is the ', { t: 'pools', to: '/services/pools/' }, ' service, built by a licensed pool specialty trade partner.'] },
                { p: 'A re-screen of an existing frame and a new frame are different projects. Re-screening replaces mesh and sometimes fasteners on a cage that is still square and still anchored. A new cage is footings or a slab connection, beams, a roof structure, and engineering. If the existing frame is bent or the anchors are gone, a re-screen quote is the wrong document.' },
                { p: 'The cage roof is the cage roof. It is not a project to replace the shingles or the tile on the house. Where the cage ties to the fascia or the wall, that connection is in the cage scope. The rest of the house roof is outside this contract.' },
            ],
        },
        {
            h2: 'Wind load, gutters, and mesh',
            blocks: [
                { p: 'Florida Building Code wind design applies to a screen enclosure. The engineer uses the exposure and the wind speed for the address. A cage that was fine on an inland lot is not automatically fine on a barrier island. Super-gutter and beam sizes are part of that design, not a catalog upgrade with no calculation. The drawings that go to the building department are the ones that get built.' },
                { p: 'Mesh is a product choice the proposal names. Standard insect screen and a tighter no-see-um weave do not look or breathe the same. Designations such as 18/14 and 20/20 are weave densities the screen maker prints. They are not a code section. Tighter mesh blocks more tiny insects and also catches more wind and reduces breeze. On the coast that tradeoff is a conversation, not a default.' },
                { p: 'Fasteners and anchors in salt air are specified for the exposure. Plain steel on a Siesta Key or Clearwater Beach cage does not age the way it does in Wesley Chapel. The proposal names the fastener. A cage that is square on day one and rusty at the anchors in year three was the wrong metal, not bad luck.' },
                {
                    table: {
                        caption: 'Screen cage choices that change the proposal',
                        columns: ['Choice', 'What it changes', 'What it does not do'],
                        rows: [
                            ['New frame', 'Engineering, footings or anchors, beams, roof', 'It does not air-condition the deck'],
                            ['Re-screen only', 'Mesh and fasteners on a sound frame', 'It does not fix a bent beam or a failed anchor'],
                            ['Tighter mesh', 'Small-insect control and airflow', 'It is not a wind rating by itself'],
                            ['Coastal fasteners', 'Corrosion resistance at the anchors', 'It does not replace the host structure if the host is rotten'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Permits, setbacks, and the association',
            blocks: [
                { p: ['A new enclosure is a structure and is permitted under section 553.79. The code edition is the one in effect on the application date, through the ', { t: 'Florida Building Commission', href: FBC }, '. Setbacks from the pool to the cage and from the cage to the lot line are checked on the survey, not from a satellite photo. Pool barrier rules still apply. A cage can be part of the barrier only when it meets the barrier rules the inspector uses.'] },
                { p: ['HOA architectural review is separate from the building permit. Florida Statutes section 720.3035 is the architectural-control statute for many homeowners associations. The text is ', { t: 'section 720.3035', href: S720 }, '. Lakewood Ranch, Palmer Ranch, and a long list of Pinellas communities will want colors and heights before the county will be your only reviewer. The proposal says whether that packet is included.'] },
                { p: 'When the direct contract is over $5,000, the notice of commencement in section 713.135 is recorded and a copy is filed before the first inspection. You sign it. We record it and file the copy. Workmanship is warranted for two years. Screen and metal warranties follow the manufacturer papers. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
                { sources },
            ],
        },
        {
            h2: 'Measuring the deck before a beam is ordered',
            blocks: [
                { p: 'The cage is ordered from field dimensions, not from the pool builder original brochure. We measure to the existing deck edge, the house fascia, and any raised spa or sun shelf that the beam has to clear. A beam that lands in the only walking path around the water is a layout miss. The proposal shows the post locations on a simple plan the owner can stand on the deck and understand.' },
                { p: 'Existing deck pavers, a cool-deck coating, or a bare concrete slab each take a different anchor. Coring a paver without a plan for the footing below it leaves a loose post. If the deck has to be opened, the restoration of that paver or coating is a line. The paver patio page covers a new deck. This page assumes the deck is already there unless the proposal says otherwise.' },
                { p: 'A screen enclosure over a pool still has to let the pool equipment breathe and stay serviceable. Posts are kept off the equipment pad. A heater exhaust and a gas line are not boxed in. The pool contractor or the service company needs a door or a panel they can actually use. We coordinate that clearance before the footer is poured.' },
                { p: 'Doors in the cage, for people and for a lawn mower, are part of the frame order. A single door on the wrong side of the yard means walking the long way with chemicals and hoses. The proposal marks the door. Kick plates and closer hardware are named if the association or the owner wants them. They are not discovered at the punch list.' },
                { p: 'Gutters on the cage move a large amount of Florida rain. Where that water lands matters. A discharge onto a neighbor yard or onto the pool deck that then runs into the house sill is a grading problem. Downspout locations are on the plan. Tie-in to an existing yard drain is included only when the proposal says so.' },
                { p: 'Paint and fascia on the house at the attachment line are often disturbed. Patching that band so the cage does not leave a raw stripe is either in this scope or called out as the painting scope. Leaving it unstated is how the last day becomes an argument. We write it down.' },
                { p: 'Lead time on a custom cage is the reality after engineering, not a stock item in a yard. Permits and association review run while the shop builds, when those reviews do not change the engineering. If the association forces a lower eave, the engineering may have to be redone. That risk is discussed before the deposit on a waterfront lot with a strict board.' },
                { p: 'The finished cage is checked for square, for latches, for tears in the new mesh, and for anchors that are actually tight. A re-screen includes a walk of the frame for bent members the mesh was hiding. If we find one, we stop and write the repair instead of stretching new screen over a failed beam. That is the difference between a maintenance visit and a structure. On a pool that is also getting a new paver deck, the cage footings go in before the finished surface, so the anchors are not an afterthought cut through new pavers. A cage that also needs a new equipment screen or a relocated heater vent is drawn with those clearances, because a beam through a service door is not a detail to fix after the concrete cures.' },
            ],
        },
    ],
    quoteHeading: 'Get a cage price for this pool',
    quoteText: 'Tell us new frame or re-screen, and the city. We measure the deck and the anchors, then send a line-item proposal.',
    cta: 'Request a pool enclosure estimate',
    faqs: [
        { q: 'What is a pool enclosure?', a: 'An engineered screen structure over the pool and usually the deck. It is not a conditioned sunroom and it is not the pool shell.' },
        { q: 'Do you build the pool too?', a: 'A licensed pool specialty trade partner builds the shell and the bond. Brothers Remodelers coordinates that scope under CGC1542451 when it is in the same project. The cage page is the screen structure.' },
        { q: 'Is a re-screen a new cage?', a: 'No. Re-screening replaces mesh on a frame that is still sound. A bent beam or a failed anchor is a repair or a new frame, and the proposal says which.' },
        { q: 'What do 18/14 and 20/20 mean?', a: 'They are weave densities printed by the screen maker. Tighter mesh stops smaller insects and moves less air. The proposal names the mesh. The wind design is the engineering, not the weave number.' },
        { q: 'Why do coastal cages use different fasteners?', a: 'Salt air corrodes plain steel. The fastener and the anchor are specified for the exposure. Inland Pasco and a barrier-island lot are not the same hardware list.' },
        { q: 'Does a cage need a permit?', a: 'A new enclosure does. It is a structure. We confirm with the building department whether a re-screen of an existing frame needs a permit in that city.' },
        { q: 'Can the cage be the pool barrier?', a: 'Only if it meets the barrier rules the inspector applies. A pretty screen is not automatically a code barrier. The drawings say how the barrier is achieved.' },
        { q: 'Do HOAs review cages?', a: 'Often. That review is separate from the building permit. Section 720.3035 is the statute many associations use for architectural control.' },
        { q: 'Will you replace my house roof with the cage?', a: 'No. The cage has its own roof structure and a connection at the house. The house roof is outside this contract.' },
        { q: 'How is this different from a sunroom addition?', a: 'A sunroom is glazed conditioned space with a slab or footing detail for a room. The cost guide for that room is separate. This page is the screen cage.' },
        { q: 'Who engineers the wind load?', a: 'A design professional stamps the cage for the address. A catalog span chart is not a stamp for a waterfront lot.' },
        { q: 'Which counties do you cover?', a: 'Hillsborough, Pinellas, Pasco, Manatee, and Sarasota. The same license applies. The wind exposure changes with the lot.' },
        { q: 'What warranty covers the cage?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties on the screen and the metal system.' },
        { q: 'Can the cage be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'What should two cage bids both list?', a: 'Frame or re-screen, beam and gutter sizes, mesh, fastener type, footing or anchor detail, and whether HOA drawings are included.' },
    ],
    related: [
        { label: 'Pool cage cost', to: '/guides/pool-cage-cost-florida/' },
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
        { label: 'Florida room vs sunroom vs lanai', to: '/guides/florida-room-vs-sunroom-vs-lanai/' },
        { label: 'Pools', to: '/services/pools/' },
        { label: 'Inground pool cost', to: '/guides/inground-pool-cost-florida/' },
        { label: 'Paver patios', to: '/services/driveways/paver-patios/' },
        { label: 'Fencing', to: '/services/fencing/' },
    ],
};
