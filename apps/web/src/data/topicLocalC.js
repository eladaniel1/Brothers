const DATE = '2026-12-01';
const FBC = 'https://www.floridabuilding.org/c/default.aspx?menu=Building_Codes';
const S553 = 'https://www.flsenate.gov/Laws/Statutes/2025/553.79';
const S713 = 'https://www.flsenate.gov/Laws/Statutes/2025/713.135';
const S720 = 'https://www.flsenate.gov/Laws/Statutes/2025/720.3035';
const S718 = 'https://www.flsenate.gov/Laws/Statutes/2025/718.113';
const FEMA = 'https://www.fema.gov/floodplain-management';
const HCFL = 'https://hcfl.gov/businesses/permits-and-records/permits';
const ACCELA = 'https://aca-prod.accela.com/TAMPA/Default.aspx';
const PIN = 'https://pinellas.gov/building-departments-in-pinellas-county/';
const CVV = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';
const CVV_MEAN = 'https://www.jlconline.com/cost-vs-value/2025/what-the-numbers-mean/';
const STPETE = 'https://www.stpete.org/business/building_permitting/building_permits.php';
const byline = 'Brothers Remodelers · Updated December 2026 · Florida CGC1542451';
const src = (href, label) => ({ href, label });
const noc = ['When the direct contract is greater than $5,000, a notice of commencement is recorded and a copy is filed before the first inspection (', { t: 'Fla. Stat. § 713.135', href: S713 }, '). You sign it. We record it and file the copy.'];

const tampaArea = { '@type': 'City', name: 'Tampa', containedInPlace: { '@type': 'AdministrativeArea', name: 'Hillsborough County, Florida' } };
const stPeteArea = { '@type': 'City', name: 'St. Petersburg', containedInPlace: { '@type': 'AdministrativeArea', name: 'Pinellas County, Florida' } };
const tampaDesk = ['Inside the city limits, plan review goes through the City of Tampa on ', { t: 'Accela', href: ACCELA }, '. A Tampa mailing address in unincorporated Hillsborough County, including much of Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene, goes through ', { t: 'HillsGovHub', href: HCFL }, '. The parcel decides.'];

export const localPagesC = [
    {
        path: '/services/home-additions/st-petersburg/',
        kind: 'city',
        date: DATE,
        h1: 'Home Additions in St. Petersburg, FL',
        metaTitle: 'Home Additions in St. Petersburg, FL | Brothers Remodelers',
        metaDescription: 'Home additions in St. Petersburg, FL, permitted by the city, including canal lots where flood rules control the floor. License CGC1542451. Free estimates.',
        serviceType: 'Home addition',
        serviceName: 'Home addition',
        defaultCity: 'Pinellas County',
        areaServed: stPeteArea,
        image: '/images/service-additions.webp',
        imageAlt: 'Home addition framed beside an existing house',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Home additions', to: '/services/home-additions' },
            { label: 'St. Petersburg' },
        ],
        hero: 'A room or a story added to a St. Petersburg house, permitted by the city, and drawn for the flood zone when the lot is in one.',
        byline,
        answerHeading: 'Who builds home additions in St. Petersburg?',
        answer: 'Brothers Remodelers builds home additions in St. Petersburg under Florida license CGC1542451. The city has its own building department. Pinellas County does not review a house inside the St. Petersburg city limits. The office is Construction Services and Permitting at the Municipal Services Center, One 4th Street North. Old Northeast bungalows, Kenwood block houses, and canal houses in Shore Acres are the same city and very different structural problems.',
        sections: [
            {
                h2: 'The city reviews the addition',
                blocks: [
                    { p: ['The city\'s building-permits page is the public description of how a project is filed, including plan review and the online portal. It is ', { t: 'Building Permits', href: STPETE }, '. The same page describes a state exemption, effective July 1, 2026, for some single-family work under $7,500 that is outside a flood hazard area and is not structural, mechanical, electrical, plumbing, or gas. An addition is structural. It is not that exemption.'] },
                    { p: ['Pinellas County\'s ', { t: 'building-departments list', href: PIN }, ' tells you to use the city department when the house is inside a city the county does not serve. St. Petersburg is one of those cities. Filing at the county for a city lot is the wrong desk.'] },
                    { p: ['Constructing or enlarging a building requires a permit under ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. Under the Florida Building Code, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), per the ', { t: 'Florida Building Commission', href: FBC }, '. St. Petersburg is outside the high-velocity hurricane zone. The addition is still designed for the wind speed on that lot, including the connection to the existing house.'] },
                    { p: noc },
                ],
            },
            {
                h2: 'Bungalows, block houses, and the flood lots',
                blocks: [
                    { p: 'Old Northeast and Kenwood are full of 1920s houses and later concrete-block houses on small lots. An addition there is usually a rear room, not a side yard the setback will not allow. The existing floor height, the tie-in to the old structure, and whether the lot still has a septic tank or city sewer are checked before the footprint is drawn. A block wall opening needs a lintel. A wood-frame bungalow needs a different connection.' },
                    { p: ['Shore Acres, Snell Isle, and other low-lying canal neighborhoods are where flood rules dominate. ', { t: 'FEMA floodplain management', href: FEMA }, ' is the federal frame. If the improvement is substantial relative to the building\'s market value, the flood rules for that zone can require more than a new room. We do not promise a finished floor elevation until the survey and the city\'s flood reviewer have spoken. The city\'s own permit materials treat flood-zone work as a separate package.'] },
                ],
            },
            {
                h2: 'Associations and what a published addition costs',
                blocks: [
                    { p: ['Where a homeowners association exists, ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' limits it to the recorded standards. An addition changes the outside of the house, so architectural review is common. A condominium addition that touches common elements follows ', { t: 'Fla. Stat. § 718.113', href: S718 }, '. Most of the additions on this page are single houses.'] },
                    { p: ['The 2025 Cost vs. Value Report\'s Sarasota market, not a St. Petersburg column, prices a midrange bathroom addition at $59,424 and a midrange primary-suite addition at $165,185. Those are defined projects on the ', { t: 'Sarasota table', href: CVV }, '. ', { t: 'What the numbers mean', href: CVV_MEAN }, ' says a defined project is not a prediction for one address. A St. Petersburg addition is the line-item proposal for the lot, the tie-in, and the flood rule.'] },
                    { p: 'The workmanship warranty is two years under CGC1542451. Financing through Service Finance, Ygrene, Renew Financial, and GreenSky is available, subject to credit approval.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(STPETE, 'City of St. Petersburg building permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(FBC, 'Florida Building Commission'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(CVV, '2025 Cost vs. Value, Sarasota addition projects'),
                ] }],
            },
        ],
        quoteHeading: 'Get a St. Petersburg addition estimate',
        quoteText: 'Tell us the neighborhood and whether the lot is on a canal. We walk the house, confirm the city permit path, and send a line-item proposal. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request an addition estimate',
        faqs: [
            { q: 'Who permits an addition in St. Petersburg?', a: 'The City of St. Petersburg Construction Services and Permitting division, at One 4th Street North. Pinellas County is not the reviewer for a house inside the city.' },
            { q: 'Does the small-job exemption cover an addition?', a: 'No. The city\'s permits page describes a July 1, 2026 exemption for some single-family work under $7,500 that is not structural and is outside a flood hazard area. An addition is structural.' },
            { q: 'Are Shore Acres and Old Northeast the same kind of addition?', a: 'No. Old Northeast is often a small-lot bungalow or block house. Shore Acres and Snell Isle are low-lying canal neighborhoods where flood rules can control the floor height.' },
            { q: 'What if the house is in a flood zone?', a: 'The flood rules for that mapped zone apply, and a substantial improvement can require more than the new room. We do not set a floor elevation without the survey and the city\'s flood review.' },
            { q: 'Is St. Petersburg in the high-velocity hurricane zone?', a: 'No. That zone is Miami-Dade and Broward. The addition is still designed to the Florida Building Code wind speed for the lot, including the tie-in to the existing house.' },
            { q: 'Which code edition applies?', a: 'The filing date decides. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
            { q: 'Can you add a room behind a Kenwood bungalow?', a: 'Often, if the setback and the existing structure allow it. The connection is designed for the house that is there, wood frame or block, not for a generic plan.' },
            { q: 'Do you open a concrete-block wall?', a: 'When the plan needs an opening, yes, with a lintel sized for that wall. We do not cut a block wall and hope the courses stay put.' },
            { q: 'Are the Sarasota addition prices a St. Petersburg bid?', a: 'No. $59,424 and $165,185 are the report\'s Sarasota market figures for a defined midrange bathroom addition and a defined midrange primary suite. Your price is the proposal for this lot.' },
            { q: 'Will the association review the addition?', a: 'If there is a homeowners association, an exterior addition is commonly an architectural review. Fla. Stat. § 720.3035 limits the board to the recorded standards.' },
            { q: 'Can a condo be added onto?', a: 'Only in the rare case the documents and Fla. Stat. § 718.113 allow a change to the common elements. This page is written for single houses.' },
            { q: 'Who files the permit?', a: 'Brothers Remodelers, with the City of St. Petersburg, under license CGC1542451.' },
            { q: 'What warranty applies?', a: 'Two years on workmanship. Manufacturer warranties on windows and equipment are separate and are in the closeout.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000, under Fla. Stat. § 713.135, before the first inspection.' },
            { q: 'Do you also build additions in Tampa?', a: 'Yes. Tampa has its own page because the city and Hillsborough County split those parcels differently. The company serves both, plus the rest of the five counties.' },
        ],
        related: [
            { label: 'Home additions', to: '/services/home-additions/' },
            { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
            { label: 'St. Petersburg service area', to: '/areas-we-serve/pinellas/st-petersburg/' },
            { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
        ],
    },
    {
        path: '/services/stucco/tampa/',
        kind: 'city',
        date: DATE,
        h1: 'Stucco Repair in Tampa, FL',
        metaTitle: 'Stucco Repair in Tampa, FL | Brothers Remodelers',
        metaDescription: 'Stucco repair and installation in Tampa, FL, with weep screeds and a moisture barrier for wind-driven rain. City or county by parcel. License CGC1542451.',
        serviceType: 'Stucco',
        serviceName: 'Stucco',
        defaultCity: 'Hillsborough County',
        areaServed: tampaArea,
        image: '/images/stucco-arch.webp',
        imageAlt: 'White stucco house with an arched window, a tile roof and palms',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Stucco', to: '/services/stucco' },
            { label: 'Tampa' },
        ],
        hero: 'Stucco repair and new stucco on Tampa houses, detailed so water that gets behind the wall can drain, and filed with the city or the county when the work requires it.',
        byline,
        answerHeading: 'Who repairs stucco in Tampa?',
        answer: 'Brothers Remodelers repairs and installs stucco on Tampa addresses under Florida license CGC1542451. Stucco fails here when wind-driven rain gets behind it and cannot get out. A crack is a symptom. The moisture barrier, the weep screed, and the flashing are the work. Inside the city the permit, when one is required, goes through Accela. In unincorporated Hillsborough it goes through the county.',
        sections: [
            {
                h2: 'City wall or county wall',
                blocks: [
                    { p: tampaDesk },
                    { p: ['Florida law requires a permit to construct, alter, or repair a building. That is ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. A hairline crack that is sealed may stay a repair. A wall that is stripped back to the lath, or a new stucco system on an addition, is a building-code job and is filed. We name which one it is in the proposal. Under the Florida Building Code, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), per the ', { t: 'Florida Building Commission', href: FBC }, '.'] },
                ],
            },
            {
                h2: 'Wind-driven rain on a Tampa wall',
                blocks: [
                    { p: 'Tampa houses from Seminole Heights block to South Tampa ranches to newer stucco infill all take Gulf rain sideways. A weep screed at the bottom of the wall is what lets water out. A wall that was patched with caulk and paint, with no path for water, keeps the moisture in the sheathing. We look for that before we coat anything. Coastal lots add salt. Inland lots add the same rain without the salt, and the drainage detail is still the detail.' },
                    { p: 'Hardcoat stucco and synthetic systems do not take water the same way. We identify what is on the house before we specify a patch. Color match on an older wall is close, not perfect, and the proposal says so. Control joints and the cure time between coats are part of a new installation. A one-day smear over a wet wall is not a repair.' },
                ],
            },
            {
                h2: 'Associations, additions, and openings',
                blocks: [
                    { p: ['Exterior stucco is visible, so a homeowners association often reviews color and texture. ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' limits the board to the recorded standards. A condominium exterior is usually a common element. ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' is the statute. We do not coat a condo wall the association has not released.'] },
                    { p: 'New stucco around a window or on an addition is sequenced with that opening. The flange and the flashing go in before the finish coat. Painting over a crack without the flashing is the painting page, and it is the wrong scope when the wall is wet. There is no stucco price range on this page. The proposal is the price, after we see the wall.' },
                    { p: noc },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(FBC, 'Florida Building Commission'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                ] }],
            },
        ],
        quoteHeading: 'Get a Tampa stucco estimate',
        quoteText: 'We look at the crack, the bottom of the wall, and whether the lot is city or county. You get a line-item proposal. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request a stucco estimate',
        faqs: [
            { q: 'Why does Tampa stucco crack?', a: 'Heat, humidity, and missing control joints move the wall. A crack that reaches the lath lets wind-driven rain in. Sealing the paint without a drainage path keeps that water in the wall.' },
            { q: 'What is a weep screed?', a: 'The metal trim at the bottom of a stucco wall that lets water behind the finish drain out. A wall without it, or with it buried in the soil, holds water.' },
            { q: 'Does stucco repair need a permit in Tampa?', a: 'A small seal of a hairline crack often does not. Stripping a wall back to the lath, or installing a new system, does. Fla. Stat. § 553.79 is the permit statute. The proposal names which scope you have.' },
            { q: 'Who reviews a city lot versus a county lot?', a: 'The City of Tampa on Accela, or Hillsborough County on HillsGovHub. Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene are often county even when the mail says Tampa.' },
            { q: 'Do you match the old color?', a: 'We match as closely as the existing wall allows. An older wall that has faded will not disappear into a new patch. The proposal says that before the color is ordered.' },
            { q: 'Is South Tampa stucco different from Seminole Heights?', a: 'The rain is the same problem. Salt air near the bay is an extra one. Inland block houses fail at grade and at windows more often than from salt.' },
            { q: 'Can you stucco an addition?', a: 'Yes. The new wall is detailed with the moisture barrier and the weep screed, and it is part of the addition permit, not a separate coat slapped on at the end.' },
            { q: 'Will paint fix a wet wall?', a: 'No. Paint over a damp crack hides the stain until it returns. If the wall is wet, the stucco scope comes first.' },
            { q: 'Do associations pick the color?', a: 'When the recorded standards say so. Fla. Stat. § 720.3035 limits the board to those standards. We do not order a color the documents forbid.' },
            { q: 'Can you repair condo stucco?', a: 'Only when the association authorizes work on what is usually a common element, under Fla. Stat. § 718.113. We do not coat a building the association has not released.' },
            { q: 'Which building code applies?', a: 'The Florida Building Code. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). Tampa is outside the high-velocity hurricane zone. Wind-driven rain is still the design problem.' },
            { q: 'Why is there no price range?', a: 'A patch, a wall, and a full system are different jobs. No Florida report we will cite prices them as one number. The proposal is the price.' },
            { q: 'What warranty applies?', a: 'Two years on workmanship under license CGC1542451. A coating manufacturer\'s warranty, if one is part of the specified product, is in the closeout.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000, under Fla. Stat. § 713.135, before the first inspection.' },
            { q: 'Do you only do stucco in the city?', a: 'This page is the Tampa address, city or unincorporated county. The company also serves Pinellas, Pasco, Manatee, and Sarasota. We do not take work outside those five counties.' },
        ],
        related: [
            { label: 'Stucco', to: '/services/stucco/' },
            { label: 'Painting in Tampa', to: '/services/painting/tampa/' },
            { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
            { label: 'Tampa service area', to: '/areas-we-serve/hillsborough/tampa/' },
        ],
    },
    {
        path: '/services/flooring/tampa/',
        kind: 'city',
        date: DATE,
        h1: 'Flooring Installation in Tampa, FL',
        metaTitle: 'Flooring Installation in Tampa, FL | Brothers Remodelers',
        metaDescription: 'Tile and plank flooring in Tampa, FL, on concrete slabs, with moisture checked before the floor goes down. No price per square foot. License CGC1542451.',
        serviceType: 'Flooring',
        serviceName: 'Flooring',
        defaultCity: 'Hillsborough County',
        areaServed: tampaArea,
        image: '/images/service-flooring.webp',
        imageAlt: 'Light wood-look plank floor in a hallway',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Flooring', to: '/services/flooring' },
            { label: 'Tampa' },
        ],
        hero: 'Tile and plank floors on Tampa slabs, with the moisture in the concrete checked before a box is opened.',
        byline,
        answerHeading: 'Who installs flooring in Tampa?',
        answer: 'Brothers Remodelers installs flooring on Tampa addresses under Florida license CGC1542451. The houses sit on concrete slabs in a humid climate. A slab can hold moisture that buckles a plank or loosens a tile. The test and the membrane come before the floor. Replacing a floor by itself is usually not a building permit. A floor that is part of a kitchen or bathroom that moves plumbing is inside that permit.',
        sections: [
            {
                h2: 'When the floor is a permit, and when it is not',
                blocks: [
                    { p: tampaDesk },
                    { p: ['A permit is required to alter electrical, plumbing, mechanical, or gas systems and to alter the building. That is ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. Swapping a finish floor, without opening those systems, is usually outside that line. The moment the floor is part of a permitted kitchen, bath, or addition, it is in that permit and it is inspected with that work. We do not pull a separate flooring permit to look busy, and we do not skip the one the remodel already requires.'] },
                ],
            },
            {
                h2: 'Slabs, humidity, and the rooms that get wet',
                blocks: [
                    { p: 'Tampa slabs from South Tampa ranches to Seminole Heights block houses to newer infill all wick moisture. Porcelain tile is the usual wet-area floor because it does not swell. It still needs a flat slab, the right mortar, and a crack-isolation membrane where the slab has a joint. Luxury vinyl plank is practical in living rooms if the moisture reading allows it. Laminate and solid hardwood on a damp slab are how floors buckle the first wet summer.' },
                    { p: 'Wood and laminate have to acclimate to the house before they are fastened. A stack of boxes opened the morning they arrive is not acclimated. Bathrooms and laundry rooms get a product that can take water on the surface. A shower floor is not this page. A shower is a waterproofed pan, and it belongs with the bathroom remodel, on cement board or a bonded membrane, not on a wood underlayment.' },
                ],
            },
            {
                h2: 'Condos, associations, and the price',
                blocks: [
                    { p: ['Condo associations often require a sound-rated underlayment and limit the hours a saw can run. ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' covers material alterations of common elements. The floor inside a unit is usually the owner\'s. The slab and the membrane under it may not be. We read the documents before we demo. A single house with an HOA is ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ', which is mostly silent about an interior floor and loud about the dumpster.'] },
                    { p: 'There is no Tampa flooring price range on this page. The Sarasota Cost vs. Value kitchen includes a resilient floor inside a whole kitchen project. That is not a price for tile in one room. The proposal lists the preparation, the membrane, the material, and the transitions. The workmanship warranty is two years under CGC1542451.' },
                    { p: noc },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                ] }],
            },
        ],
        quoteHeading: 'Get a Tampa flooring estimate',
        quoteText: 'Tell us the rooms and whether the slab has been wet. We test, then send a line-item proposal. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request a flooring estimate',
        faqs: [
            { q: 'Do I need a permit to replace a floor in Tampa?', a: 'A finish-floor replacement that does not change plumbing or electrical usually does not. If the floor is part of a permitted kitchen, bath, or addition, it is inside that permit.' },
            { q: 'Why do floors buckle in Tampa?', a: 'Slab moisture and material that was not acclimated to the humidity. We test the slab and we acclimate wood and laminate before they are installed.' },
            { q: 'Is tile better than vinyl on a slab?', a: 'Tile handles surface water and does not swell. Vinyl plank is a sound choice when the moisture reading allows it. Laminate and solid hardwood on a damp slab are the floors that buckle.' },
            { q: 'Can you tile a shower on this page?', a: 'A shower pan is a waterproof membrane, not a flooring swap. That work is a bathroom remodel. This page is the floors outside the shower.' },
            { q: 'Who reviews the address?', a: 'The City of Tampa or Hillsborough County, depending on the parcel. The floor itself may not be a permit. The kitchen it is part of might be.' },
            { q: 'Do condo buildings allow any floor?', a: 'Many require a sound-rated underlayment and set work hours. We read those rules before we demo. Fla. Stat. § 718.113 applies when the work touches a common element.' },
            { q: 'Will you level the slab?', a: 'When the floor needs it. Large-format tile telegraphs every ridge. The prep is a line in the proposal, not a surprise after the tile is ordered.' },
            { q: 'How long does the floor need to sit in the house?', a: 'Wood and laminate need time in the conditioned space before installation. The schedule includes that. Tile does not acclimate the same way.' },
            { q: 'Is there a price per square foot?', a: 'Not on this page. Prep, membrane, material, and the number of rooms change the number. The proposal is the price.' },
            { q: 'Can flooring be the last step of a remodel?', a: 'Yes. It usually follows the trades that make dust and water. We sequence it that way so the new floor is not the work surface for the next trade.' },
            { q: 'Do you remove the old floor?', a: 'Yes, including the adhesive when it has to come up. Disposal is in the scope.' },
            { q: 'What about a flood-damaged floor?', a: 'The wet material comes out, the slab is dried and tested, and the cause of the water is identified before a new floor goes down. A new floor on a wet slab fails again.' },
            { q: 'What warranty applies?', a: 'Two years on workmanship under license CGC1542451, plus the manufacturer warranty on the flooring product.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000, under Fla. Stat. § 713.135, before the first inspection.' },
            { q: 'Do you install floors outside Tampa?', a: 'Yes, in Pinellas, Pasco, Manatee, and Sarasota as well. This page is the Tampa slab and the Tampa permit split. We do not take work outside the five counties.' },
        ],
        related: [
            { label: 'Flooring', to: '/services/flooring/' },
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
            { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
            { label: 'Tampa service area', to: '/areas-we-serve/hillsborough/tampa/' },
        ],
    },
    {
        path: '/services/painting/tampa/',
        kind: 'city',
        date: DATE,
        h1: 'House Painting in Tampa, FL',
        metaTitle: 'House Painting in Tampa, FL | Brothers Remodelers',
        metaDescription: 'Interior and exterior painting in Tampa, FL, with prep for stucco, humidity, and sun. Wet walls are repaired first. License CGC1542451. Free estimates.',
        serviceType: 'Painting',
        serviceName: 'Painting',
        defaultCity: 'Hillsborough County',
        areaServed: tampaArea,
        image: '/images/service-painting.webp',
        imageAlt: 'Two people in work jeans holding a paint roller and brushes',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Painting', to: '/services/painting' },
            { label: 'Tampa' },
        ],
        hero: 'Interior and exterior paint on Tampa houses, with the prep matched to stucco, humidity, and the sun on that wall.',
        byline,
        answerHeading: 'Who paints houses in Tampa?',
        answer: 'Brothers Remodelers paints interiors and exteriors on Tampa addresses under Florida license CGC1542451. The coat is the last step. The work is the wash, the scrape, the crack, the primer, and the coating specified for this climate. A coat of paint on sound drywall is not, by itself, a building-permit project. Paint that is covering a wet stucco crack is the wrong scope until the wall is repaired.',
        sections: [
            {
                h2: 'Paint, permits, and the two Tampas',
                blocks: [
                    { p: tampaDesk },
                    { p: ['The permit statute is aimed at constructing, enlarging, altering, or repairing a building and at changing electrical, plumbing, mechanical, and gas systems. That is ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. Painting sound interior drywall does not do those things. Exterior paint that is part of a stucco repair, a window replacement, or an addition rides that permit. We do not file a paint permit for a living-room color, and we do not paint over a wall that belongs in a stucco permit.'] },
                ],
            },
            {
                h2: 'Sun, humidity, and stucco',
                blocks: [
                    { p: 'South Tampa and Davis Islands take salt and afternoon sun. Seminole Heights and inland subdivisions take humidity and rain on block and stucco. Both fade a cheap coating and both find a crack. Exterior work starts with a wash and a look at the stucco. Hairline cracks that are dry can be sealed and coated. Cracks that are damp, or a wall with no weep at the bottom, go to the stucco scope first. Elastomeric coating is a product for a sound wall, not a lid for a wet one.' },
                    { p: 'Interior paint in a Tampa house fails in bathrooms and on ceilings that have had a leak. We prime the stain only after the leak is stopped. Kitchen and bath paint is specified for the steam. A color consultation is not a substitute for the prep. Wood trim that has rotted is repaired or replaced before it is painted. Painting rotten wood glues the failure in place.' },
                ],
            },
            {
                h2: 'Associations, condos, and lead',
                blocks: [
                    { p: ['Exterior color is a common architectural-review item. ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' limits a homeowners association to the recorded standards. If the documents list an approved palette, we use it. Condominium exteriors are usually common elements under ', { t: 'Fla. Stat. § 718.113', href: S718 }, '. An owner does not repaint the outside of a condo building because the lanai looks tired.'] },
                    { p: 'Houses built before 1978 can have lead-bearing coatings. We do not sand that paint into the yard. The work practice matches the age of the house. There is no price per square foot on this page. Sun exposure, stucco repair, height, and the number of colors set the proposal. The workmanship warranty is two years under CGC1542451.' },
                    { p: noc },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                ] }],
            },
        ],
        quoteHeading: 'Get a Tampa painting estimate',
        quoteText: 'Tell us interior or exterior, and whether the stucco is cracked. We look at the wall, then send a line-item proposal. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request a painting estimate',
        faqs: [
            { q: 'Does interior painting need a Tampa permit?', a: 'Painting sound drywall, without opening walls or changing plumbing or electrical, is not the work Fla. Stat. § 553.79 is aimed at. We do not file a permit for a color change.' },
            { q: 'Does exterior painting need a permit?', a: 'Paint alone, on a sound wall, usually does not. Paint that is part of a stucco repair, a window replacement, or an addition is inside that permit. The city or the county reviews the permit, depending on the parcel.' },
            { q: 'Why does paint fail so fast in Tampa?', a: 'Sun, humidity, and paint applied over a dirty or damp wall. South Tampa adds salt. The prep and the coating matter more than the color.' },
            { q: 'Will you paint over stucco cracks?', a: 'Dry hairline cracks can be sealed and coated. Damp cracks, or a wall with no way for water to drain, are a stucco repair first. Paint is not a patch for a wet wall.' },
            { q: 'Do you pressure-wash before exterior paint?', a: 'Yes, when the surface needs it, and then it dries before anything is coated. Painting a wet wall traps the water.' },
            { q: 'Can the association reject the color?', a: 'If the recorded standards list a palette, yes. Fla. Stat. § 720.3035 limits the board to those standards. We confirm the color before it is ordered.' },
            { q: 'Can I repaint the outside of my condo?', a: 'Usually no. The exterior is typically a common element under Fla. Stat. § 718.113. Interior paint inside the unit is a different question, and the association may still set work hours.' },
            { q: 'What about houses built before 1978?', a: 'Older coatings can contain lead. We do not sand them into the yard. The prep matches the age of the house.' },
            { q: 'Do you paint cabinets?', a: 'Cabinet paint is a finish on doors that are still flat. If the doors are warped, the cabinet-refacing page is the honest scope. Paint will not square a warped stile.' },
            { q: 'Why is there no price per square foot?', a: 'Height, stucco repair, the number of colors, and the condition of the wood change the hours. The proposal is the price.' },
            { q: 'Who is the building department if a permit is part of a larger job?', a: 'The City of Tampa on Accela, or Hillsborough County on HillsGovHub, based on the parcel rather than the mailing city.' },
            { q: 'What warranty applies?', a: 'Two years on workmanship under license CGC1542451. A coating manufacturer\'s warranty, when the specified product has one, is in the closeout.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000, under Fla. Stat. § 713.135, before the first inspection.' },
            { q: 'Do you paint only in the City of Tampa?', a: 'This page is the Tampa address. The company also paints in Pinellas, Pasco, Manatee, and Sarasota. We do not take work outside those five counties.' },
            { q: 'Can paint be the last step of a remodel?', a: 'Yes. It follows the dusty trades and it precedes, or follows, the floor depending on the room. The schedule says which, so the new floor is not the work surface for the painter.' },
        ],
        related: [
            { label: 'Painting', to: '/services/painting/' },
            { label: 'Stucco in Tampa', to: '/services/stucco/tampa/' },
            { label: 'Cabinet refacing in Tampa', to: '/services/cabinet-refacing/tampa/' },
            { label: 'Tampa service area', to: '/areas-we-serve/hillsborough/tampa/' },
        ],
    },
];
