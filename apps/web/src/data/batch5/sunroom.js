import {
    CVV, CVV_2014, CVV_SUN, DATE, DBPR, FBC, FEMA_MSC, NOTE, S553_79, S713, SARASOTA_CO, TAMPA, byline,
} from './sources.js';

const sources = [
    { href: CVV_SUN, label: 'Cost vs. Value sunroom addition specification, June 20, 2025' },
    { href: CVV_2014, label: '2014 Cost vs. Value Report, Des Moines market page, Journal of Light Construction' },
    { href: CVV, label: '2025 Cost vs. Value Report, Sarasota, Florida' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135, notice of commencement' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const sunroomCostPage = {
    path: '/guides/sunroom-lanai-addition-cost-florida/',
    kind: 'guide',
    date: DATE,
    h1: 'Sunroom Addition Cost in Tampa Bay & Sarasota',
    metaTitle: 'Sunroom Addition Cost in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Sunroom addition cost in Tampa Bay and Sarasota: the 2025 slab specification and a labeled 2014 published job cost. The proposal is written.',
    serviceType: 'Sunroom addition',
    serviceName: 'Sunroom or lanai',
    defaultCity: 'Sarasota County',
    image: '/images/glass-house.webp',
    imageAlt: 'Glazed room with a view to the outdoors',
    photo: '/images/patio-sliders.webp',
    photoAlt: 'Large glazed opening on a house, the kind of wall a sunroom addition has to engineer',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Sunroom addition cost' },
    ],
    hero: '',
    byline,
    bylineNote: NOTE,
    answerHeading: 'How much does a sunroom addition cost in Tampa Bay?',
    answer: 'The June 20, 2025 Cost vs. Value specification is a 200-square-foot sunroom on a slab, with footings, post-and-beam framing, and glazed walls and roof. The 2014 report listed that project at $72,034 in Des Moines, not in Sarasota. The written on-site proposal sets the exact price for your house.',
    stats: [
        { num: '$72,034', label: '2014 Cost vs. Value sunroom job cost, Des Moines market, not Sarasota' },
        { num: '200 sq ft', label: 'The June 20, 2025 published specification size' },
        { num: 'Slab', label: 'That specification uses footings and a slab-on-grade' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'The published specification, and the dollar that is not local',
            blocks: [
                { p: ['The June 20, 2025 project description builds a 200-square-foot sunroom addition on footings and a slab-on-grade foundation. Walls are post and beam, exposed on the interior. Wall glazing is vinyl or aluminum-clad awning and casement windows with low-E laminated or tempered glass and screens. The roof glazing is ten large aluminum-clad venting skylights. The floor is quarry tile or equal, non-glass areas are insulated, and the room gets a ceiling fan and movable shades. That text is the ', { t: 'sunroom addition specification', href: CVV_SUN }, '.'] },
                { p: ['The 2025 Sarasota market table does not publish a job cost for that sunroom project. The dated dollar we can cite is older and from another market. The 2014 Cost vs. Value page for Des Moines lists a sunroom addition job cost of $72,034 as the first figure on that row. See the ', { t: '2014 Des Moines page', href: CVV_2014 }, '. It is not a Tampa Bay or Sarasota bid, and it is not a 2025 figure. The ', { t: '2025 Sarasota table', href: CVV }, ' is where we check which projects that year actually priced.'] },
                { p: ['The service page for the work is ', { t: 'sunrooms and lanais', to: '/services/sunrooms-lanais/' }, '. A screen cage over a pool is a different structure and a different page. Brothers Remodelers builds the permitted room under CGC1542451. A licensed HVAC specialty trade partner ties in cooling when the room is conditioned.'] },
            ],
        },
        {
            h2: 'Three-season, four-season, and a screened lanai',
            blocks: [
                { p: 'A screened lanai keeps insects out and sheds some rain. It is not a room you air-condition. A three-season sunroom is enclosed and glazed but is not held to indoor temperature year round. A four-season room is conditioned space: insulation, glazing that can meet the energy path the permit requires, and a mechanical system sized for the glass. The proposal uses one of those names and defines it. Mixing them is how a screen cage gets sold as a sunroom.' },
                { p: 'Glass area is the engineering problem on the Gulf Coast. Wind load, opening protection where the code requires it, and water at the sill are the design. Laminated or tempered glass in the published specification is a product note, not a promise that a catalog sunroom kit meets the design pressure at a barrier-island address. The engineer stamps the drawings for the parcel.' },
                { p: 'The sunroom has its own roof structure in that specification, including roof glazing. That roof is part of the addition. It is not a project to strip and replace the existing house roof. If the tie-in needs flashings where the new roof meets the old wall, those flashings are in the addition scope. The rest of the house roof is outside this contract.' },
                {
                    table: {
                        caption: 'Lanai, three-season room, and four-season sunroom',
                        columns: ['Type', 'Conditioned', 'Typical structure', 'Mechanical'],
                        rows: [
                            ['Screened lanai', 'No', 'Aluminum or wood frame and mesh', 'None, unless you add fans only'],
                            ['Three-season room', 'No, or only lightly', 'Glazed walls, limited insulation', 'Often none, or a small unit you accept will not hold a setpoint in August'],
                            ['Four-season sunroom', 'Yes', 'Insulated frame, rated glazing, real tie-in', 'Mini-split or a ducted tie-in by a licensed HVAC partner'],
                            ['Published 2025 spec', 'Described as an addition', 'Slab, footings, post and beam, roof glazing', 'Ceiling fan in the spec; cooling is a local decision'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Footings, flood zones, and the existing house',
            blocks: [
                { p: ['The 2025 specification uses footings and a slab-on-grade. Many houses in Hillsborough, Pinellas, and Sarasota already sit on a monolithic slab. Tying a new slab to an old one, and keeping water out of that joint, is the local detail. In a Special Flood Hazard Area the finished floor may have to meet a flood elevation. The map is the ', { t: 'FEMA Flood Map Service Center', href: FEMA_MSC }, '. A sunroom built at the old patio elevation can be the wrong floor if the permit says otherwise.'] },
                { p: 'HOA setbacks and lot coverage apply before the concrete truck is scheduled. Lakewood Ranch, Palmer Ranch, and many Pinellas associations review the massing and the screen or glass color. That review is not the building permit. Both can be required. The proposal lists which one is in hand before construction starts.' },
                { p: 'A mini-split is often the clean mechanical answer because it does not steal capacity from an old air handler that was never sized for a glass room. A ducted tie-in is possible when the existing system has capacity and a path for a new supply. Either way, a licensed HVAC specialty trade partner does the mechanical work. Electrical for the unit is a licensed electrical specialty trade partner.' },
            ],
        },
        {
            h2: 'Permits and the price you can compare',
            blocks: [
                { p: ['An addition is permitted work under Florida Statutes section 553.79. The edition of the Florida Building Code in force on the application date governs that permit. City limits and the unincorporated county are different reviewers. ', { t: 'Sarasota County', href: SARASOTA_CO }, ' and the City of Sarasota do not share one desk. ', { t: 'tampa.gov', href: TAMPA }, ' is the city, not a mailing address in Brandon. When the contract is over $5,000, the notice of commencement rules in section 713.135 apply. The statute is ', { t: 'section 713.135', href: S713 }, '.'] },
                { p: 'Compare bids on the same room. Ask each proposal to name three-season or four-season, the slab detail, the design pressure, whether impact glazing is included, who provides cooling, and whether HOA drawings are included. A kit price that excludes the foundation and the tie-in is not comparable to the published specification, which includes footings and a slab.' },
                { p: 'Workmanship is warranted for two years. Glazing and equipment follow the manufacturer warranties in the closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The license record is linked with the sources below.' },
                { sources },
            ],
        },
        {
            h2: 'What a comparable sunroom proposal lists',
            blocks: [
                { p: 'A useful proposal names the floor area, the foundation, the glazing, and the mechanical plan in separate lines. The 200-square-foot published specification is a size, not a promise that your patio is that size. A 12-by-16 lanai and a 16-by-20 family sunroom do not share a footing count. The engineer drawing, not the brochure rendering, is what the permit sees.' },
                { p: 'Insulation at the non-glass kneewalls and at the roof edges is what keeps a four-season room from being a greenhouse that the air conditioner cannot dry. Low-E glass in the specification cuts some heat. It does not remove the need for a load calculation. A licensed HVAC partner sizes the mini-split or the duct run to that glass, including the afternoon sun on a west wall in Sarasota or a south wall in Tampa.' },
                { p: 'Existing sliders that will become the opening into the new room may themselves be non-impact glass. If that wall is in a wind-borne debris region, the new opening protection is part of the addition, not a later surprise. The impact sliding door page is the product conversation for that opening. The sunroom contract should say whether those doors are in this price.' },
                { p: 'Drainage at the new slab is the detail Florida rain tests first. The slab slopes away from the house, the joint at the old slab is flashed, and a downspout from the new roof does not dump onto the old footing. A sunroom that holds a puddle at the door is a grading miss. Irrigation heads that spray the new sill are moved before the glazing is set.' },
                { p: 'Neighbors, easements, and a pool cage already on the lot can block the footprint the sketch wants. If a screen cage has to come down for the sunroom to land, that demolition is a line. It is not assumed to be free. The pool enclosure page covers a cage that stays. This cost guide is the glazed room.' },
            ],
        },
    ],
    quoteHeading: 'Get a sunroom price for this lot',
    quoteText: 'Tell us screened lanai or a room you want to cool. We look at the slab, the flood zone, and the tie-in, then send a line-item proposal.',
    cta: 'Request a sunroom estimate',
    faqs: [
        { q: 'How much does a sunroom addition cost in Florida?', a: 'The June 20, 2025 specification describes a 200-square-foot slab sunroom. The 2014 Des Moines job cost for a sunroom addition was $72,034. The 2025 Sarasota table does not price it. The proposal does.' },
        { q: 'Is $72,034 a Sarasota price?', a: 'No. It is the 2014 Cost vs. Value job cost on the Des Moines market page. It is not a Tampa Bay bid and it is not a 2025 number.' },
        { q: 'What does the 2025 specification include?', a: 'Footings, a slab-on-grade, post-and-beam walls, glazed walls and roof skylights, insulation at non-glass areas, a ceiling fan, shades, and a tile floor. Cooling is a separate local decision.' },
        { q: 'Is a screened lanai the same price?', a: 'No. A screen cage is a different structure. It is not the glazed, slab sunroom in that specification. The service page separates the two.' },
        { q: 'Can the room be air-conditioned?', a: 'Yes when it is designed as conditioned space. A licensed HVAC specialty trade partner installs a mini-split or a ducted tie-in. The glass load has to be in the calculation.' },
        { q: 'Do you replace the house roof as part of a sunroom?', a: 'The addition includes its own roof and the flashing where it meets the house. Replacing the rest of the house roof is outside this scope.' },
        { q: 'What if the lot is in a flood zone?', a: 'The FEMA map and the local flood ordinance set the floor. A patio slab at the old elevation may not be an acceptable finished floor. We check the map before the foundation is drawn.' },
        { q: 'Does an HOA have to approve it?', a: 'Often, yes, and that review is separate from the building permit. The proposal says which approval is included.' },
        { q: 'Who engineers the wind load?', a: 'A design professional stamps the drawings for the design pressure at the address. A catalog kit is not a stamp.' },
        { q: 'Which building department permits it?', a: 'The city or the county that owns the parcel. A Tampa or Sarasota mailing address is not the test.' },
        { q: 'How is this different from a home addition?', a: 'A sunroom is an addition dominated by glass. A primary-suite or family-room addition has ordinary walls and a different published cost row. Both are permitted additions.' },
        { q: 'What warranty applies?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties on glazing and mechanical equipment.' },
        { q: 'Can the project be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'Who builds it?', a: 'Brothers Remodelers coordinates the addition under CGC1542451. HVAC and electrical work are licensed specialty trade partners.' },
        { q: 'Where do I read about screen cages?', a: 'On the sunrooms and lanais service page, and on the pool enclosure page if the cage is over water.' },
    ],
    related: [
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
        { label: 'Pool enclosures', to: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
        { label: 'Home additions', to: '/services/home-additions/' },
        { label: 'Impact sliding glass doors', to: '/services/doors/impact-sliding-glass-doors/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
    ],
};
