import { BSC_FLOOR, BSC_WATER, DATE, DBPR, FBC, HILLS, PINELLAS, SARASOTA_CO, TAMPA, byline } from './sources.js';

const sources = [
    { href: BSC_FLOOR, label: 'Building Science Corporation, BSI-003: Concrete Floor Problems' },
    { href: BSC_WATER, label: 'Building Science Corporation, PA-1904: How to Look at a House like a Building Scientist (Water)' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: PINELLAS, label: 'Pinellas County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
];

export const lvpPage = {
    path: '/services/flooring/luxury-vinyl-plank/',
    kind: 'service',
    date: DATE,
    h1: 'Luxury Vinyl Plank (LVP) Flooring in Tampa Bay & Sarasota',
    metaTitle: 'Luxury Vinyl Plank Flooring in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Luxury vinyl plank on Tampa Bay and Sarasota slabs: moisture tests, waterproof cores, heat at sliders, and condo sound rules. Written proposal. CGC1542451.',
    serviceType: 'Luxury vinyl plank flooring',
    serviceName: 'Flooring',
    defaultCity: 'Hillsborough County',
    image: '/images/hero-great-room.webp',
    imageAlt: 'Open living area with gray wood-look plank flooring running toward a kitchen',
    photo: '/images/service-flooring.webp',
    photoAlt: 'Light wood-look plank floor in a hallway with white walls',
    crumbs: [
        { label: 'Services', to: '/services' },
        { label: 'Flooring', to: '/services/flooring' },
        { label: 'Luxury vinyl plank' },
    ],
    hero: 'A wood-look plank floor for slab houses in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, specified only after the concrete is tested.',
    byline,
    bylineNote: 'This page does not publish a price per square foot. A national advertisement leaves out the moisture test, the flatness repair, the transitions at the lanai, and the baseboards. The number you can compare is the line-item proposal after we walk the rooms.',
    answerHeading: 'Is luxury vinyl plank a good floor in Florida?',
    answer: 'Yes, when the product and the slab agree. Luxury vinyl plank is a common floor on Tampa Bay and Sarasota houses because most of those houses sit on a concrete slab, the rooms meet sliding doors, and a waterproof core does not swell the way a wood fiber core does when a lanai door is left open in a storm. It is not automatically the right floor. Glue-down plank fails when the adhesive meets a wet, high-pH slab. A floating floor still needs a flat slab and a plan for expansion at sun-baked glass. The visit starts with a moisture test, not with a sample board.',
    stats: [
        { num: 'ASTM F2170', label: 'In-slab relative humidity test named by flooring practice' },
        { num: 'ASTM F1869', label: 'Calcium chloride emission test, used with care on covered slabs' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
        { num: '2 years', label: 'Workmanship warranty on the installation' },
    ],
    sections: [
        {
            h2: 'What luxury vinyl plank actually is',
            blocks: [
                { p: 'Luxury vinyl plank is a layered floor. A wear layer sits on a printed film, and that film sits on a core. The core is the part that decides whether the floor belongs on a Gulf Coast slab. A rigid core, often called SPC or WPC in the showroom, is the product we mean when a homeowner asks for waterproof plank. A flexible glue-down plank is a different assembly. A laminate that only looks like vinyl is a third product, and it does not belong in a wet room.' },
                { p: 'Waterproof and water-resistant are not the same sentence. A waterproof core does not swell if water sits on it. The joints, the base, and the wall still can. Water that runs under a floating floor at a sliding door has nowhere useful to go until someone pulls the planks. We say that out loud at the measure, because a sample that survives a bucket in the store is not the same as a threshold in a Brandon summer storm.' },
                { p: ['The parent service, including tile and wood, is ', { t: 'flooring', to: '/services/flooring/' }, '. A floor that is the last step of a kitchen is planned with the ', { t: 'kitchen remodel', to: '/services/kitchen-remodeling/' }, ', not ordered as a surprise after the cabinets land.'] },
            ],
        },
        {
            h2: 'Why a Florida slab is the real job',
            blocks: [
                { p: ['Building Science Corporation describes the failure that shows up when a vapor-tight floor is stuck to concrete that is wet or alkaline. Vinyl and similar sheet goods act as a vapor barrier. The concrete can stay damp. Many modern adhesives are latex and sensitive to the high pH of concrete, so the glue softens and the floor lets go. That account is in ', { t: 'BSI-003, Concrete Floor Problems', href: BSC_FLOOR }, '.'] },
                { p: ['The same organization describes the two tests the flooring trade uses before a finish goes on a slab. ASTM F1869 is the calcium chloride dome test: a sealed dish of salt gains weight from moisture leaving the surface. Results swing if an old floor covering is still on the slab or if the slab and the room are at different temperatures. ASTM F2170 measures relative humidity inside a drilled hole. In one documented case the probe still climbed after it was seated, because the lower part of the slab was holding water the surface test would have missed. That discussion is in ', { t: 'PA-1904', href: BSC_WATER }, '.'] },
                { p: 'We do not invent a pass-fail number for your house. The plank manufacturer publishes the relative-humidity limit and the emission limit for that product. We test, we read that sheet, and we either install, coat the slab, or change the assembly. A moisture-control coating or a loose-laid underlayment is a line in the proposal when the test says the bare slab is not ready. Skipping it to save a day is how a floor telegraphs dark joints six months later in a Riverview or Wesley Chapel house that was poured on damp ground.' },
                {
                    figure: {
                        src: '/images/floor-tile.webp',
                        alt: 'Large dark floor tile in a living area, shown as the alternative to plank',
                        caption: 'Large-format tile is the other slab floor we install often. It wants a flat slab and a crack-isolation plan. Photo shows the tile surface, not a Brothers Remodelers job site.',
                    },
                },
            ],
        },
        {
            h2: 'Waterproof plank, glue-down plank, and a floor over old tile',
            blocks: [
                { p: 'Three assemblies cover almost every request we hear in Tampa, St. Petersburg, Clearwater, Sarasota, Bradenton, Largo, and Lakewood Ranch.' },
                {
                    table: {
                        caption: 'Luxury vinyl plank assemblies compared for a Gulf Coast slab house',
                        columns: ['Assembly', 'Where it fits', 'What fails it', 'What we check first'],
                        rows: [
                            ['Rigid-core floating plank', 'Living rooms, bedrooms, and halls on a slab that is flat enough', 'A hump at a control joint, no expansion gap at a slider, water trapped underneath', 'Flatness, perimeter gap, and the manufacturer moisture limit'],
                            ['Glue-down vinyl plank', 'A floor that must not float, including some condos and tight transitions', 'Wet or high-pH concrete that re-emulsifies the adhesive', 'ASTM F2170 or F1869 against that adhesive sheet'],
                            ['Plank over existing tile', 'Sound tile that is well bonded and flat, when removal would dust the whole house', 'Loose tiles, a hollow pan, or a height that blocks the lanai door', 'Bond of the old tile, lippage, and the new door clearance'],
                            ['Laminate with a wood-fiber core', 'A dry upstairs room, rarely a slab bath or a lanai threshold', 'Any standing water, including a washer overflow', 'We usually decline it for a ground-floor wet path'],
                        ],
                    },
                },
                { p: 'Going over tile is a yes only when the tile is stuck. We tap it. Hollow tile comes up. A thick plank plus an underlayment can raise the floor enough that the sliding door will not clear, or that the dishwasher in a kitchen no longer slides out. That height is measured before the order, including at the garage step and at every bathroom door.' },
                { p: 'Removal is the other path. Old vinyl, carpet, and adhesive come out, and the slab is cleaned until the test is meaningful. Paint and old cutback adhesive are not a substrate. If the removal opens a question about what is under the slab coating, we stop and write the next step before more plank arrives.' },
            ],
        },
        {
            h2: 'Heat, sliders, and the rooms that get wet',
            blocks: [
                { p: 'Afternoon sun on a west slider in Clearwater, Sarasota, or south Tampa heats the first three feet of floor. Vinyl moves with heat. A floating floor needs the gap the manufacturer prints, covered by base or by a transition, not caulked shut because the gap looked unfinished. A tight install looks perfect on day one and peaks at the slider in August.' },
                { p: 'Lanai thresholds and garage-adjacent rooms are where Florida floors get wet even when the product is waterproof. We detail the transition so water from the lanai is not pitched back into the field of the floor. A garage slab is often lower, and it should stay that way so a hose or a car does not drain into the hall. If the existing step is backwards, the plank job does not hide it. The proposal says whether we correct the pitch or stop the new floor at the existing line.' },
                { p: 'Bathrooms can take a waterproof plank when the homeowner wants a warmer floor than tile. The toilet is pulled and reset, and the flange height has to match the new thickness. A shower pan is not a vinyl-plank project. The wet area inside the curb stays a waterproofed, sloped assembly. That work is on the bathroom pages, not buried inside a flooring allowance.' },
            ],
        },
        {
            h2: 'Condos, HOAs, and upstairs sound',
            blocks: [
                { p: 'A house in Brandon, Riverview, or Wesley Chapel is usually a single owner on a slab. A condo in St. Petersburg, Sarasota, or downtown Tampa is a different set of rules. The association declaration often limits hard-surface floors on upper floors because impact noise travels. Some documents name a sound rating. We do not invent an IIC number and we do not promise that a thin underlayment will satisfy a board that has not read the product sheet.' },
                { p: 'Before plank is ordered for a unit above another home, we ask for the alteration form and the sound rule in writing. If the association wants a specific underlayment, that product goes in the proposal. If the rule is vague, we send the assembly we intend to install and wait for the approval. Installing first and asking later is how a floor gets pulled up at the owner expense.' },
                { p: 'Ground-floor units and single-family houses do not have that neighbor below. They still have the slab-moisture problem the upper floor does not. The two buildings should not be sold the same assembly just because the plank color matches.' },
            ],
        },
        {
            h2: 'What changes the installed price',
            blocks: [
                { p: 'We do not print a dollar per square foot. The plank carton is the smallest part of many jobs. These are the lines that move a Tampa Bay or Sarasota number, and they are written out after the walk-through.' },
                {
                    table: {
                        caption: 'Price drivers for luxury vinyl plank in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota',
                        columns: ['Line', 'Why it is separate', 'When it shows up'],
                        rows: [
                            ['Plank and wear layer', 'A thicker wear layer and a longer manufacturer warranty cost more at the supplier', 'Every job, as an allowance until the color is chosen'],
                            ['Moisture test and any coating', 'The test is cheap next to a failed glue-down floor', 'Glue-down, and any rigid core whose sheet requires it'],
                            ['Flatness repair', 'Floating plank telegraphs ridges and control joints', 'Older slabs in south Tampa, Seminole Heights, and mid-century Sarasota'],
                            ['Removal and haul-off', 'Carpet, tile, and adhesive are labor, not a free extra', 'Almost every replacement'],
                            ['Transitions, base, and doors', 'Undercut doors and reducers at tile baths are finish work', 'Every room that meets a different floor or a slider'],
                            ['Furniture and appliances', 'Moving a kitchen or a piano is time', 'Only when you ask us to, and it is written'],
                        ],
                    },
                },
                { p: ['Flooring by itself usually does not need a building permit. The moment the floor is part of a permitted kitchen, bath, or wall change, it rides inside that permit. Inside the City of Tampa the reviewer is the city. A Tampa mailing address in Carrollwood, Town \'n\' Country, or Riverview is often unincorporated Hillsborough County. Pinellas, Pasco, Manatee, and Sarasota split the same way between city halls and the county. The parcel decides. Start at the ', { t: 'City of Tampa', href: TAMPA }, ', ', { t: 'Hillsborough County', href: HILLS }, ', ', { t: 'Pinellas County', href: PINELLAS }, ', or ', { t: 'Sarasota County', href: SARASOTA_CO }, ' page for the desk that owns the address.'] },
                { p: ['Financing, when you want it, is through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The ', { t: 'financing page', to: '/financing/' }, ' explains the offer. The license on the contract is CGC1542451, verifiable on the ', { t: 'DBPR license detail', href: DBPR }, '. The workmanship warranty is two years, plus whatever warranty the plank manufacturer prints for that wear layer.'] },
            ],
        },
        {
            h2: 'How the floor goes in',
            blocks: [
                { p: 'We measure each room, including the closets people forget and the diagonal waste at a hallway. The layout is planned so joints do not stack in a line you will stare at from the sofa, and so the pieces at the slider are not slivers. Acclimation follows the manufacturer sheet for that carton. A rigid core still should not come straight from a hot truck onto a cold slab and be locked down the same hour.' },
                { p: 'Baseboards come off when the new floor needs to slide under them. Shoe molding is the fallback when the base is plaster that should stay. Doors are undercut to the new height. The floor is rolled or locked, then the transitions go in, then the base. We vacuum. You get the leftover cartons that the warranty may require you to keep, and the moisture readings in the closeout when a test was run.' },
                { p: 'A whole-house floor is sequenced after paint when paint is in the same contract, so the floor is not the drop cloth. If you are living in the house, we close one wing at a time when the plan allows. We do not promise a day count in an ad. The schedule is on the proposal after we know the square footage, the furniture, and whether the slab needs repair.' },
            ],
        },
        {
            h2: 'LVP next to tile, epoxy, and a kitchen',
            blocks: [
                { p: ['Tile remains the better floor in a shower, on a lanai that floods, and anywhere you want a grout joint you can scrub for twenty years. The ', { t: 'flooring hub', to: '/services/flooring/' }, ' covers tile and wood as well as plank. A garage slab that needs a coating is the ', { t: 'epoxy floor', to: '/services/epoxy-flooring/' }, ' page, not this one. We do not run interior plank out onto a driveway.'] },
                { p: ['Kitchens are where plank, the dishwasher, and the sink meet. Keeping the sink where it is avoids a slab cut. Moving it is plumbing, done by a licensed plumbing specialty trade partner, and it is a different scope from the floor. Read the ', { t: 'kitchen remodel cost guide', to: '/guides/kitchen-remodel-cost/' }, ' if the cabinets are changing too. A bath that is being rebuilt is the ', { t: 'bathroom remodel cost guide', to: '/guides/bathroom-remodel-cost/' }, '.'] },
                { p: 'The floor is ready for furniture when the manufacturer says it is. Floating floors are walkable the day they lock. Glue-down floors wait for the adhesive. We write that wait on the proposal so a mover is not booked for the wrong morning.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a plank price for these rooms',
    quoteText: 'Tell us the city and whether the floor is going over tile, carpet, or bare slab. We test what the product requires, then send the line-item proposal.',
    cta: 'Request a flooring estimate',
    faqs: [
        { q: 'Is luxury vinyl plank a good floor for a Florida house?', a: 'It is a strong choice on a slab when the core is waterproof and the concrete has been tested against the product sheet. It handles lanai splash and a humid house better than a wood-fiber laminate. It is the wrong floor if the slab is too wet for the adhesive, or if you need the slope and membrane of a shower pan.' },
        { q: 'What is the difference between waterproof and water-resistant plank?', a: 'A waterproof core does not swell when it gets wet. Water-resistant usually means the surface sheds a spill for a while and the core is still a fiber product that swells if water sits. We specify the core in the proposal so the words on the sample board are not doing the selling.' },
        { q: 'How much does luxury vinyl plank cost installed in Tampa Bay?', a: 'We do not publish a price per square foot. The carton price ignores flatness repair, removal, moisture treatment, transitions, and baseboards. Those lines are what change a Sarasota or Tampa number. You get them in a written proposal after the walk-through, under license CGC1542451.' },
        { q: 'Can luxury vinyl plank go over existing tile?', a: 'Yes, when the tile is bonded, flat, and the added height still clears the sliding doors, the dishwasher, and the toilet flange. Loose or hollow tile comes up. We measure the stack before the plank is ordered.' },
        { q: 'Do you need a moisture test on a Florida slab?', a: 'Yes when the product or the adhesive requires it, which is the normal case for glue-down and for many rigid cores. ASTM F2170 reads humidity inside the slab. ASTM F1869 reads moisture leaving the surface, and it can mislead if an old covering is still down. The manufacturer limit is the pass-fail, not a number we invent.' },
        { q: 'Why do vinyl floors fail on concrete?', a: 'A vapor-tight floor over a damp, high-pH slab lets latex adhesive soften. Building Science Corporation documents that failure mode. Floating floors fail differently: they peak when the expansion gap is caulked shut, or they sound hollow over a ridge the slab was never ground flat.' },
        { q: 'Will plank buckle next to a sliding glass door?', a: 'It can, if the sun-heated rows have no room to move. West and south sliders in Pinellas and Sarasota are the hot ones. We leave the gap the sheet requires and cover it with base or a transition.' },
        { q: 'Is luxury vinyl plank better than tile in a Tampa house?', a: 'Tile is harder, cooler, and the right surface in a shower and on a wet lanai. Plank is quieter and warmer in bedrooms and living rooms, and a waterproof core is simpler at a kitchen sink than a wood floor. Many houses use both, with a reducer at the doorway.' },
        { q: 'Can you install plank in a condo?', a: 'On the ground floor, usually, once the association alteration form is signed. On an upper floor, only if the declaration allows a hard surface and we install the underlayment the association named. We do not guess a sound rating.' },
        { q: 'Does a new plank floor need a permit?', a: 'A flooring replacement by itself usually does not. If the same project moves plumbing, opens a wall, or is drawn inside a larger permitted remodel, that permit covers the job. City addresses use the city building department. Unincorporated addresses use the county.' },
        { q: 'How long does a luxury vinyl plank installation take?', a: 'The schedule follows the square footage, the furniture, the removal, and any slab repair. A single living area is not a whole house with three transitions and a tile tear-out. We write the days on the proposal. We do not print a generic duration.' },
        { q: 'Who installs the floor?', a: 'Brothers Remodelers installs the flooring under Florida license CGC1542451. If a toilet or a dishwasher has to be reset, a licensed plumbing specialty trade partner does that connection. We coordinate it. We do not describe that trade as our own license.' },
        { q: 'What warranty covers the plank?', a: 'Two years on workmanship. The wear layer carries the manufacturer warranty printed for that product, which we hand you at closeout. A wear warranty is not a promise against a flood that runs under the floor for a week.' },
        { q: 'Can the floor go in a bathroom?', a: 'In the dry area of the bath, yes, with the toilet flange matched to the new height. Inside a shower, no. A shower is a sloped, waterproofed pan, which is a bathroom remodel, not a plank detail.' },
        { q: 'Do you finance a flooring project?', a: 'Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. The proposal is still a scope and a price. The financing is a way to pay that price, not a change to the floor assembly.' },
    ],
    related: [
        { label: 'Flooring', to: '/services/flooring/' },
        { label: 'Tile floor installation', to: '/services/flooring/tile-installation/' },
        { label: 'Flooring in Tampa', to: '/services/flooring/tampa/' },
        { label: 'Epoxy garage floors', to: '/services/epoxy-flooring/' },
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
    ],
};
