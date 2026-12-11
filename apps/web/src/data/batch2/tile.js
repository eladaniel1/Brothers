import {
    BSC_FLOOR,
    DATE,
    DBPR,
    HILLS,
    PINELLAS,
    SARASOTA_CO,
    TAMPA,
    byline,
} from './sources.js';

const sources = [
    { href: BSC_FLOOR, label: 'Building Science Corporation, BSI-003: Concrete Floor Problems' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: PINELLAS, label: 'Pinellas County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
];

export const tilePage = {
    path: '/services/flooring/tile-installation/',
    kind: 'service',
    date: DATE,
    h1: 'Tile Floor Installation in Tampa Bay & Sarasota',
    metaTitle: 'Tile Floor Installation in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Porcelain and ceramic tile on Tampa Bay and Sarasota slabs, with crack isolation, lanai thresholds, and wet-area ratings. The proposal is the price.',
    serviceType: 'Tile floor installation',
    serviceName: 'Flooring',
    defaultCity: 'Hillsborough County',
    image: '/images/floor-tile.webp',
    imageAlt: 'Large dark floor tile in an open living area with white walls',
    photo: '/images/floor-transition.webp',
    photoAlt: 'Brown and white floor tiles meeting at a change of material',
    crumbs: [
        { label: 'Services', to: '/services' },
        { label: 'Flooring', to: '/services/flooring' },
        { label: 'Tile installation' },
    ],
    hero: 'Porcelain and ceramic tile set on slab houses in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, after the concrete is checked for flatness, cracks, and moisture.',
    byline,
    bylineNote: 'This page does not publish a price per square foot. A carton price leaves out the membrane, the flatness repair, the thresholds at the lanai, and the base. The number you can compare is the line-item proposal after we walk the rooms.',
    answerHeading: 'What does tile installation cost in a Tampa Bay or Sarasota house?',
    answer: 'The installed price is the written proposal, not a national rate per square foot. Tile is the hard floor we set most often on Gulf Coast slabs because it does not swell in humidity and it can be detailed at a wet lanai door. The job is the slab under it. A ridge, a control joint, or a damp, high-pH slab will show through a rigid tile even when the carton was expensive. We check flatness, we name the crack-isolation membrane when the slab needs one, and we match the tile slip rating to the room. Porcelain, ceramic, and large-format tile are different bodies. Brothers Remodelers installs the floor under Florida license CGC1542451. The workmanship warranty is two years.',
    stats: [
        { num: 'CGC1542451', label: 'Florida certified general contractor on the contract' },
        { num: '2 years', label: 'Workmanship warranty on the installation' },
        { num: 'Slab', label: 'The floor under a typical house in these five counties' },
        { num: 'ANSI A326.3', label: 'The slip test we ask the tile sheet to name for a wet room' },
    ],
    sections: [
        {
            h2: 'Porcelain, ceramic, and large-format tile on a Gulf Coast slab',
            blocks: [
                { p: 'The carton has to say what the body is. Porcelain is the dense tile. Ceramic is the more open body. A printed film that looks like limestone does not change which one you bought. We write the body on the proposal so a showroom board cannot be swapped for a cheaper carton after you have approved the color. In a Brandon living room that stays dry, either body can be the right floor. In a pool bath in Sarasota, or at a slider that gets blown rain in Clearwater, we want the denser body and a surface the manufacturer rates for a wet interior.' },
                { p: 'Large-format tile is a size, not a material. A 24-by-48 rectangle can be porcelain. It can also be a ceramic that only looks dense. The size is what makes the slab honest. A small tile can hide a gentle wave. A large tile rocks on the same wave, and the lip between two pieces becomes the thing you feel in bare feet. We do not order large format until the slab has been checked. If the slab needs grinding or a filler, that prep is its own line. Hiding it inside the tile allowance is how the joints open six months later.' },
                {
                    table: {
                        caption: 'Tile bodies compared for houses in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota',
                        columns: ['Body', 'Where it belongs', 'What we refuse to hide', 'What the proposal names'],
                        rows: [
                            ['Porcelain', 'Living rooms, kitchens, baths, and lanai thresholds that get wet', 'A ceramic carton sold with a stone photograph', 'Body, size, and the wet-area rating on the sheet'],
                            ['Ceramic', 'Dry rooms, and some walls, when the sheet allows the use', 'A bath floor or a slider path the sheet does not rate', 'The room list, so it does not wander into the wet path'],
                            ['Large format', 'Open floors where you want fewer joints', 'A wavy slab, a curled control joint, or a thinset that does not support the center', 'Flatness repair and whether each piece is back-buttered'],
                            ['Mosaic and small tile', 'Shower floors and any slope that a big tile would facet', 'Using it on a flat living room only because the leftover box was handy', 'The slope, the drain, and the membrane under it'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Why the slab, not the tile, decides the job',
            blocks: [
                { p: 'Houses in Tampa, St. Petersburg, Largo, Wesley Chapel, Riverview, Bradenton, and Lakewood Ranch are almost always on a concrete slab. The tile bonds to that slab, or to a membrane on that slab. The slab moves a little at control joints. It cracks where it wants to. A rigid tile locked across that crack becomes the crack. A crack-isolation or uncoupling membrane is the layer that lets the slab move a small amount without telegraphing a line through the glaze. We name it when we see a joint, a patched trench, or a crack that is still tight enough to tile over. A crack that is opening, or a slab that sounds hollow over a void, is not a membrane problem. That is a stop, and it is written before more tile arrives.' },
                { p: ['Building Science Corporation describes what happens when a finish that will not let vapor through is stuck to concrete that is wet or alkaline. Many adhesives and some thinsets are sensitive to the high pH of concrete, so the bond lets go. Tile is not vinyl, and a mortar bed is not a sheet-good glue, but the slab is the same slab. We do not set tile on a damp, contaminated surface and hope the grout hides it. The account of concrete-floor failures is in ', { t: 'BSI-003, Concrete Floor Problems', href: BSC_FLOOR }, '. When the product sheet for the mortar or the membrane asks for a moisture reading, we take it and we keep it in the closeout.'] },
                { p: 'Old cutback adhesive, paint, and carpet glue are not a substrate. They come up. A tile floor that is already down can stay only when it is bonded, flat, and the new height still clears the sliding door, the dishwasher, and the toilet flange. We tap it. Hollow tile comes out. Going over a sound tile is sometimes the right call in an occupied house in south Tampa because the dust of a full removal is its own project. The proposal says which path, and it says the new height at every door.' },
                {
                    figure: {
                        src: '/images/service-flooring.webp',
                        alt: 'Wood-look flooring in a hallway, shown beside the tile discussion as a different floor',
                        caption: 'Plank is the other slab floor we install often. It is a different assembly from tile. This photograph is not a Brothers Remodelers job site.',
                    },
                },
            ],
        },
        {
            h2: 'Humidity, grout, and the materials that live in a Florida house',
            blocks: [
                { p: 'The setting material has to match the tile and the sheet. A large porcelain piece that is back-buttered gets mortar under the center, not a picture-frame of thinset that leaves a drum. Coverage is the quiet part of the job. A hollow tile sounds fine on day one and cracks when a refrigerator rolls across it. We check coverage as we go. We do not fill a hollow with grout and call it bonded.' },
                { p: 'Grout is a separate choice from the tile. Cement grout is the common joint. It can stain, and in a humid bath it holds moisture until it is sealed the way that grout requires. Epoxy grout resists stains and standing water better, and it is less forgiving to install. A urethane grout is a third product with its own sheet. We do not mix them in one room because two samples looked similar in the store. The proposal names the grout, the joint width, and whether a sealer is part of the closeout. A movement joint at the perimeter, and at the place the tile meets a tub or a cabinet, is not optional decoration. Tile that is grouted hard against a wall has nowhere to go when the house warms up in August.' },
                { p: 'Mold in a Florida floor is usually a wet assembly, not a bad color. If the slab is staying damp, or a shower membrane was never there, no grout additive fixes it. We stop and write the repair. Setting tile over a musty carpet pad is how the smell comes back in a Riverview bedroom. The pad, the tack strip, and the adhesive leave before the layout lines go down.' },
            ],
        },
        {
            h2: 'Lanai doors, pool paths, and slip rating',
            blocks: [
                { p: 'The tile at a sliding door is the piece that gets wet even when the living room does not. Wind-driven rain in Pinellas and on the Sarasota islands finds the track. We detail the transition so water from the lanai is not pitched back into the field of the floor. If the existing slab slopes the wrong way, the new tile does not hide it. The proposal says whether we correct the pitch or stop the new floor at a line that still drains out. A garage slab is often lower than the house, and it should stay lower so a hose does not run into the hall.' },
                { p: 'Slip rating is the other half of a wet path. ANSI A326.3 is the test method the tile trade uses. The manufacturer publishes a DCOF and a recommended use. Interior dry, interior wet, and a pool deck are not the same use. We install the tile the sheet rates for the room it is going into. A glossy porcelain that looks right next to a vanity is the wrong surface on a shower floor or on the first three feet inside a lanai door. We do not invent a pass-fail number for your house. We read the sheet, and we put that product name on the proposal so the wet-room tile cannot be swapped for the dry-room tile because the colors were close.' },
                { p: ['A shower floor is not this page. The slope, the membrane, and the drain are a bathroom assembly. The general walk-in, including a low curb, is the ', { t: 'walk-in shower', to: '/services/bathroom-remodeling/walk-in-showers/' }, ' page. A true zero-threshold pan, recessed into the slab or ramped, is the ', { t: 'curbless and roll-in shower', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' }, ' page. Floor tile in the dry part of the bath can be this scope. The pan is not buried inside a flooring allowance.'] },
            ],
        },
        {
            h2: 'Condos, HOAs, and upstairs units',
            blocks: [
                { p: 'A single-family house in Wesley Chapel or Lakewood Ranch is one owner on a slab. A condo in downtown St. Petersburg, Sarasota, or Tampa is an association document. Hard tile on an upper floor carries impact noise. Some declarations limit the floor, or they name a sound treatment under it. We do not invent a rating and we do not promise that a thin mat will satisfy a board that has not read the product. Before tile is ordered for a unit above another home, we ask for the alteration form and the rule in writing.' },
                { p: 'Ground-floor units skip the neighbor below and keep the slab-moisture problem. The two buildings should not get the same assembly because the tile color matches. Work hours, elevator pads, and insurance certificates are part of the condo job. They are lines on the proposal when the association requires them. Installing first and asking later is how a floor gets pulled up.' },
            ],
        },
        {
            h2: 'What changes the installed price',
            blocks: [
                { p: 'We do not print a dollar per square foot. The Journal of Light Construction cost tables we use on other pages do not publish a standalone tile-floor project for the Sarasota market. Borrowing a kitchen or a bathroom row and calling it a tile price would be false. These are the lines that move a local number. You see them after the walk-through.' },
                {
                    table: {
                        caption: 'Price drivers for tile installation in Tampa Bay and Sarasota',
                        columns: ['Line', 'Why it is separate', 'When it shows up'],
                        rows: [
                            ['Tile and trim pieces', 'Body, size, and rectified edges change the supplier price', 'Every job, as an allowance until the tile is chosen'],
                            ['Membrane and mortar system', 'Crack isolation and the right thinset are not included in a carton', 'Slabs with joints, cracks, or a sheet that requires the layer'],
                            ['Flatness repair', 'Large tile will not bridge a hump', 'Older slabs in south Tampa, Seminole Heights, and mid-century Sarasota houses'],
                            ['Removal and haul-off', 'Carpet, old tile, and adhesive are labor', 'Almost every replacement'],
                            ['Thresholds, base, and doors', 'Reducers at plank rooms and undercut doors are finish work', 'Every opening that meets another floor or a slider'],
                            ['Plumbing resets', 'A toilet or a dishwasher that must come up is a licensed plumbing scope', 'Baths and kitchens, priced with the plumbing specialty trade partner'],
                        ],
                    },
                },
                { p: ['Flooring by itself usually does not need a building permit. The moment the floor is inside a permitted kitchen, bath, or wall change, it rides in that permit. A toilet that is reset, or a drain that moves, is plumbing. A licensed plumbing specialty trade partner does that work. Brothers Remodelers coordinates it under CGC1542451. We do not treat the plumbing license as the general contractor license. Inside the City of Tampa the reviewer is the city. A Tampa mailing address in Carrollwood, Town \'n\' Country, or Riverview is often unincorporated Hillsborough County. Pinellas, Pasco, Manatee, and Sarasota split the same way. Start at the ', { t: 'City of Tampa', href: TAMPA }, ', ', { t: 'Hillsborough County', href: HILLS }, ', ', { t: 'Pinellas County', href: PINELLAS }, ', or ', { t: 'Sarasota County', href: SARASOTA_CO }, ' page for the desk that owns the parcel.'] },
                { p: ['Financing, when you want it, is through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The ', { t: 'financing page', to: '/financing/' }, ' explains the offer. The license is verifiable on the ', { t: 'DBPR license detail', href: DBPR }, '. The workmanship warranty is two years. The tile and the mortar carry the manufacturer warranties printed for those products.'] },
            ],
        },
        {
            h2: 'How the floor is set, and how long it takes',
            blocks: [
                { p: 'We measure each room, including closets and the diagonal waste at a hall. The layout is planned so the cuts at the slider are not slivers and so a joint does not land in the middle of the view from the sofa. Dry layout on a complicated floor is part of the job, not a favor. Doors are undercut to the new height. Base comes off when the tile needs to slide under it. Shoe molding is the fallback when the base is plaster that should stay.' },
                { p: 'Then the membrane, if the slab needs it. Then the thinset and the tile. Then the wait the mortar sheet requires before anyone grouts. Then grout, then the sealer if that grout needs it, then the transitions. We do not grout the same afternoon on a system that says to wait. A furniture delivery booked for the wrong morning is how a fresh joint gets ruined. The walk-on time and the cure time are written on the proposal. We do not publish one duration for a powder room and a whole house with a tile tear-out.' },
                { p: 'If you are living in the house, we close one wing when the plan allows. Paint, when it is in the same contract, happens before the floor so the tile is not the drop cloth. A kitchen floor is sequenced with the dishwasher and the sink. Keeping the sink where it is avoids a slab cut. Moving it is plumbing, and it is a different scope. The plank alternative, when you want a warmer floor in the bedrooms, is the luxury vinyl plank page linked below. We do not run interior tile out onto a driveway. A garage coating is a different service.' },
            ],
        },
        {
            h2: 'Where tile fits next to the rest of the house',
            blocks: [
                { p: ['The parent service is ', { t: 'flooring', to: '/services/flooring/' }, ', which also covers plank and wood. The Tampa city page is ', { t: 'flooring in Tampa', to: '/services/flooring/tampa/' }, '. A waterproof plank, and the moisture test that goes with it, is ', { t: 'luxury vinyl plank', to: '/services/flooring/luxury-vinyl-plank/' }, '. A garage slab that needs a coating is ', { t: 'epoxy flooring', to: '/services/epoxy-flooring/' }, '.'] },
                { p: ['Kitchens that are changing cabinets at the same time should be read with the ', { t: 'kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' }, ' guide. Those Sarasota benchmarks are defined kitchens, not a tile rate. Baths that are being rebuilt belong with the ', { t: 'bathroom remodel', to: '/services/bathroom-remodeling/' }, ' and the ', { t: 'bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' }, ' guide.'] },
                {
                    cards: [
                        { tag: 'Strong fit', name: 'Slab living areas', fact: 'Porcelain over a flat slab, with a membrane where the concrete is jointed.', note: 'The common floor in a Tampa or Bradenton house that wants a hard, cool surface.' },
                        { tag: 'Strong fit', name: 'Wet paths', fact: 'Tile the sheet rates for a wet interior, at the slider and in the dry zone of a bath.', note: 'The shower pan itself is a bathroom scope, with its own membrane and slope.' },
                        { tag: 'Poor fit', name: 'A moving crack', fact: 'Tile locked across a crack that is still opening will become the crack.', note: 'We stop. A membrane is for a tight joint, not for a slab that is losing support.' },
                        { tag: 'Poor fit', name: 'A glossy floor in a wet room', fact: 'A showroom shine is not a slip rating.', note: 'We follow the manufacturer use category. We do not guess a number.' },
                    ],
                },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a tile price for these rooms',
    quoteText: 'Tell us the city, the rooms, and whether the new floor is going over tile, carpet, or bare slab. We check flatness and the product sheet, then send the line-item proposal.',
    cta: 'Request a flooring estimate',
    faqs: [
        { q: 'How much does tile installation cost in Tampa Bay?', a: 'We do not publish a price per square foot. The carton is the smallest part of many jobs. Flatness repair, a crack-isolation membrane, removal, thresholds, and baseboards are the lines that move a Tampa or Sarasota number. You get them in a written proposal after the walk-through, under license CGC1542451.' },
        { q: 'Is porcelain or ceramic better in a Florida house?', a: 'Porcelain is the denser body and the one we specify on wet paths, including a lanai threshold and a bath floor outside the shower. Ceramic can be right in a dry room when the sheet allows it. The proposal names the body so the cartons cannot be swapped later.' },
        { q: 'What tile is best on a concrete slab?', a: 'A tile the slab can support. That means the slab is flat enough for the size you chose, joints and tight cracks are isolated when they need to be, and the mortar matches the sheet. Large format makes a wavy slab obvious. Small tile is the better face on a sloped shower floor.' },
        { q: 'Do you need a crack-isolation membrane under tile?', a: 'When the slab has control joints, a patched trench, or a tight crack that would telegraph through a rigid tile. A crack that is still moving, or a slab that is hollow, is not a membrane job. We say which one we are looking at before the tile is ordered.' },
        { q: 'Why does tile crack on Florida slabs?', a: 'Usually because the tile was locked to a joint or a crack, or because the thinset did not cover the center of a large piece. Humidity does not crack porcelain by itself. Movement under a rigid floor does. Building Science Corporation documents how finishes fail on wet or alkaline concrete. We treat the slab first.' },
        { q: 'Can you tile over existing tile?', a: 'Yes, when the old tile is bonded, the floor is flat, and the added height still clears the sliding doors, the dishwasher, and the toilet flange. Hollow tile comes up. We measure the stack before the order.' },
        { q: 'What grout should I use in a humid bathroom?', a: 'The grout named for that wet room, not the one that matched a photo. Cement grout is common and usually needs the sealer its sheet calls for. Epoxy resists stains and standing water and is harder to install. We do not mix systems in one room. The proposal names the product.' },
        { q: 'How do you handle the floor at a lanai door?', a: 'We keep exterior water from pitching back into the house. If the slab already slopes the wrong way, the new tile does not hide it. The proposal says whether the pitch is corrected or the new floor stops at a line that still drains out.' },
        { q: 'What is a DCOF, and does my tile need one?', a: 'DCOF is the wet slip measurement in ANSI A326.3. The manufacturer publishes the number and the use, such as interior wet. We match that sheet to the room. A glossy tile rated for a dry interior does not go on a shower floor or the wet side of a slider.' },
        { q: 'Does a tile floor need a permit?', a: 'A flooring replacement by itself usually does not. If the same project moves plumbing, opens a wall, or sits inside a larger permitted remodel, that permit covers the job. City addresses use the city building department. Unincorporated addresses use the county. A plumbing reset is done by a licensed plumbing specialty trade partner.' },
        { q: 'How long does tile installation take?', a: 'The schedule follows the square footage, the removal, the flatness repair, and the cure time the mortar sheet requires before grout and before furniture. A single room is not a whole house. We write the days on the proposal. We do not print a generic duration.' },
        { q: 'Can tile go in a condo?', a: 'On the ground floor, usually, once the association alteration form is signed. On an upper floor, only if the declaration allows a hard surface and we install the underlayment the association named. We do not guess a sound rating. Work hours and elevator protection are written when the building requires them.' },
        { q: 'Who installs the tile?', a: 'Brothers Remodelers installs the flooring under Florida license CGC1542451. If a toilet, a dishwasher, or a drain has to be reset, a licensed plumbing specialty trade partner does that connection. We coordinate it. The plumbing license is not the general contractor license.' },
        { q: 'What warranty covers the tile?', a: 'Two years on workmanship. The tile, the mortar, and the grout carry the manufacturer warranties we hand you at closeout. A wear warranty is not a promise against a slab that was never flat, which is why the prep is in the proposal.' },
        { q: 'Do you finance a tile floor?', a: 'Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. The proposal is still a scope and a price. Financing is a way to pay that price, not a change to the floor assembly.' },
    ],
    related: [
        { label: 'Flooring', to: '/services/flooring/' },
        { label: 'Luxury vinyl plank', to: '/services/flooring/luxury-vinyl-plank/' },
        { label: 'Flooring in Tampa', to: '/services/flooring/tampa/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/' },
        { label: 'Curbless and roll-in showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' },
        { label: 'Epoxy garage floors', to: '/services/epoxy-flooring/' },
    ],
};
