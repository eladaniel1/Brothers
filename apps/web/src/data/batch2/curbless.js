import {
    ACCESS,
    ACCESS_GUIDE,
    CVV,
    DATE,
    DBPR,
    FBC,
    HILLS,
    PINELLAS,
    SARASOTA_CO,
    TAMPA,
    byline,
} from './sources.js';

const sources = [
    { href: ACCESS, label: 'U.S. Access Board, ADA Chapter 6, shower compartments' },
    { href: ACCESS_GUIDE, label: 'U.S. Access Board, bathing rooms guide' },
    { href: CVV, label: '2025 Cost vs. Value Report, Sarasota market, Journal of Light Construction' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: PINELLAS, label: 'Pinellas County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
];

export const curblessPage = {
    path: '/services/bathroom-remodeling/curbless-roll-in-showers/',
    kind: 'service',
    date: DATE,
    h1: 'Curbless & Roll-In Showers in Tampa Bay & Sarasota',
    metaTitle: 'Curbless & Roll-In Showers in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Zero-threshold roll-in showers on Tampa Bay slabs: recess or ramp, linear drains, waterproofing, and grab-bar blocking. CGC1542451.',
    serviceType: 'Curbless roll-in shower',
    serviceName: 'Bathroom Remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/walk-in-shower.webp',
    imageAlt: 'Tiled walk-in shower with a glass enclosure',
    photo: '/images/project-bath.webp',
    photoAlt: 'Bathroom with a tiled shower opening',
    crumbs: [
        { label: 'Services', to: '/services' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling' },
        { label: 'Curbless and roll-in showers' },
    ],
    hero: 'A zero-threshold shower a wheelchair can enter, built on a Florida slab by recessing the pan or by ramping the room, with the membrane and the blocking done before tile.',
    byline,
    bylineNote: 'This page is only the zero-threshold shower. A walk-in that still has a curb, including a low curb, is a different page. We do not publish a flat price. The proposal after we see the slab is the price.',
    answerHeading: 'Can a Florida slab take a curbless roll-in shower?',
    answer: 'Often yes, and only after the slab is identified. A roll-in shower is a zero-threshold compartment. The bathroom floor and the shower floor meet, so a wheelchair or a shower chair does not have to climb a dam. On the concrete slabs under houses in Tampa, St. Petersburg, Clearwater, Brandon, Wesley Chapel, Bradenton, and Sarasota, that usually means recessing the shower floor and sloping it to a linear drain, or building a ramp in a room long enough to hold the ramp without landing in the doorway. A curb that is merely shorter is a walk-in shower, not this scope. The membrane runs continuous under the tile and up the walls. Grab-bar blocking goes in while the walls are open. Brothers Remodelers coordinates the project under CGC1542451. A licensed plumbing specialty trade partner sets the drain and the valve. The workmanship warranty is two years.',
    stats: [
        { num: '30 by 60', label: 'Minimum clear inches for a standard roll-in in the ADA Standards' },
        { num: 'No curb', label: 'The entry this page is about, not a low dam' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
        { num: '2 years', label: 'Workmanship warranty on the installation' },
    ],
    sections: [
        {
            h2: 'How this differs from a walk-in shower',
            blocks: [
                { p: ['A walk-in shower is any shower you step into instead of climbing a tub wall. It can keep a curb. The page for that broader job, including a low curb when the floor cannot disappear, is ', { t: 'walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/' }, '. This page is the narrower job: no dam at all, planned so a wheelchair can roll in, on a slab-on-grade house in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota. If the structure cannot lose the curb, we say so at the visit and we price the walk-in that can be built. We do not call a four-inch curb a roll-in.'] },
                { p: 'Aging in place is the reason most people ask. A parent is staying in the Largo house. A couple in a Lakewood Ranch villa wants one bath they can still use if a knee fails. A zero threshold helps only if the rest of the path works: the bathroom door is wide enough, the toilet is not in the ramp, and there is a place to turn. We measure that path. A beautiful pan that traps the chair against the vanity is not the result.' },
                { p: ['The parent bathroom service is ', { t: 'bathroom remodeling', to: '/services/bathroom-remodeling/' }, '. A tub that is leaving, when a curb will remain, is the ', { t: 'tub-to-shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' }, '. A bathing fixture with a door, when a shower is not what you want, is ', { t: 'walk-in tubs', to: '/services/bathroom-remodeling/walk-in-tubs/' }, '.'] },
            ],
        },
        {
            h2: 'Recessing the slab versus ramping the room',
            blocks: [
                { p: 'Two geometries remove a curb. They are not interchangeable, and the proposal names which one the house can take.' },
                {
                    table: {
                        caption: 'Zero-threshold approaches on a concrete slab in Tampa Bay and Sarasota',
                        columns: ['Approach', 'What has to be true', 'Where it fails', 'What we verify first'],
                        rows: [
                            ['Recessed pan', 'The slab can be lowered in the shower footprint and sloped to the drain', 'Post-tension cables, a beam, or a drain that cannot reach the new low point', 'Whether the slab is conventional or post-tensioned, before any saw'],
                            ['Ramp in the room', 'The bathroom is long enough that the ramp ends before the door and the toilet', 'A small hall bath where the ramp would land under the lavatory', 'A measured profile from the doorway to the back wall'],
                            ['Linear drain at the entry', 'The wet area starts at the threshold and the slope runs back or to the drain body', 'A drain placed where the chair wheels drop into a trench', 'The drain the membrane system lists, and the slope that sheet prints'],
                            ['Kept curb', 'The slab cannot be cut and the room cannot hold a ramp', 'Calling it curbless on the invoice', 'We move the scope to the walk-in shower page and price the curb height'],
                        ],
                    },
                },
                { p: 'A conventional slab can often be sawn and chipped down inside the shower, then rebuilt to the slope. A post-tensioned slab has steel cables under tension. Cutting one is a structural event, not a tile detail. We identify the slab before anyone brings a saw. If the drawings are gone, which is common on a 1980s house in Brandon or a 1970s house in south Tampa, we do not guess. The plumbing specialty trade partner sets the new drain at the elevation the recess requires. The old trap location rarely matches a linear drain at the entry, so the underground piping is part of the scope, not a surprise after demo.' },
                { p: 'A ramp keeps the structure and spends the floor. It only works when the rise is short and the run is long enough that a chair can use it and a person on foot does not trip. We draw the ramp on the measured room. If it collides with the door swing or the toilet, the ramp is the wrong tool. Combining a shallow recess with a short ramp is sometimes the buildable version. It is still written as a slope you can see, not as a promise of a perfectly flat bathroom.' },
            ],
        },
        {
            h2: 'Linear drains, slope, and the membrane',
            blocks: [
                { p: 'Water on a curbless floor will go wherever the slope tells it. The waterproofing system we use prints the slope it requires to its drain. We build that slope. We do not flatten it so the tile looks more even and then hope the grout holds the water. A linear drain at the entry is the usual way to keep the bathroom side of the threshold as the high point, so splash stays in the wet area. A linear drain on the back wall needs the whole pan to fall that direction, which means a deeper recess at the back. A round center drain needs slope from four sides and is a poor partner for large tile.' },
                { p: 'The membrane is one sheet of logic, even when it is a liquid or a sheet product. It runs under the tile, up the walls to the height the system requires, into the niches, and tight to the drain flange the manufacturer lists. It does not stop at the line where a curb used to be. That stop is how curbless showers leak. The old curb was the dam. Remove the dam and leave the old waterproofing edge, and the water you invited onto the bathroom floor finds the edge. We flood-test or inspect the membrane the way that system requires before any tile. Niches are part of the wall, not a hole cut after the tile is up.' },
                { p: 'The valve and the head are set so they can be reached from outside the spray if that is what the household asked for. A handheld on a slide bar is the usual request for a chair. Those connections are plumbing. A licensed plumbing specialty trade partner does the piping and the valve. If the fan or a new light needs a circuit, a licensed electrical specialty trade partner does that work. Brothers Remodelers coordinates both. Those licenses are not the general contractor license.' },
                {
                    figure: {
                        src: '/images/bathroom.webp',
                        alt: 'Bathroom with a glass shower, a separate tub, and a linear floor drain outside the shower',
                        caption: 'A tub beside a shower is a common starting point. The curb disappears only when the slab can be recessed or the room can hold a ramp. Not a documented Brothers Remodelers project.',
                    },
                },
            ],
        },
        {
            h2: 'Grab-bar blocking and the ADA roll-in size',
            blocks: [
                { p: ['The ADA Standards, published by the U.S. Access Board, describe a standard roll-in shower as 30 inches wide minimum by 60 inches deep minimum, clear inside, with a 60-inch-wide minimum entry on the face, and a 30-by-60-inch clearance outside that face. Where a seat is not provided, grab bars are required on three walls. Where a seat is provided, bars go on the back wall and the side opposite the seat, and not above the seat. In residential dwelling units, the standards do not require the bars themselves to be installed if reinforcement is in the walls so the bars can be added later in the locations the standard describes. That exception is in ', { t: 'ADA Chapter 6, section 608', href: ACCESS }, '. The plain-language guide is the ', { t: 'bathing rooms guide', href: ACCESS_GUIDE }, '.'] },
                { p: 'A private single-family house in Pasco or Manatee is not automatically reviewed as a public bathing room. We still put solid blocking in while the cement board is open, in the places a later bar will need, because opening the tile in five years to find a stud is how bars end up in the wrong spot. If you want the bars now, we mount them. If a condo common bathroom, or a permit that is actually under the accessibility rules, is the project, we draw the 30-by-60 compartment and the outside clearance before we promise it fits. Many hall baths in Clearwater and St. Petersburg cannot hold a 60-inch entry and a 30-by-60 clear floor outside it. We show you the plan. We do not label a 36-inch shower stall as an ADA roll-in because the curb is gone.' },
                { p: ['The Florida Building Code is the code the local permit uses for the residence. Accessibility chapters apply when the occupancy requires them. We ask which rules the reviewer will use before the pan is drawn. The code home is the ', { t: 'Florida Building Commission', href: FBC }, '. Blocking, the membrane, and the slope are in the scope either way.'] },
            ],
        },
        {
            h2: 'Tile, DCOF, and a floor that can get wet on purpose',
            blocks: [
                { p: 'The shower floor wants a small tile or a mosaic that can follow the slope. A large rectangle facets the slope into puddles and rocks at the edges. Wall tile can be larger. The floor tile has to be one the manufacturer rates for a wet interior under ANSI A326.3, which is the DCOF test the tile trade uses. We read the sheet. We do not put a glossy wall tile on the floor because it matched the niche. The number and the use category are the values the manufacturer publishes. We do not invent a pass-fail for your house, and we put the product name on the proposal so the wet-floor tile cannot be swapped.' },
                { p: ['Grout on a slope is cement or epoxy, named in the proposal, with the movement joints the system wants at changes of plane. A glass panel, if you want one, is templated after the tile, not before. The hardware choices, and why a track can recreate a curb, are on the ', { t: 'shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' }, ' page. A curtain is the simpler close on a true roll-in. If a panel is used, the bottom detail has to let water back to the linear drain instead of out onto the bathroom floor. We draw that detail. We do not set a framed door on a zero-threshold pan and call the problem solved.'] },
            ],
        },
        {
            h2: 'Permits, condos, and what the price is not',
            blocks: [
                { p: ['A new pan and a moved drain are plumbing. The permit is filed with the city or the county that owns the parcel. City of Tampa lots use the ', { t: 'city', href: TAMPA }, '. Unincorporated Hillsborough, including Brandon and Riverview, uses ', { t: 'Hillsborough County', href: HILLS }, '. Pinellas, including many Largo addresses outside city limits, uses ', { t: 'Pinellas County', href: PINELLAS }, '. Sarasota County lots use ', { t: 'Sarasota County', href: SARASOTA_CO }, '. Condo and HOA alteration forms in Lakewood Ranch, St. Petersburg towers, and Sarasota buildings are a separate approval. Water shutoff windows are whatever the association allows. We do not start demo on a shutoff day we do not have in writing.'] },
                { p: ['The 2025 Cost vs. Value Report prices one universal-design bathroom at $41,630 in the Sarasota market. That row is a whole room of a defined size, and it is not a line item for recessing your slab. The table is here: ', { t: 'Sarasota market, Journal of Light Construction', href: CVV }, '. More of those room benchmarks are on the ', { t: 'bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' }, ' page. Your shower is priced from the slab, the drain move, the membrane, the tile, and whether the room can hold the clearance.'] },
                {
                    table: {
                        caption: 'What changes the price of a curbless shower, without a published rate',
                        columns: ['Line', 'Why it is not in a fixture allowance', 'When it appears'],
                        rows: [
                            ['Slab recess or ramp', 'Saw-cut, haul-off, and a new sloped fill are structure and finish', 'Almost every true zero-threshold pan on a slab'],
                            ['Drain and valve', 'Underground pipe rarely matches a new linear drain', 'When the old tub drain is in the wrong place, which is typical'],
                            ['Membrane and flood test', 'The system inspection happens before tile', 'Every curbless pan we build'],
                            ['Blocking and bars', 'Solid backing is in the wall, not a later accessory', 'When the walls are open, which is this scope'],
                            ['Clearance changes', 'A door, a vanity, or a toilet may have to move', 'Hall baths that cannot fit a 60-inch entry'],
                            ['Association conditions', 'Shutoff, hours, and insurance certificates', 'Condos and HOA villas'],
                        ],
                    },
                },
                { p: ['Financing, when you want it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', { t: 'financing', to: '/financing/' }, '. The license is CGC1542451 on the ', { t: 'DBPR record', href: DBPR }, '. Workmanship is two years. The membrane, the valve, and the glass carry their manufacturer warranties.'] },
            ],
        },
        {
            h2: 'What we will not pretend',
            blocks: [
                { p: 'A curbless shower is not leak-prone when the membrane is continuous, the slope matches the drain, and the linear drain is the one the system lists. It is leak-prone when someone knocks the curb off and tiles the old pan. We do not sell that version. We also do not promise that every hall bath can become a 30-by-60 roll-in. The drawing shows the fit. If the fit fails, the honest scope is a low-curb walk-in with blocking, on the other page, priced as that.' },
                { p: 'We do not publish a day count. A recess with a moved drain and a tile cure is a different schedule from a ramp in a large primary bath. You get the days on the proposal after the measure, including the inspection before tile and the glass template after tile, if glass is in the scope.' },
                {
                    cards: [
                        { tag: 'This page', name: 'Zero threshold', fact: 'Recess or ramp, linear drain, continuous membrane, blocking for bars.', note: 'Wheelchair entry is the test. A short curb fails that test.' },
                        { tag: 'Other page', name: 'Walk-in with a curb', fact: 'A shower you step into, including a low curb when the slab cannot drop.', note: 'Use the walk-in shower page for that scope.' },
                        { tag: 'Not this', name: 'A glossy floor', fact: 'Wall tile on a wet slope is a slip problem and a puddle problem.', note: 'Floor tile follows the wet-use sheet and the slope.' },
                        { tag: 'Not this', name: 'A cut cable', fact: 'Post-tension slabs are identified before a saw is brought in.', note: 'If we cannot confirm the slab, we do not cut it.' },
                    ],
                },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a price for a zero-threshold shower',
    quoteText: 'Tell us the city and whether someone needs to roll in. We look at the slab and the room, then send a line-item proposal that says recess, ramp, or a curb if the curb is the buildable version.',
    cta: 'Request a bathroom estimate',
    faqs: [
        { q: 'What is a roll-in shower?', a: 'A zero-threshold shower a wheelchair or shower chair can enter without climbing a dam. The floor slopes to a drain, the membrane is continuous, and the entry is the full width you planned. A shower with a curb, even a low one, is a walk-in shower, which is a different page.' },
        { q: 'Is a curbless shower the same as a walk-in shower?', a: 'No. Walk-in means you step in instead of climbing a tub. It can keep a curb. Curbless means the curb is gone. This page is only the second one. If the slab cannot be recessed and the room cannot hold a ramp, we price a low curb on the walk-in shower page instead of renaming it.' },
        { q: 'Can you cut a Florida slab for a curbless shower?', a: 'A conventional slab can often be recessed inside the shower footprint. A post-tensioned slab has tensioned cables, and we do not cut it until we know what is in it. If the drawings are missing, we stop and identify the slab. The drain move is done by a licensed plumbing specialty trade partner.' },
        { q: 'What is the difference between recessing and ramping?', a: 'Recessing lowers the shower floor so the slope to the drain starts at the bathroom floor. Ramping raises a path in the room so a chair can climb to a pan that was not lowered. Ramps need length. Small hall baths often cannot spare it. The proposal names the geometry that fits the measured room.' },
        { q: 'Are curbless showers more likely to leak?', a: 'They leak when the old curb is removed and the old waterproofing edge is left in place. They do not leak because the curb is gone, if the membrane is continuous, the slope matches the system, and the linear drain is the one that system lists. We inspect or flood-test that membrane before tile.' },
        { q: 'What size is an ADA roll-in shower?', a: 'The ADA Standards describe a standard roll-in as 30 inches wide minimum by 60 inches deep minimum, with a 60-inch-wide entry and a 30-by-60-inch clearance outside. A private house is not automatically required to meet that compartment. If you want it, or the permit requires it, we draw it. Many small baths cannot hold it, and we will say so.' },
        { q: 'Do I have to install grab bars?', a: 'In a residential dwelling unit, the ADA Standards allow the bars to be omitted if reinforcement is installed so the bars can be added later in the right places. We install that blocking while the walls are open. We mount the bars now if you want them. We do not leave the wall empty and call it accessible.' },
        { q: 'Where do the grab bars go?', a: 'On a standard roll-in without a seat, the Access Board places bars on three walls. With a seat, bars go on the back wall and the side opposite the seat, not above the seat. We follow that layout when the shower is being built to the standard, and we put blocking in those zones even when the bars wait.' },
        { q: 'What tile is safe on a wet shower floor?', a: 'A small tile or mosaic that can follow the slope, with a DCOF and a wet-interior use published by the manufacturer under ANSI A326.3. Large tile on a slope makes puddles and lippage. Glossy wall tile does not go on the floor. We name the product on the proposal.' },
        { q: 'Does a curbless shower need a permit?', a: 'Yes. A new pan and a drain are plumbing. We file with the city or the county that owns the parcel. A Tampa mailing address in Brandon or Riverview is often Hillsborough County, not the City of Tampa. Condo work also needs the association shutoff and alteration approval.' },
        { q: 'Is $41,630 the price of a curbless shower?', a: 'No. That is the 2025 Cost vs. Value figure for one universal-design bathroom in the Sarasota market. It is a whole defined room, not the cost of recessing your slab. Your price is the line-item proposal after the visit.' },
        { q: 'How long does a curbless shower take?', a: 'The schedule follows the recess or the ramp, the drain move, the membrane inspection, the tile cure, and the glass template if there is glass. We write the days after we see the room. We do not publish one duration for a villa in Lakewood Ranch and a hall bath in Clearwater.' },
        { q: 'Who does the plumbing?', a: 'A licensed plumbing specialty trade partner sets the drain and the valve. A licensed electrical specialty trade partner does a new fan or light circuit if one is required. Brothers Remodelers coordinates the project under CGC1542451. Those specialty licenses are not the general contractor license.' },
        { q: 'Will a shower door work on a curbless pan?', a: 'A track can become a new curb. A curtain, or a panel detailed so water returns to the linear drain, is the usual close. If you want glass, it is templated after the tile. We draw the bottom detail. We do not set a framed door on a zero threshold and ignore the water.' },
        { q: 'What warranty covers the shower?', a: 'Two years on workmanship under CGC1542451. The membrane, the valve, and any glass carry the manufacturer warranties we hand you at closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
    ],
    related: [
        { label: 'Walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' },
        { label: 'Walk-in tubs', to: '/services/bathroom-remodeling/walk-in-tubs/' },
        { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
        { label: 'Tile floor installation', to: '/services/flooring/tile-installation/' },
        { label: 'Shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' },
        { label: 'Bathtub replacement', to: '/services/bathroom-remodeling/bathtub-replacement/' },
        { label: 'Walk-in tub cost', to: '/guides/walk-in-tub-cost-florida/' },
    ],
};
