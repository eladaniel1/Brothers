const DATE = '2026-12-01';
const STATUTE = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0713/Sections/0713.135.html';
const VENICE = 'https://www.venicegov.com/government/building-department/permitting';
const VENICE_CODE = 'https://www.venicegov.com/government/building-and-code/plan-review';
const VENICE_PORTAL = 'https://trakit.venicegov.com/etrakit/default.aspx';
const ACCELA = 'https://aca-prod.accela.com/TAMPA/Default.aspx';
const SCGOV = 'https://www.scgov.net/';
const CVV = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';
const byline = 'Brothers Remodelers · Updated December 2026 · Florida CGC1542451';

const noc = ['When the direct contract is greater than $5,000, a notice of commencement is recorded and a copy is filed with the building department before the first inspection (', { t: 'Fla. Stat. § 713.135', href: STATUTE }, '). You sign it. We record it and file the copy.'];

const tampaArea = {
    '@type': 'City',
    name: 'Tampa',
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Hillsborough County, Florida' },
};

const veniceArea = {
    '@type': 'City',
    name: 'Venice',
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Sarasota County, Florida' },
};

export const cityPages = [
    {
        path: '/services/home-additions/tampa/',
        kind: 'city',
        date: DATE,
        h1: 'Home Additions in Tampa, FL',
        metaTitle: 'Home Additions in Tampa, FL | Brothers Remodelers',
        metaDescription: 'Home additions in Tampa, FL, permitted through the City of Tampa or Hillsborough County and engineered for the lot. License CGC1542451. Free estimates.',
        serviceType: 'Home addition',
        serviceName: 'Home addition',
        defaultCity: 'Hillsborough County',
        areaServed: tampaArea,
        image: '/images/service-additions.webp',
        imageAlt: 'Home addition under construction',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Home additions', to: '/services/home-additions' },
            { label: 'Tampa' },
        ],
        hero: 'A room, a story, or a suite added to a Tampa house, permitted by the city or by Hillsborough County depending on the parcel.',
        byline,
        answerHeading: 'Who builds home additions in Tampa?',
        answer: 'Brothers Remodelers builds home additions for Tampa addresses under Florida license CGC1542451. If the lot is inside the city limits, the permit goes through the City of Tampa Construction Services Center on Accela. If the lot has a Tampa mailing address but sits in unincorporated Hillsborough County, including much of Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene, the county reviews it. We start with the parcel, not the mailing city.',
        sections: [
            {
                h2: 'What a Tampa addition has to clear',
                blocks: [
                    { p: 'An addition is a structure: foundation or slab, walls engineered for the wind at that address, a connection to the existing house, insulation, and the mechanical, electrical, and plumbing the new room needs. For Tampa we plan Risk Category II design wind speeds of 140 to 145 mph and then use the speed the code assigns to the specific lot. New glazed openings in the wind-borne debris region are impact-rated or protected with an approved covering.' },
                    { p: ['The 2025 Cost vs. Value Report prices a midrange primary-suite addition at $165,185 in the Sarasota market, and a midrange bathroom addition at $59,424. Those are defined projects in that Florida market, not a Tampa bid. A Tampa addition is priced from the footprint, the engineering, and the finishes after we walk the lot. The parent service is ', { t: 'home additions', to: '/services/home-additions/' }, '.'] },
                ],
            },
            {
                h2: 'The houses an addition has to join',
                blocks: [
                    { cards: [
                        {
                            name: 'Seminole Heights and Hyde Park',
                            tag: 'Early bungalows and historic overlays',
                            fact: 'Narrow lots, older wood framing, and historic review for exterior changes in the districts the city already treats as overlays.',
                            note: 'An addition that changes the street face needs the architectural review the district requires, before Accela will treat the work as a simple permit. We measure the existing floor before we promise a level tie-in.',
                        },
                        {
                            name: 'South Tampa block ranches',
                            tag: '1950s–1970s concrete block on slab',
                            fact: 'Eight-inch block, monolithic slabs, and rooms that were never framed to take a second-story load.',
                            note: 'Opening a block wall for the new room means an engineered lintel in the permit set. The slab joint between the old house and the new slab is detailed so it does not become a crack and a leak.',
                        },
                        {
                            name: 'Davis Islands, Beach Park, and Bayshore',
                            tag: 'Flood-zone lots',
                            fact: 'Low lots along the bay, where a large addition can trip the substantial-improvement rule.',
                            note: 'We check the flood zone before design. If the project would force the whole house to current flood elevation, you hear that before the drawings, not after the foundation is poured.',
                        },
                        {
                            name: 'New Tampa',
                            tag: 'HOA and CDD communities',
                            fact: 'Two-story houses in communities such as Tampa Palms and Hunter\'s Green, with architectural committees.',
                            note: 'The committee usually wants the elevation, the materials, and the license before the city sees the set. Work hours on those streets are part of the schedule.',
                        },
                    ] },
                ],
            },
            {
                h2: 'Where the Tampa permit is filed',
                blocks: [
                    { p: ['Inside the city, plans go in through ', { t: 'Accela Citizen Access', href: ACCELA }, '. Outside the city limits, Hillsborough County is the reviewer, even when the mail still says Tampa. A second story, a rear family room, and a sunroom that is conditioned space all follow that split. A screened lanai is a different structure. The sunrooms page covers that scope.'] },
                    { p: noc },
                    { p: ['Read the ', { t: 'FEMA 50 percent guide', to: '/guides/fema-50-percent-rule/' }, ' if the house is in a Special Flood Hazard Area, and the ', { t: 'Tampa service-area page', to: '/areas-we-serve/hillsborough/tampa/' }, ' for the rest of the neighborhoods.'] },
                    { sources: [
                        { href: ACCELA, label: 'City of Tampa Accela Citizen Access' },
                        { href: CVV, label: '2025 Cost vs. Value Report, Journal of Light Construction' },
                        { href: STATUTE, label: 'Florida Statutes § 713.135' },
                    ] },
                ],
            },
        ],
        quoteHeading: 'Get a Tampa addition estimate',
        quoteText: 'We walk the house, confirm city versus county, and send a line-item proposal with a two-year workmanship warranty.',
        cta: 'Request a Tampa addition estimate',
        faqs: [
            { q: 'Who builds home additions in Tampa?', a: 'Brothers Remodelers, license CGC1542451, from the office at 1005 W Busch Blvd Ste 201D. The service area includes the city and the rest of Hillsborough County.' },
            { q: 'Who permits a home addition in Tampa?', a: 'The City of Tampa, through Accela, when the lot is inside the city limits. Hillsborough County, when the lot is unincorporated. The mailing city is not the test.' },
            { q: 'How much does a home addition in Tampa cost?', a: 'The Cost vs. Value Report\'s midrange primary-suite addition is $165,185 in the Sarasota market, and that is a defined project, not your footprint. Your price is the line-item proposal after we walk the lot.' },
            { q: 'Do Tampa additions need impact windows?', a: 'New glazed openings need impact-rated glass or an approved covering when the lot is in the wind-borne debris region. We confirm that for the address before the windows are ordered.' },
            { q: 'Can we stay in the house during a rear addition?', a: 'Often yes. The work is separated from the rooms you are using, and the connection to the existing house is opened when the new space is ready to tie in.' },
            { q: 'Do New Tampa HOAs review additions?', a: 'Yes, in communities that have architectural control. That review runs with the building permit, and the license and the drawings go in the packet.' },
            { q: 'What if the house is in a flood zone?', a: 'We check it first. A large addition can trigger the substantial-improvement rule and require more than the new room. You see that before design is finished.' },
            { q: 'What warranty covers the addition?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties on windows, equipment, and other installed products.' },
        ],
        related: [
            { label: 'Home additions', to: '/services/home-additions/' },
            { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
            { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
            { label: 'Tampa service area', to: '/areas-we-serve/hillsborough/tampa/' },
            { label: 'Bathroom remodeling in Tampa', to: '/services/bathroom-remodeling/tampa/' },
            { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        ],
    },
    {
        path: '/services/kitchen-remodeling/venice/',
        kind: 'city',
        date: DATE,
        h1: 'Kitchen Remodeling in Venice, FL',
        metaTitle: 'Kitchen Remodeling in Venice, FL | Brothers Remodelers',
        metaDescription: 'Kitchen remodeling in Venice, FL, for island ranches and inland communities. Permitted by the city or Sarasota County. License CGC1542451. Free estimates.',
        serviceType: 'Kitchen remodeling',
        serviceName: 'Kitchen remodeling',
        defaultCity: 'Sarasota County',
        areaServed: veniceArea,
        image: '/images/service-kitchen.webp',
        imageAlt: 'Remodeled kitchen',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling' },
            { label: 'Venice' },
        ],
        hero: 'Kitchens on Venice Island and in the inland communities, with the permit filed at the city or at Sarasota County.',
        byline,
        answerHeading: 'Who remodels kitchens in Venice, FL?',
        answer: 'Brothers Remodelers remodels kitchens in Venice under license CGC1542451. Addresses inside the city limits are permitted by the City of Venice Building Department at City Hall, 401 West Venice Avenue. The city takes applications electronically through eTRAKiT and has not taken paper applications since October 1, 2021. An address outside the city limits, including much of the surrounding south county, is a Sarasota County permit.',
        sections: [
            {
                h2: 'What Venice kitchens usually need',
                blocks: [
                    { p: 'Venice Island is largely 1950s through 1980s ranch houses on slabs, with kitchens that were planned as a single working wall. The useful change is often a longer counter, a refrigerator that can open all the way, and new doors or new boxes on that wall. Inland, the newer gated and active-adult communities have larger kitchens and an architectural committee that may control work hours, dumpsters, and any exterior opening even when the city is silent.' },
                    { p: 'The sink is the cost decision. If it stays on the existing drain, the plumbing can be a fixture change. If it moves, or if an island gets a sink, the slab is cut. That is true on the island and inland. We mark stay-or-move on the drawing before anyone talks about a door style.' },
                ],
            },
            {
                h2: 'Island houses and inland communities',
                blocks: [
                    { cards: [
                        {
                            name: 'Venice Island',
                            tag: '1950s–1980s ranch houses',
                            fact: 'Slab ranches close to the Gulf, Roberts Bay, and the Intracoastal, with kitchens that were built as one working wall.',
                            note: 'We measure that wall, the refrigerator swing, and the sink center. A reface is available when the boxes are sound and the drains stay. A new layout is a different permit.',
                        },
                        {
                            name: 'Downtown and the older island blocks',
                            tag: 'Tight lots and older services',
                            fact: 'Houses with smaller electrical services and kitchens that were not wired for a second oven or a heavier microwave.',
                            note: 'Any new circuit is listed beside the cabinets. The city reviews the kitchen under the Florida Building Code edition in effect on the day the permit is filed.',
                        },
                        {
                            name: 'Inland gated and active-adult communities',
                            tag: 'HOA architectural review',
                            fact: 'Newer houses east of the island, where the association sets work hours and how materials are delivered.',
                            note: 'Interior cabinet work still gets scheduled around those hours. An exterior opening, if the kitchen gains one, goes to the association before the order.',
                        },
                        {
                            name: 'South Venice and the county edge',
                            tag: 'Sarasota County permits',
                            fact: 'Neighborhoods with a Venice mailing address that are outside the city limits.',
                            note: 'Those kitchens are Sarasota County reviews. We do not file them on the city\'s eTRAKiT portal.',
                        },
                    ] },
                ],
            },
            {
                h2: 'The Venice permit desk',
                blocks: [
                    { p: ['City permits are filed with the Building Department at 401 West Venice Avenue, Venice, FL 34285, through ', { t: 'eTRAKiT', href: VENICE_PORTAL }, '. The city\'s permitting page describes the office hours and the electronic-only rule. Plan review follows the Florida Building Code edition in effect on the filing date. Statewide, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). County permits, for lots outside the limits, go to ', { t: 'Sarasota County', href: SCGOV }, '.'] },
                    { p: noc },
                    { p: ['National kitchen benchmarks, which are not a Venice quote, are on the ', { t: 'kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' }, ' page. Cabinet doors on sound boxes are ', { t: 'cabinet refacing', to: '/services/cabinet-refacing/' }, '.'] },
                    { sources: [
                        { href: VENICE, label: 'City of Venice Building Department, permitting' },
                        { href: VENICE_CODE, label: 'City of Venice plan review and adopted codes' },
                        { href: VENICE_PORTAL, label: 'City of Venice eTRAKiT' },
                        { href: SCGOV, label: 'Sarasota County' },
                        { href: STATUTE, label: 'Florida Statutes § 713.135' },
                    ] },
                ],
            },
        ],
        quoteHeading: 'Get a Venice kitchen estimate',
        quoteText: 'We measure the working wall, confirm city or county, and send a line-item proposal. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request a Venice kitchen estimate',
        faqs: [
            { q: 'Who remodels kitchens in Venice, FL?', a: 'Brothers Remodelers, license CGC1542451. Venice is in Sarasota County, inside the five counties we serve.' },
            { q: 'Who files the kitchen permit in Venice?', a: 'We do. Inside the city limits it is the City of Venice Building Department at 401 West Venice Avenue, through eTRAKiT. Outside the city limits it is Sarasota County.' },
            { q: 'Does the City of Venice still take paper permits?', a: 'No. The city stopped accepting paper applications on October 1, 2021. Applications are electronic.' },
            { q: 'Which building code does Venice use?', a: 'The Florida Building Code. Statewide, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
            { q: 'Can you reface Venice cabinets instead of replacing them?', a: 'Yes, when the boxes are sound and the sink and appliances stay. If the drain moves, the job is a remodel with a permit, not a door swap.' },
            { q: 'Do inland communities add rules?', a: 'Many do. Work hours, parking, and dumpsters are association rules on top of the building permit. We schedule around them.' },
            { q: 'What does a Venice kitchen cost?', a: 'The written proposal, after a visit. National averages for three defined kitchens are on our kitchen remodel cost page. They are not a Venice price.' },
            { q: 'What warranty covers the kitchen?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties on the cabinets, counters, and fixtures.' },
        ],
        related: [
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
            { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
            { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
            { label: 'Bathroom remodeling in Venice', to: '/services/bathroom-remodeling/venice/' },
            { label: 'Venice service area', to: '/areas-we-serve/sarasota/venice/' },
            { label: 'Kitchen remodeling in Sarasota', to: '/services/kitchen-remodeling/sarasota/' },
        ],
    },
    {
        path: '/services/bathroom-remodeling/venice/',
        kind: 'city',
        date: DATE,
        h1: 'Bathroom Remodeling in Venice, FL',
        metaTitle: 'Bathroom Remodeling in Venice, FL | Brothers Remodelers',
        metaDescription: 'Bathroom remodeling in Venice, FL, including showers and tub conversions. City of Venice or Sarasota County permits. License CGC1542451. Free estimates.',
        serviceType: 'Bathroom remodeling',
        serviceName: 'Bathroom remodeling',
        defaultCity: 'Sarasota County',
        areaServed: veniceArea,
        image: '/images/service-bathroom.webp',
        imageAlt: 'Remodeled bathroom',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling' },
            { label: 'Venice' },
        ],
        hero: 'Bathrooms in Venice, from island hall baths to inland primary suites, waterproofed and permitted with the right desk.',
        byline,
        answerHeading: 'Who remodels bathrooms in Venice, FL?',
        answer: 'Brothers Remodelers rebuilds bathrooms in Venice under license CGC1542451. City addresses are permitted at the City of Venice Building Department, 401 West Venice Avenue, through eTRAKiT. Addresses outside the city limits are Sarasota County permits. The shower is waterproofed before tile, whether the job is a full gut or a tub-to-shower conversion.',
        sections: [
            {
                h2: 'What Venice bathrooms are up against',
                blocks: [
                    { p: 'On Venice Island, the common bathroom is a hall bath or a primary bath in a ranch on a slab, often still arranged around a tub. Humidity and a slab drain are the two facts that matter. The membrane behind the tile is what keeps the wall dry. The drain location is what decides whether the slab is cut. Inland active-adult houses often want the tub gone and a lower entry in its place, and the association wants the work scheduled inside its hours.' },
                    { p: 'Coastal hardware and fans live in salt air on the island. We specify corrosion-resistant finishes there and do not use the same exterior spec on an inland lot that has no salt exposure. Statewide, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
                ],
            },
            {
                h2: 'Showers, tubs, and the houses they are in',
                blocks: [
                    { cards: [
                        {
                            name: 'Venice Island hall baths',
                            tag: 'Tub alcoves on a slab',
                            fact: 'Small baths in ranch houses, with the tub, toilet, and lavatory on a tight wall.',
                            note: 'A tub-to-shower conversion that keeps the drain can stay inside that alcove. Widening it means a wall and a new trap, and both are on the permit.',
                        },
                        {
                            name: 'Island primary baths',
                            tag: 'Slab and older valves',
                            fact: 'Larger baths that still use the original valve and a pan that has never been opened.',
                            note: 'We open the wet wall, replace the valve, and waterproof the new pan before tile. Rot found at demolition is priced in writing before the repair continues.',
                        },
                        {
                            name: 'Inland active-adult communities',
                            tag: 'Lower entries and association hours',
                            fact: 'Newer houses where the request is a curbless or low-curb shower and a vanity that is easier to use.',
                            note: 'Zero-entry is promised only when the floor can be sloped. The association\'s work hours are on the schedule. Grab-bar blocking goes in while the wall is open.',
                        },
                        {
                            name: 'South Venice and Nokomis-edge addresses',
                            tag: 'County jurisdiction',
                            fact: 'Venice mailing addresses that are not inside the city.',
                            note: 'Those bathrooms are Sarasota County permits. Filing them with the city would send the inspection to the wrong desk.',
                        },
                    ] },
                ],
            },
            {
                h2: 'Permits, cost, and the warranty',
                blocks: [
                    { p: ['The city\'s permitting office is at City Hall, and applications are electronic. See the ', { t: 'City of Venice permitting page', href: VENICE }, ' and ', { t: 'eTRAKiT', href: VENICE_PORTAL }, '. The Sarasota market figures, a midrange bath at $26,113 and an upscale bath at $80,449, are explained on the ', { t: 'bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' }, ' page. They are not a Venice quote.'] },
                    { p: noc },
                    { p: ['Tub conversions, curbless showers, and walk-in tubs each have their own page if that is the whole scope. The Venice kitchen page is here if both rooms are in the plan: ', { t: 'kitchen remodeling in Venice', to: '/services/kitchen-remodeling/venice/' }, '.'] },
                    { sources: [
                        { href: VENICE, label: 'City of Venice Building Department, permitting' },
                        { href: VENICE_CODE, label: 'City of Venice plan review, Florida Building Code 8th Edition (2023)' },
                        { href: VENICE_PORTAL, label: 'City of Venice eTRAKiT' },
                        { href: SCGOV, label: 'Sarasota County' },
                        { href: STATUTE, label: 'Florida Statutes § 713.135' },
                    ] },
                ],
            },
        ],
        quoteHeading: 'Get a Venice bathroom estimate',
        quoteText: 'We look at the tub or shower, the drain, and whether the address is city or county. The proposal is line-item. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request a Venice bathroom estimate',
        faqs: [
            { q: 'Who remodels bathrooms in Venice, FL?', a: 'Brothers Remodelers, license CGC1542451. The office is in Tampa, and Venice is inside the Sarasota County portion of our service area.' },
            { q: 'Who files the bathroom permit in Venice?', a: 'We file it. City of Venice Building Department, 401 West Venice Avenue, through eTRAKiT, for lots inside the city. Sarasota County for lots outside it.' },
            { q: 'Can you convert a Venice tub to a shower?', a: 'Yes. If the drain stays, the new shower is built in the alcove. If the drain moves, the slab is cut and the new plumbing is inspected.' },
            { q: 'Do you build curbless showers in Venice?', a: 'Yes, when the floor can be sloped to a drain. When it cannot, the proposal shows a low curb instead of a promise the structure cannot keep.' },
            { q: 'What code applies?', a: 'The Florida Building Code. Statewide, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
            { q: 'What does a Venice bathroom cost?', a: 'The proposal after a visit. National averages from the Cost vs. Value Report are on our bathroom remodel cost page and are not a local bid.' },
            { q: 'Do active-adult communities add rules?', a: 'Often. Work hours and how debris leaves the property are association rules. We schedule inside them and still pull the building permit.' },
            { q: 'What warranty covers the bathroom?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties on the valve, the membrane, the tile, and the glass.' },
        ],
        related: [
            { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
            { label: 'Tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' },
            { label: 'Walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/' },
            { label: 'Walk-in tubs', to: '/services/bathroom-remodeling/walk-in-tubs/' },
            { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
            { label: 'Kitchen remodeling in Venice', to: '/services/kitchen-remodeling/venice/' },
        ],
    },
];
