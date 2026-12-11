import {
    DATE,
    DBPR,
    FBC,
    HILLS,
    MANATEE,
    PASCO,
    PINELLAS,
    S553,
    S553_79,
    SARASOTA_CITY,
    SARASOTA_CO,
    TAMPA,
    byline,
} from './sources.js';

const sources = [
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: S553, label: 'Florida Statutes section 553.73, code edition by permit-application date' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: PINELLAS, label: 'Pinellas County' },
    { href: PASCO, label: 'Pasco County' },
    { href: MANATEE, label: 'Manatee County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: SARASOTA_CITY, label: 'City of Sarasota' },
];

export const countertopPage = {
    path: '/services/kitchen-remodeling/countertop-installation/',
    kind: 'service',
    date: DATE,
    h1: 'Countertop Installation in Tampa Bay & Sarasota: Quartz, Granite & More',
    metaTitle: 'Countertop Installation in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Quartz, granite, quartzite, and porcelain countertops in Tampa Bay and Sarasota. Templating, overhangs, and cutouts. The bid is written.',
    serviceType: 'Countertop installation',
    serviceName: 'Kitchen Remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/project-kitchen-island.webp',
    imageAlt: 'Kitchen island with a stone top, wood stools, and pendant lights',
    photo: '/images/project-kitchen-sink.webp',
    photoAlt: 'Kitchen sink and faucet set in a stone counter',
    crumbs: [
        { label: 'Services', to: '/services' },
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling' },
        { label: 'Countertop installation' },
    ],
    hero: 'Slab counters templated after the cabinets are set, for kitchens in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, with the sink and the cooktop cut to the fabricator’s rails.',
    byline,
    bylineNote: 'This page is the countertop. Cabinets, layout, and the rest of the kitchen are the kitchen remodeling page. We do not publish a price per square foot. The proposal after the template is the price.',
    answerHeading: 'Which countertop makes sense in a humid Gulf Coast kitchen?',
    answer: 'Quartz, granite, quartzite, and porcelain slabs all get installed in Tampa, St. Petersburg, Clearwater, Brandon, Riverview, Wesley Chapel, Bradenton, Lakewood Ranch, and Sarasota. They do not behave the same way once the air is wet and the sun hits a window. Quartz is an engineered slab. It does not need a sealer, and a hot pan or a long run of western sun can bother the resin. Granite and quartzite are natural stone. They are cut from the earth, they usually want a sealer, and a shop can sell one under the other’s name if nobody reads the stone. Porcelain is a sintered slab. It handles heat and sun well, and it is brittle at a sink cutout if the rails are too thin. The template is a laser measure taken after the cabinets are set and level, not a drawing from the old laminate. Island overhangs follow the slab maker’s span sheet, with steel or brackets when the sheet says the stone cannot cantilever. A licensed plumbing specialty trade partner disconnects and reconnects the sink. A licensed electrical specialty trade partner does the cooktop. Brothers Remodelers coordinates the kitchen under CGC1542451. The workmanship warranty is two years.',
    stats: [
        { num: '4 slabs', label: 'Quartz, granite, quartzite, and porcelain, compared on this page' },
        { num: 'After cabinets', label: 'When the laser template is taken, not from the old top' },
        { num: 'CGC1542451', label: 'Florida certified general contractor coordinating the kitchen' },
        { num: '2 years', label: 'Workmanship warranty on the installation' },
    ],
    sections: [
        {
            h2: 'Quartz, granite, quartzite, and porcelain in a Florida kitchen',
            blocks: [
                { p: 'Humidity is the background condition, not a special case. A kitchen in Largo that never sees salt spray still sits in air that is wet for months. A kitchen on a Sarasota key or a Clearwater beach block adds salt and ultraviolet at the window. The slab has to be chosen for that, and then detailed so the seams and the sink do not become the weak line.' },
                {
                    table: {
                        caption: 'Countertop materials for humid Tampa Bay and Sarasota kitchens',
                        columns: ['Slab', 'What it is', 'What humidity and sun do', 'What we write on the proposal'],
                        rows: [
                            ['Quartz', 'Stone aggregate bound in resin, made in a plant', 'Does not want a penetrating sealer. Resin can discolor with sustained heat or strong sun at a bare window', 'Brand, thickness, and that a hot pan is not a test we recommend'],
                            ['Granite', 'Natural igneous stone, every slab different', 'Pores can take oil and water if the sealer is skipped or worn out', 'The sealer schedule the stone actually needs, not a lifetime claim'],
                            ['Quartzite', 'Natural metamorphic stone, often harder than granite', 'Also porous. Shops sometimes label a resin slab or a soft stone as quartzite', 'A confirmation of what the slab is before it is cut, from the supplier’s identification'],
                            ['Porcelain', 'A sintered slab, often thinner than 3-centimeter stone', 'Stable in heat and ultraviolet. Brittle, so cutouts need the rails the maker prints', 'Thickness, edge, and the sink or cooktop the slab is rated to carry'],
                        ],
                    },
                },
                { p: 'Quartz is the slab most households in new Wesley Chapel and Lakewood Ranch kitchens ask about, because the pattern repeats and the surface does not take a sealer. That convenience has a limit. The resin is the binder. A pan straight off a burner, set on a bare quartz deck beside a sunny sliding door, is how a ring appears. We say that before the slab is ordered. We do not discover it after the first Thanksgiving. Dark quartz also shows dust. In a bright Florida kitchen that is a cleaning note, not a defect in the install.' },
                { p: 'Granite still belongs in houses that want a one-of-a-kind slab and a surface that can take a hotter pot. It is not maintenance-free. Water beads on a fresh sealer and soaks in when the sealer is gone. We name the sealer and the interval the stone supplier prints. We do not tell you the stone is sealed for life. Quartzite is the slab people confuse with quartz because the names share a root. Quartzite is quarried. It can be harder to cut, and it still has pores. If a sample looks like plastic and the price looks like a bargain, we ask the supplier what the stone is before a sink hole is cut in the wrong material. Porcelain slabs are the heat-and-sun answer, including a run that faces a west window in a Brandon or Sarasota great room. They are thin. The cabinet has to be flat, and the cutout has to leave the front and back rails the manufacturer allows. A porcelain top that cracks at the sink is usually a rail that was too narrow, or a cabinet that rocked, not a mystery in the clay.' },
            ],
        },
        {
            h2: 'Laser templating after the cabinets, not before',
            blocks: [
                { p: 'A slab is cut once. The template is the only chance to match the walls you actually have. Those walls, in a 1960s block house in south Tampa or a 1980s house in Pinellas, are rarely square. A laser template records the wall, the cabinet run, and the sink center after the boxes are set, scribed, and leveled. Templating from the old laminate, or from a plan that assumed the wall was straight, is how a splash misses by a quarter inch and the seam lands in the wrong place.' },
                { p: 'New cabinets have to be done before that visit. If we are replacing the boxes, the template waits until they are fastened and the fillers are in. If the old boxes are staying, they have to be tight to the wall and level across the run. A dip in a cabinet rail becomes a crack in a rigid slab, especially porcelain and a thin quartz. We shim or we say the boxes are not a base we will set stone on. The splash, the edge profile, the faucet holes, and the cooktop model are on the template drawing. A faucet chosen after the holes are cut is a second hole or a deck plate. We freeze those choices on the drawing you sign.' },
                { p: 'Shop time sits between the template and the install. A stock color can move faster than a slab that has to be pulled from a particular bundle so the vein continues across a seam. We tell you which one you bought. Seams are placed where the slab size forces them, and where a sink or a cooktop will not land on the joint. A seam through a sink rail is a break waiting for a heavy pot. The proposal shows the seam. It is not a surprise when the pieces come through the door.' },
                {
                    figure: {
                        src: '/images/kitchen.webp',
                        alt: 'Kitchen with light stone counters, an island, and a window over the sink',
                        caption: 'The template is taken from the finished cabinet run, including an island that will carry an overhang. Not a documented Brothers Remodelers project.',
                    },
                },
            ],
        },
        {
            h2: 'Island overhangs and the support the slab maker prints',
            blocks: [
                { p: 'An island in an open kitchen is where people lean. The overhang that makes a knee space for stools is a cantilever. How far a given slab can stick past the cabinet without a bracket is a number on that manufacturer’s span sheet, for that thickness. It is not a single number we apply to quartz, granite, quartzite, and porcelain alike. A 3-centimeter quartz and a 12-millimeter porcelain are different structures. We read the sheet for the slab you bought. If the stools you want sit past that span, the proposal includes steel, brackets, or a knee wall. A pretty overhang with no support is how a slab cracks when someone drops onto a stool.' },
                { p: 'The support has to be in the drawing before the stone is cut, because the bracket location can change the cabinet and the electrical for a pop-up outlet. Brackets that land in the knee, where a shin hits them, are the wrong brackets. A hidden steel frame is the usual fix on a deep overhang. It is coordinated with the cabinet box so the steel is not an afterthought screwed into a finished end panel. Dishwashers under a standard run need the clearance the appliance prints, including the door arc. An overhang that blocks the dishwasher door is a layout error we catch at template, not at the first load of dishes.' },
                {
                    table: {
                        caption: 'What decides whether an island overhang needs more than the cabinet',
                        columns: ['Check', 'Why it is not a guess', 'What changes the price'],
                        rows: [
                            ['Manufacturer span sheet', 'Thickness and material change the cantilever the maker allows', 'A deeper stool space than that sheet allows'],
                            ['Point loads', 'A stool, a mixer, or a person leaning is not a uniform load', 'Steel or brackets when the sheet requires them'],
                            ['Seam location', 'A seam in the cantilever is a hinge', 'An extra slab, or a seam moved back over the cabinet'],
                            ['Dishwasher and outlets', 'The door and any pop-up power have to clear the overhang', 'A cabinet change before the stone is cut'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Sink and cooktop cutouts, and the trades that reconnect them',
            blocks: [
                { p: 'A cutout removes the middle of the slab and leaves rails at the front and the back. Those rails are what keep the sink from folding the stone. The fabricator has a minimum rail for that slab and that sink. An undermount sink hangs from the stone or from a support the sink maker prints. A top-mount sink carries itself on the deck and still needs a cutout that matches the template, not a hole that was traced by eye. We name the sink model on the template. A different sink on install day does not fit the hole.' },
                { p: 'The cooktop is the same problem with heat added. The cutout has to match the model, including the radius at the corners the maker draws. A cooktop that needs a minimum distance to a combustible wall, or to a tall cabinet, is checked before the hole is cut. The electrical connection is not part of the stone. A licensed electrical specialty trade partner disconnects the old cooktop and reconnects the new one, on a circuit that matches the appliance. A gas cooktop is a licensed specialty trade partner for the gas piping, coordinated by Brothers Remodelers, not a fitting we loosen and call finished.' },
                { p: ['The sink is plumbing. The dishwasher, the disposal, and the supply lines come off before the old top leaves, and they go back on after the new top is set. A licensed plumbing specialty trade partner does that work. If the sink moves, even a few inches, the drain and the supplies move with it, and that is a permit question under Florida Statutes section 553.79. A top-only replacement that leaves the sink, the cooktop, and the connections in the same place is a different scope, and we confirm with the building department whether that city or county wants a filing. City of Tampa parcels use the ', { t: 'city', href: TAMPA }, '. Unincorporated Hillsborough uses ', { t: 'Hillsborough County', href: HILLS }, '. Pinellas, Pasco, Manatee, and Sarasota split the same way between city limits and the county: ', { t: 'Pinellas', href: PINELLAS }, ', ', { t: 'Pasco', href: PASCO }, ', ', { t: 'Manatee', href: MANATEE }, ', ', { t: 'Sarasota County', href: SARASOTA_CO }, ', and the ', { t: 'City of Sarasota', href: SARASOTA_CITY }, '.'] },
            ],
        },
        {
            h2: 'Seams, edges, and a kitchen that stays flat',
            blocks: [
                { p: 'The install day is a fit, not a remodel of the cabinets. Pieces are dry-fitted, seams are pulled tight with the adhesive the slab system wants, and the top is checked for rocking before anyone calls it done. A slab that rocks on a high corner will crack later, often at a cutout. We correct the cabinet or we shim in a way the stone maker allows. We do not fill a rocking top with caulk and leave. Caulk at the wall is a finish joint. It is not the structure.' },
                { p: 'Edges are the profile you picked: eased, half-bullnose, mitered waterfall. A waterfall leg is a second piece with a miter, and the floor has to be considered so the leg does not swing past the cabinet and miss the tile. Outlets in a backsplash are cut or the splash is scribed around them. A splash that covers an outlet is a fail. Backsplash tile, if it is part of the kitchen, goes in a sequence we write down so the stone and the tile meet on a line, not in a pile of caulk.' },
                { p: ['The rest of the kitchen, including cabinets and layout, is ', { t: 'kitchen remodeling', to: '/services/kitchen-remodeling/' }, '. New doors on boxes that are staying are ', { t: 'cabinet refacing', to: '/services/cabinet-refacing/' }, '. A full cabinet install is a different scope from a top-only day, and the template still waits until those boxes are set. Published room benchmarks, which are not a countertop price, are on the ', { t: 'kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' }, ' page.'] },
            ],
        },
        {
            h2: 'What we will not put on the invoice',
            blocks: [
                { p: 'We will not call a resin slab quartzite. We will not set stone on cabinets that twist. We will not invent a square-foot price for “quartz installed in Florida,” because the slab grade, the edge, the number of cutouts, the splash, and a moved sink are different jobs. The written proposal after the template is the price. Allowances, if a slab has not been picked, are labeled as allowances, and the difference is a written change before the stone is cut.' },
                { p: ['The license on the kitchen is CGC1542451, on the ', { t: 'DBPR record', href: DBPR }, '. Plumbing and electrical are licensed specialty trade partners. Their licenses are not the general contractor license. Workmanship on the installation we coordinate is two years. The slab and the sink carry the manufacturer warranties. Financing, when the kitchen is larger than a top swap, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The Florida Building Code edition is the one in force for the permit-application date. The 9th Edition (2026) takes effect December 31, 2026, as described by the ', { t: 'Florida Building Commission', href: FBC }, ' and ', { t: 'section 553.73', href: S553 }, '.'] },
                {
                    cards: [
                        { tag: 'Do', name: 'Read the span sheet', fact: 'Overhang support follows the slab you bought.', note: 'A stool space past that sheet gets steel or brackets.' },
                        { tag: 'Do', name: 'Name the sink first', fact: 'The cutout is cut for a model, not for a category.', note: 'A different sink on install day does not fit.' },
                        { tag: 'Do not', name: 'Template the old laminate', fact: 'Walls in these houses are out of square.', note: 'The laser visit is after the cabinets are level.' },
                        { tag: 'Do not', name: 'Treat porcelain like 3-centimeter quartz', fact: 'The rails and the flatness requirement change.', note: 'A thin slab shows a twisted cabinet immediately.' },
                    ],
                },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a price for new countertops',
    quoteText: 'Tell us the city, whether the cabinets are staying, and which slab you are considering. We look at the runs and the sink, then send a line-item proposal. The template locks the cutouts before the stone is cut.',
    cta: 'Request a kitchen estimate',
    faqs: [
        { q: 'How much does countertop installation cost in Tampa Bay?', a: 'The local price is the written proposal after we see the runs and, when the cabinets are ready, after the template. Slab, thickness, edge, splash, seams, cutouts, and whether the sink or the cooktop moves are the lines. We do not publish a price per square foot for quartz in Sarasota or granite in Tampa. A national average would hide the cutout and the overhang.' },
        { q: 'Is quartz better than granite in a Florida kitchen?', a: 'They fail differently. Quartz does not take a penetrating sealer, and the resin can mark under a hot pan or strong sun. Granite can take more heat and needs a sealer because it is porous. Humidity does not pick a winner. The window, the cooking habits, and whether you will reseal are the decision. Both are installed here. The proposal names which one.' },
        { q: 'What is the difference between quartz and quartzite?', a: 'Quartz on a countertop order is an engineered slab bound with resin. Quartzite is a natural stone. The names get swapped in showrooms. Quartzite is still porous and wants a sealer. We ask the supplier to identify the slab before it is cut, so a resin product is not sold under a stone name, and a soft stone is not sold as quartzite.' },
        { q: 'Is porcelain a good countertop in the humidity?', a: 'Porcelain slab is stable in heat and ultraviolet, which matters on a run that faces a west window. It is thinner and more brittle than a 3-centimeter stone. The cabinets have to be flat, and the sink rails have to meet the manufacturer’s minimum. We do not treat it as a drop-in substitute for thick quartz.' },
        { q: 'When do you template the counters?', a: 'After the cabinets are set, fastened, and level. A laser template taken from the old laminate, or from a plan, misses the out-of-square walls in older Tampa and Pinellas houses. Faucet holes, the sink model, and the cooktop model are frozen on that drawing. Tempered decisions after the cut are new holes or a new piece.' },
        { q: 'How long does countertop installation take?', a: 'Install day is the set, the seams, and the reconnect. The calendar before that day is the template and the shop, which is longer when the slab is a specific bundle instead of a stock color. We write those days after the cabinets are ready. We do not publish one duration for a top swap and a kitchen that is still waiting on boxes.' },
        { q: 'How far can an island overhang without support?', a: 'As far as that slab manufacturer’s span sheet allows for that thickness, and no farther. Quartz, granite, quartzite, and porcelain do not share one number. If the stools sit past the sheet, the proposal includes steel, brackets, or a knee wall. A seam in the cantilever is avoided. We do not invent a universal inch limit and call it code.' },
        { q: 'Who reconnects the sink and the cooktop?', a: 'A licensed plumbing specialty trade partner reconnects the sink, the dishwasher, and the disposal. A licensed electrical specialty trade partner reconnects an electric cooktop. Gas piping is a licensed specialty trade partner for gas. Brothers Remodelers coordinates them under CGC1542451. Those licenses are not the general contractor license.' },
        { q: 'Do I need a permit to replace countertops?', a: 'A top that leaves the sink and the cooktop connections where they are is confirmed with the building department, because cities differ. Moving the sink or changing the cooktop circuit is an alteration. Florida Statutes section 553.79 is the permit statute. We file when the work changes plumbing or electrical. A Tampa mailing address in Brandon is often Hillsborough County, not the City of Tampa.' },
        { q: 'Can you set a new top on my old cabinets?', a: 'Only if the boxes are tight to the wall, level, and stiff enough for the slab. A dipped rail or a twisted corner becomes a crack, especially in porcelain. We shim or we tell you the boxes are not a base we will set stone on. Refacing doors is a different page. It does not, by itself, level a rail.' },
        { q: 'Where should the seams go?', a: 'Where the slab size forces them, and not through a sink rail or a cooktop cutout. You see the seam on the template drawing before the stone is cut. A vein-matched seam costs more slab and more shop time. It is a line on the proposal, not a promise that every slab can hide a joint.' },
        { q: 'Will Florida sun fade a quartz counter?', a: 'Strong ultraviolet at an uncovered window can affect the resin in some quartz. We ask about the window before a light color is ordered for that run, and we do not promise that every brand is inert in a west-facing Sarasota kitchen. Porcelain is the slab we discuss when sun is the main exposure. A manufacturer fade claim is whatever that product sheet says, quoted, not invented.' },
        { q: 'Do granite counters need to be sealed in this climate?', a: 'If the stone is porous, yes. The interval is the one the supplier prints for that stone, not a slogan. Water that soaks in, instead of beading, is the field check. Quartz does not get a penetrating granite sealer. Putting the wrong sealer on the wrong slab is how a finish hazes. The proposal names the product.' },
        { q: 'Can the backsplash be part of the same job?', a: 'Yes. The sequence is written so the stone and the tile meet on a line. Outlets stay usable. A splash that covers a receptacle is redone. Tile on the walls of a kitchen is a different trade sequence from the slab, and it is priced as its own line, not buried in the square footage of the top.' },
        { q: 'What warranty covers the countertops?', a: 'Two years on workmanship under CGC1542451. The slab, the sink, and the cooktop carry their manufacturer warranties. Financing, if the work is part of a larger kitchen and you want it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The code edition follows the permit-application date, with the 9th Edition taking effect December 31, 2026.' },
    ],
    related: [
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
        { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
        { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
        { label: 'Kitchen remodeling in Venice', to: '/services/kitchen-remodeling/venice/' },
        { label: 'Kitchen remodeling in Palm Harbor', to: '/services/kitchen-remodeling/palm-harbor/' },
        { label: 'Outdoor kitchens', to: '/services/outdoor-kitchens/' },
    ],
};
