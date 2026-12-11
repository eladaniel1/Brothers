import { DATE, DBPR, S720, SARASOTA_CITY, SARASOTA_CO, byline } from '../batch5/sources.js';

const sources = [
    { href: SARASOTA_CITY, label: 'City of Sarasota' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: S720, label: 'Florida Statutes section 720.3035' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const refacingSarasotaPage = {
    path: '/services/cabinet-refacing/sarasota/',
    kind: 'city',
    date: DATE,
    h1: 'Cabinet Refacing in Sarasota, FL',
    metaTitle: 'Cabinet Refacing in Sarasota, FL | Brothers Remodelers',
    metaDescription: 'Cabinet refacing in Sarasota for humid coastal kitchens. New doors on sound boxes. Soft boxes are replaced. License CGC1542451.',
    serviceType: 'Cabinet refacing',
    serviceName: 'Cabinet refacing',
    defaultCity: 'Sarasota County',
    image: '/images/kitchen.webp',
    imageAlt: 'Kitchen with cabinet doors and a light counter',
    photo: '/images/project-kitchen-sink.webp',
    photoAlt: 'A kitchen sink run, the wet zone where cabinet boxes fail first',
    crumbs: [
        { label: 'Cabinet refacing', to: '/services/cabinet-refacing' },
        { label: 'Sarasota' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Can Sarasota kitchen cabinets be refaced?',
    answer: 'Cabinet refacing in Sarasota keeps boxes that are still square and dry, and replaces the doors, drawer fronts, and hardware. Brothers Remodelers does that work under CGC1542451. Soft or swollen boxes are a new-box installation, not a reface. The written proposal after we open the sink base is the price.',
    stats: [
        { num: 'Doors only', label: 'Refacing when the boxes pass a moisture and square check' },
        { num: 'Sink base', label: 'The first place Gulf humidity shows up in a kitchen' },
        { num: 'HOA', label: 'Condo and association rules are separate from a building permit' },
        { num: '2 years', label: 'Workmanship warranty on the refacing' },
    ],
    sections: [
        {
            h2: 'Humidity decides whether a box can stay',
            blocks: [
                { p: ['The parent service is ', { t: 'cabinet refacing', to: '/services/cabinet-refacing/' }, '. A Sarasota kitchen, especially on Siesta Key or Lido, holds more moisture than an inland cabinet showroom. Steam from the dishwasher, splash at the sink, and a house that stays closed in August soften particleboard long before the doors look tired. We open the sink base and the dishwasher end before we promise a reface. If the bottom rail is soft, that run is ', { t: 'cabinet installation', to: '/services/kitchen-remodeling/cabinet-installation/' }, ', which sets new boxes.'] },
                { p: 'Thermofoil doors peel when heat and humidity get under the film, often at the dishwasher and the range. A peel is not a paint touch-up. Rigid thermofoil, solid wood, and rigid veneer over a stable core are different replacement doors. The proposal names the door material. A foil door that is already bubbling is replaced, not glued back down.' },
                { p: 'Painted refacing can be right when the boxes are sound and the owner wants a new color without a new layout. Doors come off, boxes are cleaned and primed for that coating, and new doors are finished in the shop or sprayed so the edges match the faces. A brush coat in place on doors that stay hung is a different, lesser scope, and we do not sell it as a factory reface.' },
            ],
        },
        {
            h2: 'Siesta Key, Palmer Ranch, and Lakewood Ranch',
            blocks: [
                { p: ['Inside the City of Sarasota, a door-only reface is usually not a building permit. Moving the sink, the gas range, or a wall is. Unincorporated areas, including much of Palmer Ranch, are ', { t: 'Sarasota County', href: SARASOTA_CO }, '. The city site is ', { t: 'sarasotafl.gov', href: SARASOTA_CITY }, '. Lakewood Ranch lots sit in Sarasota County or Manatee County. The parcel, not the community name, picks the building department.'] },
                { p: ['Condos and associations add rules that are not the building permit. Work hours, elevator pads, and whether a new door style changes a kitchen visible from a shared hall can all be board items. Florida Statutes section 720.3035 covers architectural control for many homeowners associations. The text is ', { t: 'section 720.3035', href: S720 }, '. A high-rise on the bay may also have its own alteration form. We file what that building requires before doors are ordered.'] },
                { p: 'Coastal hardware corrodes. Hinges and pulls specified for an inland Palmer Ranch kitchen can pit on Siesta Key if they are the wrong metal. The proposal names the hardware. Soft-close slides are a separate line. A reface that reuses tired hinges to save a few dollars shows up as sagging doors within a season.' },
                {
                    table: {
                        caption: 'Reface or replace, for a Sarasota kitchen',
                        columns: ['What we find', 'Reface', 'New boxes'],
                        rows: [
                            ['Square, dry plywood or solid boxes', 'Yes, new doors and fronts', 'Only if the layout changes'],
                            ['Soft sink base or swollen end panel', 'No on that run', 'Yes, at least that run'],
                            ['Peeling thermofoil, sound boxes', 'New rigid doors', 'Not required by the peel alone'],
                            ['New island or a moved sink', 'Doors will not make the layout', 'Installation page, with plumbing'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Counters, layout, and the order of work',
            blocks: [
                { p: 'A reface can keep the countertop when the boxes stay and the overhang still works. A new stone top is templated after the doors and any filler are final, using the countertop installation sequence. Templating before the new doors are hung is how a sink cut lands wrong. If the owner wants a new layout, this page stops and the installation page starts.' },
                { p: 'Existing appliances are measured. A panel-ready dishwasher needs a panel that matches the new doors, and that panel is a line. A refrigerator that is deeper than the old cabinet run needs a filler plan, not a door that will not close. We freeze those sizes before the shop cuts.' },
                { p: 'Workmanship is warranted for two years under CGC1542451. Door and finish warranties are the manufacturer papers in the closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. You can read the license on the DBPR record below. The service area is the five counties, and this page is written for Sarasota humidity and associations.' },
                { sources },
            ],
        },
        {
            h2: 'What the measure records',
            blocks: [
                { p: 'We record box material, door style, hinge type, and which cabinets are wet. A photo of the closed doors is not the measure. The sink base, the lazy susan, and the drawer next to the dishwasher are opened. If a box is out of square but still dry, fillers and a careful door size can still reface it. If it is soft, it is marked for replacement before a door order is placed.' },
                { p: 'Condo access is part of the price on bayfront and downtown buildings. Elevator reservations, floor protection, and the time of day the association allows work are written in the schedule. A ground-floor house in Palmer Ranch does not carry that line. Mixing those two logistics numbers is how a reface bid looks cheap and then slips.' },
                { p: 'Color is chosen from a real sample on the existing box, in Sarasota daylight, not from a screen. Coastal light washes out a white that looked warm in the showroom. If an association must approve a door style visible from outside, that approval is in hand before the finish is locked. Interior-only door changes usually stay with the owner.' },
            ],
        },
        {
            h2: 'Finish, hinges, and a kitchen you can use',
            blocks: [
                { p: 'Door styles are shaker, slab, or a raised panel the shop can actually build in a stable core. A style that needs a thick frame may not fit a narrow existing opening beside the refrigerator. We check the clearances before the order. Glass inserts, if any, are tempered where the door is low enough to be a hazard, and the proposal says so.' },
                { p: 'Hinges are new, adjustable, and matched as a set. Mixing old hinges with new doors is how a run looks wavy. Drawer boxes that are sound can keep their function with new slides and a new front. A drawer box that is swollen is replaced even when the door above it is only being refaced. The line items show that split.' },
                { p: 'The toe kick and the light rail are finished so the run does not end in raw particleboard. Under-cabinet lighting, if added, is a licensed electrical specialty trade partner and a separate line. The wire is in the scope before the doors go back on, so the finished reface is not opened again for a forgotten circuit.' },
                { p: 'A Sarasota kitchen that stays in use needs a plan for dishes and a temporary cook surface. Door-off days are shorter than a full demolition. We protect counters that are staying and floors that are not part of the work. Condo rules on quiet hours are on the schedule when they exist.' },
                { p: 'At the end, doors align across the run, reveals are even, and the sink base still feels solid. Touch-up is done in the finish that was ordered. The closeout lists the door style, the color, and the hardware so a later chip can be matched. Two years of workmanship covers the hanging and the prep. The door manufacturer covers the finish according to its own sheet.' },
                { p: 'A Siesta Key condo and a Lakewood Ranch house do not share a lead time even when the door style is the same. Elevator reservations, floor protection, and quiet hours are lines on the condo. The Ranch job is a driveway and a normal workday, plus an association only if the new door style is visible from outside. Interior door changes usually stay with the owner. We keep those logistics apart so a mainland price is not quietly carrying an island access day, and an island price is not missing one. The boxes, the finish, and the hardware are still the same specification either way. A filler next to the refrigerator is measured twice, once with the door open and once closed, so the new door does not hit the handle. That check is part of the measure, not a punch-list surprise after the shop has already cut the slab door.' },
            ],
        },
    ],
    quoteHeading: 'Get a Sarasota refacing price',
    quoteText: 'Tell us the community and whether the sink base is soft. We open the boxes and send a line-item proposal that says reface, replace, or both.',
    cta: 'Request a cabinet estimate',
    faqs: [
        { q: 'Do you reface cabinets in Sarasota?', a: 'Yes, under CGC1542451, in the city and in Sarasota County, including Siesta Key, Palmer Ranch, and Lakewood Ranch lots. Soft boxes are replaced instead of refaced.' },
        { q: 'Is refacing the same as new cabinets?', a: 'No. Refacing keeps sound boxes. New boxes are the cabinet installation page. The measure decides which runs stay.' },
        { q: 'Why do thermofoil doors peel here?', a: 'Heat and humidity lift the film, often beside the dishwasher or the range. A bubbling door is replaced with a rigid door. It is not glued back.' },
        { q: 'Can you paint the old doors instead?', a: 'Only when the doors and boxes are sound and the coating is specified for that surface. Peeling foil is not a paint candidate.' },
        { q: 'Do condos allow refacing?', a: 'Most allow interior door changes. Elevator rules, hours, and any visible exterior change are the association packet. We follow that packet.' },
        { q: 'Does Lakewood Ranch use one building department?', a: 'No. The lot is in Sarasota County or Manatee County. A door-only reface often needs no building permit. A moved sink does, at the county of the parcel.' },
        { q: 'Is a building permit required?', a: 'A same-layout door replacement usually is not. Moving plumbing, gas, or a wall is. The city or the county of the parcel reviews that change.' },
        { q: 'Will you replace just the sink base?', a: 'Yes. That run can be new boxes while the dry runs are refaced. The proposal splits the two so you are not sold a whole kitchen for one wet box.' },
        { q: 'When are counters templated?', a: 'After the doors and fillers are final, if the top is being replaced. An existing top can stay when the boxes and the overhang still work.' },
        { q: 'What hardware survives salt air?', a: 'The proposal names hinges and pulls suited to the exposure. Reusing corroded hinges is not part of a coastal reface.' },
        { q: 'How long is the kitchen down?', a: 'Doors off, boxes prepped, and new doors hung is shorter than a full box replacement. The schedule is written after the measure, including any condo access rules.' },
        { q: 'What warranty covers the doors?', a: 'Two years on workmanship, plus the manufacturer warranty on the doors and the finish, both in the closeout.' },
        { q: 'Can the reface be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'Do you reface bathrooms too?', a: 'Vanity boxes that are sound can be refaced. A wet, swollen vanity is a replacement. The same moisture test applies.' },
        { q: 'Where is the Tampa refacing page?', a: 'Cabinet refacing in Tampa is a separate page. The method is the same. This page is written for Sarasota humidity and associations.' },
    ],
    related: [
        { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
        { label: 'Cabinet installation', to: '/services/kitchen-remodeling/cabinet-installation/' },
        { label: 'Cabinet refacing in Tampa', to: '/services/cabinet-refacing/tampa/' },
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
        { label: 'Countertop installation', to: '/services/kitchen-remodeling/countertop-installation/' },
        { label: 'Painters in Sarasota', to: '/services/painting/sarasota/' },
    ],
};
