import { DATE, DBPR, FEMA_MSC, FBC, MANATEE, PASCO, SARASOTA_CO, byline } from './sources.js';

const sources = [
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
    { href: PASCO, label: 'Pasco County' },
    { href: MANATEE, label: 'Manatee County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
];

export const paverPage = {
    path: '/services/driveways/paver-patios/',
    kind: 'service',
    date: DATE,
    h1: 'Paver Patios & Pool Decks in Tampa Bay & Sarasota',
    metaTitle: 'Paver Patios & Pool Decks in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Paver patios and pool decks in Tampa Bay and Sarasota: sandy base, drainage, heat, HOA review, and flood-zone grade. Line-item proposal. CGC1542451.',
    serviceType: 'Paver patio installation',
    serviceName: 'Driveways',
    defaultCity: 'Sarasota County',
    image: '/images/stock/interlocking-pavers.webp',
    imageAlt: 'Close view of light gray interlocking concrete pavers with open joints',
    photo: '/images/stock/herringbone-pavers.webp',
    photoAlt: 'Herringbone pattern of gray concrete pavers seen from above',
    crumbs: [
        { label: 'Services', to: '/services' },
        { label: 'Driveways', to: '/services/driveways' },
        { label: 'Paver patios' },
    ],
    hero: 'Interlocking concrete pavers for patios and pool decks, built on a compacted base so Florida sand and summer rain do not settle the surface.',
    byline,
    bylineNote: 'There is no price per square foot on this page. A paver carton price ignores excavation, base rock, edge restraint, drainage, and the steps at the house. Those lines are the proposal after we see the yard.',
    answerHeading: 'What does a paver patio cost in Tampa Bay?',
    answer: 'The installed price is the line-item proposal, not a carton of pavers times the square footage. On sandy ground in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota the base is the job: excavation, compacted aggregate, edge restraint, and a slope that sends summer rain away from the house and the pool. The paver color is the last choice. Brothers Remodelers builds the patio under Florida license CGC1542451. A new pool shell, equipment, and bonding, when that work is in the same contract, is performed by a licensed pool specialty trade partner. The deck pavers are not a pool-construction license.',
    stats: [
        { num: 'Base first', label: 'Sand without compaction is why pavers settle' },
        { num: 'Slope', label: 'Surface water has to leave the patio and the pool coping' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
        { num: '2 years', label: 'Workmanship warranty on the installation' },
    ],
    sections: [
        {
            h2: 'What a paver patio is, and what it is not',
            blocks: [
                { p: 'A paver patio is individual concrete units set on a compacted aggregate base, with sand in the joints and a restraint at the edge so the field cannot walk outward. You can lift a unit later and reset it. That is the practical difference from a poured slab, which cracks as one sheet and is patched as one sheet.' },
                { p: 'Clay brick, quarry tile, travertine, and stamped concrete get sold under the same weekend word, patio. They are not the same assembly. Travertine is a stone that stays cooler underfoot and needs a different bed. Stamped concrete is colored and patterned concrete, and it still cracks where the slab wants to crack. A wood deck is a framed structure with footings, not a paver job.' },
                {
                    figure: {
                        src: '/images/stock/brick-patio.webp',
                        alt: 'Covered patio with square clay tiles, columns, and a metal roof',
                        caption: 'Clay tile under a cover. This is a different surface from interlocking concrete pavers, and it is not a Brothers Remodelers project. Photo: Alexander F Ungerer / Pexels.',
                    },
                },
                { p: ['Driveways in the same materials are the ', { t: 'driveways', to: '/services/driveways/' }, ' page. A screen enclosure or a lanai structure over the patio is ', { t: 'sunrooms and lanais', to: '/services/sunrooms-lanais/' }, '. The pool vessel itself is ', { t: 'pools', to: '/services/pools/' }, '.'] },
            ],
        },
        {
            h2: 'Sandy soil, summer rain, and why patios sink',
            blocks: [
                { p: 'The question we hear is whether pavers sink in Florida. They sink when the base was a thin layer of sand over loose soil, or when water is aimed under the edge. The native ground in much of this region is sand. Sand can be a fine bedding layer on top of a compacted base. Sand is a poor structural base by itself. The sequence is excavate to the depth the traffic needs, compact the subgrade, place and compact aggregate in lifts, then set a flat bedding layer, then the pavers, then joint sand, then the restraint.' },
                { p: 'A patio that only sees chairs can use a lighter base than a driveway that sees a truck. A pool deck that also takes a golf cart or a maintenance vehicle is closer to a driveway. We do not use one detail for every yard in Wesley Chapel, Brandon, and Siesta Key and call it standard.' },
                { p: 'Summer rain is measured in inches in an afternoon. The surface has to fall away from the house, away from the lanai track, and away from the pool so dirty water is not the first thing in the water. Low spots become birdbaths and then green film. If the yard is flat and the only way to drain is toward a neighbor, we say so before we sell a larger patio. A channel drain is a line item when the grade cannot do the work alone.' },
            ],
        },
        {
            h2: 'Pavers, stamped concrete, and stone around a pool',
            blocks: [
                {
                    table: {
                        caption: 'Patio surfaces compared for heat, slip, and repairs around Tampa Bay pools',
                        columns: ['Surface', 'Heat in full sun', 'If it cracks or settles', 'Best fit'],
                        rows: [
                            ['Concrete pavers', 'Color matters. Lighter units stay kinder at noon than a dark charcoal field', 'Lift and reset the units that moved. The rest of the patio stays', 'Most pool decks and patios on sand, if the base is real'],
                            ['Stamped concrete', 'A large slab holds heat. A light integral color helps', 'A crack runs through the pattern. Repair is a patch, not a single unit', 'A simple shape where you want one continuous surface'],
                            ['Travertine or other stone', 'Many light stones stay cooler than dark concrete. Wet stone can be slick if the finish is polished', 'Individual pieces can be replaced if the bed is still sound', 'A pool deck where bare feet are the point, after the finish is chosen for wet feet'],
                            ['Clay tile on a mortar bed', 'Tile can be hot or moderate depending on color', 'A cracked unit is a tile repair, and the bed is part of the repair', 'A covered lanai, not an open deck that floods'],
                        ],
                    },
                },
                { p: 'Bare feet decide the pool deck more than the street view does. We set a sample in the sun at your house when the choice is close, instead of trusting a showroom that is air-conditioned. A polished stone that looks right in a photo can be the wrong finish on a wet coping. Textured pavers and a honed stone are the conversation. We do not invent a slip-resistance number. The product data for the unit you pick is what goes in the file.' },
                { p: 'Saltwater pools and a screen cage change the metal, not the paver. Aluminum furniture and a cage fastener corrode. The paver itself does not rust. Efflorescence, the white salt that blooms on new concrete units, is a curing film that weathers. It is not a defect we paint over on day two. Dark pavers also show sunscreen and leaf tannin. Lighter blends hide more of that in a Sarasota or Bradenton yard.' },
            ],
        },
        {
            h2: 'Permits, HOA review, covers, and flood zones',
            blocks: [
                { p: 'An open paver patio on grade, with no roof, often does not need a building permit. The moment you add a solid cover, a screen enclosure, electric lighting, a gas fire feature, or a structure tied to the house, the building department is in the job. We confirm the rule for the parcel instead of quoting a countywide yes. Pasco, Manatee, and Sarasota do not share one form.' },
                { p: ['Some neighborhoods also limit how much of the lot can be hard surface, because rain has to soak somewhere. We do not invent an impervious percentage. If the lot is already tight, we ask the county or the city before we draw a patio that covers the remaining yard. Flood-zone lots add a grade question. Fill that changes how water leaves the lot, or that raises a patio against a house in a Special Flood Hazard Area, gets checked on the ', { t: 'FEMA map', href: FEMA_MSC }, ' before the first load of base rock. The ', { t: 'FEMA 50 percent guide', to: '/guides/fema-50-percent-rule/' }, ' is for work on the building. A patio is not automatically outside that conversation if it is part of a larger permitted project.'] },
                { p: ['Lakewood Ranch, Wesley Chapel, and many Brandon and Riverview subdivisions want an architectural review even when the county does not want a permit. We submit the layout, the color, and the setback they ask for, and we wait. A patio built the week before the board meets is how pavers get pulled up. County starting points include ', { t: 'Pasco', href: PASCO }, ', ', { t: 'Manatee', href: MANATEE }, ', and ', { t: 'Sarasota County', href: SARASOTA_CO }, '.'] },
            ],
        },
        {
            h2: 'What changes the price, including sealing',
            blocks: [
                { p: 'Square footage matters, and it is the least honest way to compare two bids. These are the lines that actually move.' },
                {
                    table: {
                        caption: 'What changes a paver patio price in Tampa Bay and Sarasota',
                        columns: ['Line', 'Why it is not free', 'When it grows'],
                        rows: [
                            ['Excavation and haul-off', 'The old soil or the old slab has to leave', 'A patio replacing a cracked concrete slab'],
                            ['Base depth and compaction', 'A foot-traffic patio and a vehicle pad are different sections', 'Pool decks that also take equipment'],
                            ['Edge restraint and borders', 'The field creeps without a locked edge', 'Curves, circles, and a soldier course'],
                            ['Drainage', 'A flat yard needs a drain or a longer slope', 'Houses where the lanai is the low point'],
                            ['Steps and retaining', 'A raised patio is structure, not just pavers', 'Older lots that fall toward a lake or a canal'],
                            ['Sealer', 'A film sealer is a maintenance coat, not the base', 'Only if you want color enhanced. It is optional and it has to be reapplied later'],
                        ],
                    },
                },
                { p: 'We do not publish a sealing calendar such as every year or every three years. The sealer manufacturer prints a recoat window, and a patio in full Sarasota sun loses film faster than one under a screen. Joint sand has to stay in the joints or ants and rain empty them. Polymeric sand is a specific product with a watering instruction. It is not magic, and it is a mess if it is activated wrong and left on the face of the paver. The proposal says whether polymeric sand is included.' },
                { p: 'DIY fails at the base and the edges, not at the pretty border. Renting a plate compactor and still skipping lifts is how a patio looks level in March and rocks by September. If you want to set a small walk and you understand compaction, that is your choice. A pool deck that has to meet a coping at a constant elevation is the job we are describing here.' },
            ],
        },
        {
            h2: 'How we build it, and who does the pool work',
            blocks: [
                { p: 'We lay out the patio with paint so you can see the size before anybody digs. Elevations are shot from the door track and the pool coping, not from a guess at the fence. Irrigation heads and shallow utilities get located. Then excavation, base, compaction, edge restraint, pavers, joint sand, and a wash-down. Furniture goes back when the surface is ready to walk. We do not publish a day count. A 200-square-foot pad and a wrapped pool deck with steps are not the same week.' },
                { p: 'The paver work is under CGC1542451. You can check that license on the DBPR record linked below. If the contract also includes a new pool or pool equipment, a licensed pool specialty trade partner performs that shell, the equipment, and the bonding. We coordinate the sequence so the deck is not finished before the equipment pad is located. We do not describe pool construction as general contractor work.' },
                { p: ['Electrical for a new fan, a kitchen outlet, or pool lighting is a licensed electrical specialty trade partner. Gas for a fire feature is a licensed plumbing or gas specialty trade partner. Those scopes are separate lines. Workmanship on the paver installation is warranted for two years. Paver units carry the manufacturer warranty against structural failure of the unit, which is not a warranty against a stain. Financing, when used, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval, as described on the ', { t: 'financing page', to: '/financing/' }, '.'] },
                {
                    figure: {
                        src: '/images/odessa-house.webp',
                        alt: 'Florida stucco house with a concrete walk and pines behind the roof',
                        caption: 'A Florida stucco house of the kind we work around. The walk in this photo is concrete, which is a different surface from a paver patio.',
                    },
                },
            ],
        },
        {
            h2: 'Screens, furniture, and the first year',
            blocks: [
                { p: 'A screen enclosure keeps leaves out and also traps heat. Pavers under a cage still need slope, because the cage does not stop a blowing rain. Posts for a future cage should be planned before the pavers go down so we are not coring a finished field. If the cage already exists, we work inside it and protect the screen. A new cage is the lanai page, with its own wind design and permit.' },
                { p: 'Wait to set heavy grill pads until the edge restraint has done its job and you have walked the slope in a rain. A furniture dent in bedding sand is rare. A planter that dams the slope is common. We mark the drain path so a future rug does not become a dam.' },
                { p: 'The first heavy rain is the inspection you can do yourself. Water should leave. Joints should still be full. If a low corner holds water against the house, call before you seal anything. Sealer on a badly sloped patio just makes the birdbath shiny.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a patio price for this yard',
    quoteText: 'Tell us the city, whether a pool is already there, and whether a screen cage is part of the wish. We measure the grade, then send the line-item proposal.',
    cta: 'Request a patio estimate',
    faqs: [
        { q: 'How much does a paver patio cost per square foot in Florida?', a: 'A per-square-foot advertisement would hide the base. The paver itself is one line. Excavation, base, edge restraint, drainage, and steps are the lines that change a Tampa Bay or Sarasota total. Two bids with the same paver name and different base depths are not the same patio. The proposal is the price.' },
        { q: 'Do pavers sink in Florida sand?', a: 'They sink when the structural base was skipped and the units sit on loose sand, or when water washes the base out at an unrestrained edge. A compacted aggregate base on compacted subgrade is how a patio stays put through a rainy season. The bedding sand on top of that base is not the base.' },
        { q: 'Pavers or stamped concrete for a pool deck?', a: 'Pavers can be lifted and reset if one area settles, and a light color stays more comfortable in the sun. Stamped concrete is one slab with a pattern, and a crack is a patch through that pattern. Bare-foot heat and a wet finish decide it at your pool, not on a sample board indoors.' },
        { q: 'Are pavers cooler than concrete?', a: 'Color and shade do more than the word paver. A light paver in shade under a screen is kinder at noon than a dark paver in full sun. We set samples outside at the house when the deck is for bare feet. We do not claim every paver is cool.' },
        { q: 'Do I need a permit for a paver patio?', a: 'An on-grade patio with no roof often does not. A cover, a screen enclosure, electric, gas, or a structure attached to the house usually does. HOA review is separate and can apply even when the county does not want a permit. We check the parcel.' },
        { q: 'Will an HOA stop a paver patio?', a: 'Many associations in Lakewood Ranch, Wesley Chapel, and similar planned communities review color, setback, and drainage before you start. We submit what they ask for and wait for the answer. Building first is how a finished patio gets rejected.' },
        { q: 'Can you pave around an existing pool?', a: 'Yes. The coping elevation and the deck slope are the layout. We do not bury the weep or pitch dirty water into the pool. If the contract also rebuilds the pool shell or the equipment, a licensed pool specialty trade partner does that work. The pavers are the hardscape.' },
        { q: 'How do you keep the patio from flooding the house?', a: 'The surface falls away from the door track and the wall. If the yard is too flat, a drain is part of the scope. We do not set a patio that makes the lanai the low point and call it a style choice.' },
        { q: 'What about flood zones and fill?', a: 'If the lot is in a Special Flood Hazard Area, we look at the FEMA map before we add fill or raise a patio against the house. Changing grade so water sheds onto a neighbor is not a detail we hide in the base rock. The map is for that parcel.' },
        { q: 'How often should pavers be sealed?', a: 'Only if you choose a sealer, and then on the interval that sealer manufacturer prints. Sun under an open Sarasota sky wears film faster than a screened lanai. Sealer is not a substitute for joint sand. We do not sell a universal annual sealing date.' },
        { q: 'What is polymeric sand?', a: 'Joint sand with a binder that sets after it is watered. It resists washout better than plain sand when it is installed clean. If the residue is left on the paver face, it hazes. The proposal says whether it is in the job.' },
        { q: 'Can I install a paver patio myself?', a: 'A small walk is a reasonable DIY if you compact in lifts and lock the edges. A pool deck that has to hit a coping elevation, or a patio that has to drain a flat lot, is where DIY patios start to rock and hold water. The base is the skill, not the pattern.' },
        { q: 'How long does it take to build a paver patio?', a: 'The schedule follows the area, the access for the base trucks, the HOA wait, and whether an old slab has to come out. We write it after the site visit. A furniture pad and a full pool surround are not the same duration.' },
        { q: 'What warranty covers the patio?', a: 'Two years on workmanship under CGC1542451. The paver manufacturer warranty covers the unit against defects in the paver, not stains, not a skipped base, and not a sealer you add later. Both documents are part of closeout.' },
        { q: 'Do you finance patios?', a: 'Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. It pays the proposal. It does not change the base section or the drainage.' },
    ],
    related: [
        { label: 'Driveways', to: '/services/driveways/' },
        { label: 'Driveway cost', to: '/guides/driveway-cost-florida/' },
        { label: 'Pools', to: '/services/pools/' },
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
        { label: 'Concrete and foundations', to: '/services/concrete-foundations/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Financing', to: '/financing/' },
    ],
};
