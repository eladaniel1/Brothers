import { DATE, DBPR, FBC, HILLS, S553_79, SARASOTA_CO, TAMPA, byline } from './sources.js';

const sources = [
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const cabinetPage = {
    path: '/services/kitchen-remodeling/cabinet-installation/',
    kind: 'service',
    date: DATE,
    h1: 'Cabinet Installation in Tampa Bay & Sarasota',
    metaTitle: 'Cabinet Installation in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'New cabinet installation in Tampa Bay and Sarasota: stock, semi-custom, and custom boxes, leveled and blocked. Distinct from refacing. CGC1542451.',
    serviceType: 'Cabinet installation',
    serviceName: 'Kitchen Remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/kitchen.webp',
    imageAlt: 'Kitchen with cabinet runs, a counter, and a window',
    photo: '/images/project-kitchen-island.webp',
    photoAlt: 'Kitchen island cabinet base before a stone top would be templated',
    crumbs: [
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling' },
        { label: 'Cabinet installation' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'What is cabinet installation, as distinct from refacing?',
    answer: 'Cabinet installation in Tampa Bay and Sarasota means new boxes, stock, semi-custom, or custom, set level on walls checked for moisture. Brothers Remodelers installs those boxes under CGC1542451. Refacing keeps the old boxes and is a different page. The written proposal after the layout is measured is the price.',
    stats: [
        { num: 'New boxes', label: 'This page is installation, not door replacement on old boxes' },
        { num: 'Level first', label: 'Walls and floors are checked before the first box is hung' },
        { num: 'Then stone', label: 'Counters are templated after the boxes are set' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'New boxes, not a new door on an old box',
            blocks: [
                { p: ['This page is the installation of new cabinet boxes. ', { t: 'Cabinet refacing', to: '/services/cabinet-refacing/' }, ' keeps boxes that are still square and replaces the doors and drawer fronts. If a box is swollen, out of square, or soft at the sink, refacing paints over a problem. Installation removes that box. The parent service is ', { t: 'kitchen remodeling', to: '/services/kitchen-remodeling/' }, '.'] },
                { p: 'A Tampa or Sarasota kitchen from the 1980s or 1990s often has particleboard boxes that have taken splash water at the sink and steam at the dishwasher. The toe kick tells the story before the doors do. If the bottom rail is soft, the box is done. New plywood or a properly built MDF box, sealed at the cuts, is the replacement. The proposal names the box material in writing.' },
                { p: 'Layout changes are part of installation and almost never part of refacing. Moving a sink, adding an island, or turning a corner from a blind base to a drawer stack means new boxes and usually new plumbing and electrical rough. Those trades are licensed specialty trade partners. Brothers Remodelers sequences them under CGC1542451.' },
            ],
        },
        {
            h2: 'Stock, semi-custom, and custom in Gulf humidity',
            blocks: [
                { p: 'Stock boxes come in fixed sizes. They are the fastest path when the walls are already close to those sizes and the appliance openings match. Fillers and scribe moldings hide the gaps. A stock box that is forced into a wall that is out of plumb shows the gap at the ceiling and at the tile backsplash later.' },
                { p: 'Semi-custom boxes keep a factory process and allow more sizes, interiors, and finishes. That is the usual middle path for a full kitchen in these counties. Custom boxes are built to the measured wall, including the out-of-square corner a block house grew into. Custom costs more time because the shop is waiting on field dimensions, not a catalog page.' },
                { p: 'Humidity is the material test. Plywood boxes resist sag better at the sink if the edges are sealed. MDF paints smoothly and is a sound door and panel material when it stays dry. Raw MDF at a dishwasher end panel will swell. The proposal says where plywood is required and where painted MDF is acceptable. A coastal house in Pinellas or on Siesta Key gets the same rule, only with more attention to the wet wall.' },
                {
                    table: {
                        caption: 'Cabinet box choices for a Tampa Bay or Sarasota kitchen',
                        columns: ['Path', 'When it fits', 'Humidity note', 'What is measured first'],
                        rows: [
                            ['Stock', 'Walls and appliances match catalog sizes', 'Seal every cut near water', 'Fillers and the finished ceiling height'],
                            ['Semi-custom', 'A full kitchen that needs options without a full shop build', 'Name plywood at the sink base', 'The appliance list and the corner'],
                            ['Custom', 'Walls are out of square or the layout is specific', 'Shop drawings follow field dimensions', 'Plumb, level, and the high spot in the floor'],
                            ['Reface instead', 'Boxes are square, dry, and worth keeping', 'Not this page', 'Door size only, on the refacing page'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Walls, blocking, and a level line',
            blocks: [
                { p: 'Florida block walls are not automatically plumb, and a slab is not automatically level. The install starts with a level line, a recorded high spot in the floor, and blocking where an upper cabinet or a hood will hang. Upper cabinets hung on drywall alone, without blocking, are how a loaded cabinet pulls off a wall.' },
                { p: 'The first base cabinet is set to the high spot so the run does not rock. Shims are glued or captured so they cannot creep. A laser line is only as good as the note that says which corner was high. The countertop shop will template this run later. A box that is out of level becomes a stone seam that does not close.' },
                { p: ['Counters are a later trade and a separate page: ', { t: 'countertop installation', to: '/services/kitchen-remodeling/countertop-installation/' }, '. Templating happens after the boxes are set and fastened, not from a drawing alone. A sink base that is still going to move should not be templated.'] },
            ],
        },
        {
            h2: 'Permits, appliances, and the order of work',
            blocks: [
                { p: ['Replacing boxes in the same footprint, with no plumbing or electrical move, is often not a building-permit project by itself. Moving a sink, a gas range, or a wall is. Florida Statutes section 553.79 is the permit statute. The city or county that owns the parcel reviews the change. City of Tampa and unincorporated Hillsborough are different desks, as are the City of Sarasota and ', { t: 'Sarasota County', href: SARASOTA_CO }, '. Confirm the parcel before you assume ', { t: 'tampa.gov', href: TAMPA }, ' is the reviewer.'] },
                { p: 'Appliances are measured from the specification sheet, not from the old hole. A refrigerator that needs a deeper cabinet, a panel-ready dishwasher, and a hood that needs a dedicated circuit all change the box order. Those decisions are frozen before the shop cuts. A change after the boxes arrive is a written change order.' },
                { p: 'Workmanship is warranted for two years. Manufacturer warranties on the boxes and finishes are in the closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. You can read the contractor license on the DBPR record linked below.' },
                { sources },
            ],
        },
        {
            h2: 'Hardware, delivery, and the punch list',
            blocks: [
                { p: 'Boxes arrive in a truck, not in a photograph. The driveway, the turn into the kitchen, and a second-floor condo elevator all change how the crew carries a pantry. A South Tampa or downtown Sarasota condo may require a reservation and floor protection. That logistics line belongs in the proposal when the path is not a ground-floor garage. A box that does not fit the elevator is a shop problem discovered too late if nobody measured the cab.' },
                { p: 'Hardware is not a mystery bag at the end. Hinges, soft-close slides, and pulls are specified with the box. A pull that lands on a stile the door does not have is a reorder. We set the hardware so doors align across a run, including the filler at the refrigerator. Interior accessories, a trash pull-out, and a spice rack are lines, not favors added on install day.' },
                { p: 'The dishwasher end panel and the sink base see the most water. Those panels are the ones that must be a material that can get wet at the edge. A decorative end panel on a dry wall can be the painted panel the finish schedule wants. The proposal does not use one panel type for every end in the kitchen.' },
                { p: 'Crown, light rail, and a finished toe kick are what make a run look complete in a house with 8-foot ceilings or with a soffit that is not straight. Scribing to a wavy block wall takes time. That time is in the labor line. A bid that assumes every wall is plumb will lose the day on a 1960s block house in Pinellas or Seminole Heights.' },
                { p: 'The punch list is doors that align, drawers that close, and no screw head proud of a finished end. Touch-up finish is included where the shop finish allows it. A chip in a thermofoil door is often a door replacement, not a marker. The closeout photos show the level line and the fastening at the uppers so a later owner can see what was blocked.' },
                { p: 'If the kitchen is part of a whole-home remodel, the cabinet day is scheduled after the rough inspections and after the drywall in that room is finished enough to fasten to. Setting boxes in a room that is still open to studs, then asking the drywall crew to work around them, tears up the install. The Tampa whole-home page describes that sequence when the house is more than one room.' },
            ],
        },
    ],
    quoteHeading: 'Get a price for new cabinet boxes',
    quoteText: 'Tell us the city and whether the sink and the appliances stay put. We measure the walls and send a line-item proposal that names stock, semi-custom, or custom.',
    cta: 'Request a kitchen estimate',
    faqs: [
        { q: 'Is cabinet installation the same as refacing?', a: 'No. Installation sets new boxes. Refacing keeps sound boxes and replaces doors and drawer fronts. Soft or swollen boxes are an installation, and that scope is this page.' },
        { q: 'Which box material holds up in Florida humidity?', a: 'Plywood at wet locations, with cuts sealed, is the usual specification. Painted MDF can be right for doors and dry panels. The proposal names where each one is used.' },
        { q: 'Do you install stock cabinets?', a: 'Yes, when the wall and the appliances fit the catalog sizes. Fillers and scribes are part of that price, not a surprise at the end.' },
        { q: 'When is custom worth it?', a: 'When the walls are out of square, the ceiling height is specific, or the layout is not a catalog run. The shop waits on field dimensions.' },
        { q: 'Do you move the sink as part of installation?', a: 'If the layout changes, yes. A licensed plumbing specialty trade partner relocates the drain and the supply. That work is its own line on the proposal.' },
        { q: 'Who does the electrical for under-cabinet lights?', a: 'A licensed electrical specialty trade partner. Brothers Remodelers coordinates the rough and the trim under CGC1542451.' },
        { q: 'When are the counters templated?', a: 'After the boxes are set, level, and fastened. Templating from a plan before the boxes are in is how seams miss.' },
        { q: 'Do I need a permit to replace cabinets?', a: 'A same-layout box swap with no system changes often does not. Moving plumbing, gas, or a wall does. The parcel decides which building department reviews it.' },
        { q: 'How do you handle an out-of-level slab?', a: 'The high spot is recorded and the bases are set to it. Shims are captured. The counter is then templated to that plane.' },
        { q: 'Can an island be added?', a: 'Yes when the floor can take the load and the walkways still work. Power or a sink in the island is a rough-in, not a cabinet-only task.' },
        { q: 'How long is the kitchen out of use?', a: 'A box replacement in the same footprint is shorter than a layout change that includes rough plumbing. The schedule is written after the measure.' },
        { q: 'What warranty covers the installation?', a: 'Two years on workmanship under CGC1542451, plus the manufacturer warranty on the boxes and the finish, both in the closeout.' },
        { q: 'Can the job be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The proposal is still the price.' },
        { q: 'Do you install cabinets in Sarasota and Tampa only?', a: 'The service area is Hillsborough, Pinellas, Pasco, Manatee, and Sarasota counties. The same level-and-block sequence is used in each.' },
        { q: 'Where do I read about counters?', a: 'On the countertop installation page. Stone, quartz, and the template happen after these boxes are set.' },
    ],
    related: [
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
        { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
        { label: 'Countertop installation', to: '/services/kitchen-remodeling/countertop-installation/' },
        { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
        { label: 'Cabinet refacing in Tampa', to: '/services/cabinet-refacing/tampa/' },
        { label: 'Financing', to: '/financing/' },
    ],
};
