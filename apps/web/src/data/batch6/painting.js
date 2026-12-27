import { DATE, DBPR, S720, SARASOTA_CITY, SARASOTA_CO, byline } from '../batch5/sources.js';

const sources = [
    { href: SARASOTA_CITY, label: 'City of Sarasota' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: S720, label: 'Florida Statutes section 720.3035' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const paintingSarasotaPage = {
    path: '/services/painting/sarasota/',
    kind: 'city',
    date: DATE,
    h1: 'Painters in Sarasota, FL',
    metaTitle: 'Painters in Sarasota, FL | Brothers Remodelers',
    metaDescription: 'Painters in Sarasota for stucco, salt air, and HOA colors on Siesta Key, Lido, Palmer Ranch, and Lakewood Ranch. License CGC1542451.',
    serviceType: 'House painting',
    serviceName: 'Painting',
    defaultCity: 'Sarasota County',
    image: '/images/service-painting.webp',
    imageAlt: 'Two people in work jeans holding a paint roller and brushes',
    photo: '/images/stucco-texture.webp',
    photoAlt: 'Close view of a textured stucco wall, the surface most Sarasota repaints start on',
    crumbs: [
        { label: 'Painting', to: '/services/painting' },
        { label: 'Sarasota' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who paints houses in Sarasota?',
    answer: 'Brothers Remodelers paints Sarasota houses, on the island and inland. The work is a wash, stucco repair, primer, and a coating meant for salt air and sun. An HOA color approval is separate from any building permit. The City of Sarasota and unincorporated Sarasota County are different desks when a permit exists.',
    stats: [
        { num: 'Stucco', label: 'Most exteriors here are masonry, not wood lap siding' },
        { num: 'Salt and sun', label: 'Barrier-island walls and inland walls are not the same exposure' },
        { num: 'HOA', label: 'Color review is the association, not the building department' },
        { num: '2 years', label: 'Workmanship warranty on the painting we perform' },
    ],
    sections: [
        {
            h2: 'Sarasota walls are a prep job',
            blocks: [
                { p: ['The parent service is ', { t: 'painting', to: '/services/painting/' }, '. A Sarasota exterior is usually stucco over block. Chalk, hairline cracks, failed caulk at windows, and rust at lintel ties are the work, not the color chip. Pressure washing comes first, then the dry time, then the repairs. Paint over chalk is why a new coat peels in one season.'] },
                { p: 'Siesta Key and Lido Key take salt and ultraviolet light that Palmer Ranch and much of Lakewood Ranch do not. The same product line can still be right, with a different film build and a different primer on bare masonry. A wall that faces the Gulf and a wall that faces a golf course are specified separately when the chalk and the cracks say so.' },
                { p: 'Elastomeric coatings bridge hairline stucco cracks and shed water when the manufacturer allows that use on the wall. They are a thick film. They are the wrong product on a wall that needs to breathe or on a detail the sheet does not list. Acrylic masonry coatings are the other common path. The proposal names the product, the sheen, and the number of coats.' },
            ],
        },
        {
            h2: 'City, county, and the association color book',
            blocks: [
                { p: ['Addresses inside the City of Sarasota are a city matter when a permit exists at all. Most color changes do not need a building permit. Rot repair, stucco rebuild, and window replacement do, and those are separate scopes. Unincorporated Sarasota County, including much of the area around Palmer Ranch, is ', { t: 'Sarasota County', href: SARASOTA_CO }, '. The city site is ', { t: 'sarasotafl.gov', href: SARASOTA_CITY }, '. Lakewood Ranch spans the county line. The Manatee side and the Sarasota side are not the same building department, and the association is a third reviewer.'] },
                { p: ['Homeowner association architectural control for many communities sits under Florida Statutes section 720.3035. The statute is ', { t: 'section 720.3035', href: S720 }, '. A color the paint store will sell can still be a color the association has not approved. We do not start an exterior until that approval is in hand when the community requires it. Interior paint does not go through that book.'] },
                { p: 'Caulk is part of the paint job at windows, at penetrations, and at dissimilar materials. A bead over a failed joint that was not cut out fails again. Primer goes on bare stucco, on patches, and on stains that will bleed. Two finish coats go on the clean surface the proposal described, not on a wall that is still damp from the wash.' },
                {
                    table: {
                        caption: 'Sarasota painting locations and the review that usually applies',
                        columns: ['Place', 'Exposure', 'Typical reviewer besides the owner', 'Building permit'],
                        rows: [
                            ['Siesta Key and Lido', 'Salt and strong sun', 'Association if the community has one, plus the city or county of the parcel', 'Usually none for color alone'],
                            ['City of Sarasota mainland', 'Humid, less salt than the keys', 'City only if a repair needs a permit', 'Color alone is usually not a permit'],
                            ['Palmer Ranch', 'Inland sun and summer rain', 'Association architectural review', 'County if the parcel is unincorporated and a repair is permitted work'],
                            ['Lakewood Ranch', 'Inland, master planned', 'Association, and the county of the lot', 'Depends on the parcel and on whether stucco or wood is being rebuilt'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Interiors, ceilings, and what is excluded',
            blocks: [
                { p: 'Interior work in Sarasota houses is humidity, not salt. Baths and kitchens need a coating that can be washed. A ceiling stain from an old leak is primed with a stain blocker after the leak is actually fixed. Painting over an active leak is not a paint scope. Drywall repair, when the board is soft, is the drywall trade and a different proposal.' },
                { p: 'Cabinet painting is a different surface from a wall. Doors come off, boxes are cleaned, and the coating is one made for that substrate. It is not the same film as an exterior elastomeric. If the boxes themselves are swollen, the cabinet installation page is the right scope, not a coat of paint.' },
                { p: 'Workmanship is warranted for two years. The coating warranty is the manufacturer document for the product we applied, and it depends on the prep the sheet required. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The contractor license is CGC1542451.' },
                { sources },
            ],
        },
        {
            h2: 'What the walk-through writes down',
            blocks: [
                { p: 'We count elevations, not a single square-foot guess from the street. A two-story wall on the Gulf side of Siesta Key is a lift or a careful ladder plan, and that access is a cost. A one-story ranch in Palmer Ranch is a different day. Fascia, soffit, and the band under a screen cage are called out if they are in the paint scope. A cage that has to be masked so overspray does not hit the pool is time, and it is written down.' },
                { p: 'Shutters, sconces, and house numbers come off when the finish needs to go behind them. If an association wants the hardware to stay, we cut in. The proposal says which. Window tracks are kept clean. A slider sill full of paint is a callback we would rather not create. The impact-door page is the right place if the opening itself is being replaced rather than painted around.' },
                { p: 'Stucco cracks that are structural, a bulging band, or a rust stain that keeps returning from a corner iron are not a caulk-and-coat repair. Those get called out for a mason or for a closer look before paint is promised to hide them. Hairline map cracking is the crack an elastomeric or a flexible acrylic is often asked to bridge, and only when the product sheet allows it on that substrate.' },
                { p: 'Color samples are brushed out on the actual wall, in the actual light, not chosen from a phone screen. Gulf light washes out a color that looked deep in the store. We leave the sample long enough to see it morning and afternoon when the owner can. The association submittal uses the same color name and number, so the approval and the cans match.' },
                { p: 'Interior rooms are listed one by one. Ceilings, walls, trim, and doors can be different sheens. A bath ceiling in a house without a reliable fan may need a coating that can handle moisture. Closet interiors are included only when the line says so. Empty houses paint faster than furnished ones. Protection of floors and of a stone counter is in the labor, not assumed.' },
                { p: 'Lead-safe work practices apply if the house is old enough and the surface disturbance triggers them. The year of the house is checked before anyone sands freely. If testing is required, it is a line before production. Most stucco repaints on 1990s and 2000s houses are not that path. A 1950s bungalow on the mainland can be. The proposal names the path.' },
                { p: 'Weather is the schedule. Exterior paint needs a dry wall and a forecast that will not rain on a fresh film. Summer afternoons in Sarasota stop an exterior day more often than the crew does. The proposal gives a window, not a promise that every elevation is finished on a Tuesday in August. Interior work can continue when the outside cannot.' },
                { p: 'At the end we walk the elevations with the owner, note holidays in the cut line, and touch up while the job is open. The product cans and the batch notes stay with the closeout so a later touch-up is the same coating. Two years of workmanship covers the application. Peel from a wall that was painted wet is on us. Peel from a new leak in a window above the wall is the window, and we will say so. A repaint that includes fascia and soffit on a two-story key house also lists the lift, because access is part of the price and not a verbal extra.' },
            ],
        },
    ],
    quoteHeading: 'Get a Sarasota painting price',
    quoteText: 'Tell us interior, exterior, or both, and whether an association has to approve the color. We walk the walls and send a line-item proposal.',
    cta: 'Request a painting estimate',
    faqs: [
        { q: 'Do you paint houses in Sarasota?', a: 'Yes. Brothers Remodelers paints in the city and in Sarasota County under CGC1542451, including barrier-island houses and inland communities such as Palmer Ranch and Lakewood Ranch.' },
        { q: 'Is a color change a building permit?', a: 'Usually no. Rebuilding stucco, replacing rotten wood, or changing a window is the permit. We separate those scopes from the paint.' },
        { q: 'Who approves the exterior color?', a: 'The association, when the community requires architectural review. That approval is not a city permit. We wait for it before exterior work starts.' },
        { q: 'Why does Siesta Key need a different spec than Palmer Ranch?', a: 'Salt and ultraviolet exposure are harder on the keys. The product may be in the same family, with a different primer and film build where the wall is bare or chalked.' },
        { q: 'What is an elastomeric coating?', a: 'A thick masonry coating that can bridge hairline stucco cracks when the manufacturer lists that use. It is not the right film for every wall. The proposal names the product.' },
        { q: 'Do you pressure wash first?', a: 'Yes on exteriors. The wall then dries before primer and paint. Paint over a damp or chalked wall is why coats fail.' },
        { q: 'Do you caulk and prime?', a: 'Yes. Failed joints are cut out and recaulked. Bare stucco and patches are primed. Finish coats go on that surface.' },
        { q: 'Can you paint the interior of a Sarasota condo?', a: 'Yes. Interior paint does not go through the exterior color book. Building rules for hours and elevator protection are followed when the association has them.' },
        { q: 'Will you paint over a ceiling stain?', a: 'After the leak is fixed and a stain-blocking primer is used. An active leak is not a paint project.' },
        { q: 'Is cabinet painting included?', a: 'It can be, as its own surface and its own line. Swollen cabinet boxes are a cabinet installation, not a paint coat.' },
        { q: 'How is Lakewood Ranch permitted?', a: 'The lot is in Sarasota County or Manatee County, and the association reviews the exterior. We start with the parcel, then the architectural application.' },
        { q: 'What warranty covers the paint?', a: 'Two years on workmanship. The coating manufacturer warranty follows the product sheet and the prep that sheet required.' },
        { q: 'Can the job be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'Do you paint in Tampa as well?', a: 'Yes. The Tampa painting page covers that city. This page is written for Sarasota exposures and associations.' },
        { q: 'What should two paint bids both list?', a: 'Wash, repairs, primer, product name, number of coats, and whether the association color approval is already in hand.' },
    ],
    related: [
        { label: 'Painting', to: '/services/painting/' },
        { label: 'Painting in Tampa', to: '/services/painting/tampa/' },
        { label: 'Stucco in Tampa', to: '/services/stucco/tampa/' },
        { label: 'Drywall repair in Tampa', to: '/services/drywall/tampa/' },
        { label: 'Cabinet installation', to: '/services/kitchen-remodeling/cabinet-installation/' },
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
    ],
};
