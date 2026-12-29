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
const PINAPP = 'https://pinellas.gov/applying-for-a-building-permit/';
const PINRES = 'https://pinellas.gov/residential-permits/';
const SCGOV = 'https://www.scgov.net/';
const CVV = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';
const CVV_MEAN = 'https://www.jlconline.com/cost-vs-value/2025/what-the-numbers-mean/';
const TAMPA_ADU = 'https://www.tampa.gov/city-planning/accessory-dwelling-units';
const TAMPA_ADU_GUIDE = 'https://www.tampa.gov/sites/default/files/document/2025/adu-guide-general-standards-accessible.pdf';
const TAMPA_ADU_NEWS = 'https://www.tampa.gov/news/2026-08/city-tampa-highlight-increase-adus-rule-changes-193791';
const STPETE = 'https://www.stpete.org/business/building_permitting/building_permits.php';
const SARA = 'https://www.sarasotafl.gov/Department-Pages/Development-Services/Building-Permitting';
const byline = 'Brothers Remodelers · Updated December 2026 · Florida CGC1542451';
const src = (href, label) => ({ href, label });
const noc = ['When the direct contract is greater than $5,000, a notice of commencement is recorded and a copy is filed before the first inspection (', { t: 'Fla. Stat. § 713.135', href: S713 }, '). You sign it. We record it and file the copy.'];

const tampaArea = { '@type': 'City', name: 'Tampa', containedInPlace: { '@type': 'AdministrativeArea', name: 'Hillsborough County, Florida' } };
const stPeteArea = { '@type': 'City', name: 'St. Petersburg', containedInPlace: { '@type': 'AdministrativeArea', name: 'Pinellas County, Florida' } };
const sarasotaArea = { '@type': 'City', name: 'Sarasota', containedInPlace: { '@type': 'AdministrativeArea', name: 'Sarasota County, Florida' } };
const palmArea = { '@type': 'City', name: 'Palm Harbor', containedInPlace: { '@type': 'AdministrativeArea', name: 'Pinellas County, Florida' } };

export const localPagesB = [
    {
        path: '/services/accessory-dwelling-units/tampa/',
        kind: 'city',
        date: DATE,
        h1: 'ADUs in Tampa, FL',
        metaTitle: 'ADUs in Tampa, FL | Brothers Remodelers',
        metaDescription: 'Accessory dwelling units in Tampa, FL, checked against the city ADU map before a unit is drawn. County lots are a different desk. License CGC1542451.',
        serviceType: 'Accessory dwelling unit',
        serviceName: 'Accessory Dwelling Units (ADUs)',
        defaultCity: 'Hillsborough County',
        areaServed: tampaArea,
        image: '/images/palm-cottage.webp',
        imageAlt: 'Small stucco cottage under a palm',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Accessory dwelling units', to: '/services/accessory-dwelling-units' },
            { label: 'Tampa' },
        ],
        hero: 'A second dwelling on a Tampa lot, with a kitchen, a bath, and a place to sleep, drawn only after the parcel is checked against the city map.',
        byline,
        answerHeading: 'Can you build an ADU in Tampa?',
        answer: 'Sometimes, and only after the parcel is identified. Brothers Remodelers builds accessory dwelling units under Florida license CGC1542451. Inside the City of Tampa, the planning department publishes where an ADU is allowed and where the only path is an extended family residence. A Tampa mailing address in unincorporated Hillsborough County is not on that city map. The county is a different zoning authority. We do not draw a unit until that question is answered.',
        sections: [
            {
                h2: 'What the City of Tampa publishes',
                blocks: [
                    { p: ['The city\'s planning page describes an ADU as a secondary dwelling with its own kitchen, bathroom, and sleeping area. It says ADUs may be built in Seminole Heights, the area around Lowry Park, the East Tampa Overlay, and the Tampa Heights Overlay, and that elsewhere in the city the path for a family member is an extended family residence. The page is ', { t: 'Accessory Dwelling Units', href: TAMPA_ADU }, '.'] },
                    { p: ['A city news post from August 2026 describes 2024 rule changes that expanded the eligible area toward Sulphur Springs, Temple Crest, Wellswood, and parts of Riverside Heights, and says the owner may live in the main house or in the ADU. That post is ', { t: 'the city\'s ADU update', href: TAMPA_ADU_NEWS }, '. The published guides and the news post do not use identical neighborhood lists. The parcel is checked against the current map, not against a memory of either page.'] },
                    { p: ['The city\'s ADU guide states a maximum size of 950 square feet, one parking space, a separate utility meter where permitted, a maximum of two unrelated adults, and that the owner must reside on the property. Setbacks depend on the zoning district. The guide points to ', { t: 'the ADU standards PDF', href: TAMPA_ADU_GUIDE }, ' and to city code sections 27-290 and 27-132. Overlay and historic districts have their own sheets. We read the sheet that matches the lot.'] },
                ],
            },
            {
                h2: 'City limits are not the mailing address',
                blocks: [
                    { p: ['Inside the city, the building permit still goes through ', { t: 'Accela', href: ACCELA }, ' after zoning says a unit is allowed. Outside the city, including many Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene addresses that still say Tampa on the mail, the city ADU map does not apply. Those permits and that zoning are Hillsborough County, filed through ', { t: 'HillsGovHub', href: HCFL }, '.'] },
                    { p: ['A permit is required to construct a building. That is ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. An ADU is a dwelling: cooking, bathing, and sleeping. A garage that opens into the existing house and has no kitchen is living space, not an ADU. That scope is the garage conversion page. The two are permitted differently.'] },
                ],
            },
            {
                h2: 'Wind, flood, and the new structure',
                blocks: [
                    { p: ['A detached ADU is a new structure under the Florida Building Code. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), per the ', { t: 'Florida Building Commission', href: FBC }, '. Hillsborough County is outside the high-velocity hurricane zone, which is Miami-Dade and Broward. The structure is still designed for the wind speed that applies to the lot, with a foundation and tie-downs that match the drawings.'] },
                    { p: ['If the lot is in a mapped flood hazard area, the finished floor and the equipment have to meet the flood rules for that zone. ', { t: 'FEMA floodplain management', href: FEMA }, ' is the federal frame. The city or the county flood reviewer applies it to the parcel. We do not promise that a backyard cottage is above the flood elevation until the survey says so.'] },
                    { p: noc },
                ],
            },
            {
                h2: 'What a published ADU cost is, and what it is not',
                blocks: [
                    { p: ['The 2025 Cost vs. Value Report prices an accessory dwelling unit at $160,428 in the Sarasota, Florida market. That is one defined project in that report, explained on the ', { t: 'Sarasota table', href: CVV }, ' and in ', { t: 'what the numbers mean', href: CVV_MEAN }, '. It is not a Tampa ordinance, and it is not a bid for a 950-square-foot unit on your lot. Utility extensions, a flood-zone floor, and a garage conversion are different scopes.'] },
                    { p: 'The workmanship warranty on the construction is two years under CGC1542451. Manufacturer warranties on equipment are separate. Financing through Service Finance, Ygrene, Renew Financial, and GreenSky is available, subject to credit approval. Zoning approval is not a building permit, and a building permit is not a promise that the association will allow a second kitchen.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(TAMPA_ADU, 'City of Tampa, accessory dwelling units'),
                    src(TAMPA_ADU_GUIDE, 'City of Tampa ADU general standards'),
                    src(TAMPA_ADU_NEWS, 'City of Tampa, 2024 ADU rule changes'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(FBC, 'Florida Building Commission'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(CVV, '2025 Cost vs. Value, Sarasota ADU project'),
                ] }],
            },
        ],
        quoteHeading: 'Get a Tampa ADU estimate after the parcel check',
        quoteText: 'Tell us the address. We will say whether the city map, an extended family residence, or the county is the path, and then send a line-item proposal. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request an ADU estimate',
        faqs: [
            { q: 'What is an ADU in Tampa?', a: 'A second dwelling on the same lot as the main house, with its own kitchen, bathroom, and sleeping area. The City of Tampa describes it that way on its planning page.' },
            { q: 'Where does the city allow an ADU?', a: 'The planning page names Seminole Heights, the area around Lowry Park, the East Tampa Overlay, and the Tampa Heights Overlay. A 2026 city news post describes a 2024 expansion that added more neighborhoods. We check the current map for the parcel.' },
            { q: 'What is an extended family residence?', a: 'The city\'s planning page says that outside the ADU areas, a second living space for a family member is an extended family residence, with different rules. It is not the same application as an ADU.' },
            { q: 'Does the owner have to live on the property?', a: 'The ADU guide says the owner must reside on the property. The August 2026 news post says the owner may live in the main house or in the ADU. We follow the standard that applies to the parcel on the day we file.' },
            { q: 'How large can a Tampa ADU be?', a: 'The city\'s general-standards guide states a maximum of 950 square feet, with larger setbacks if the unit exceeds 15 percent of the lot. Overlay districts can differ. The guide for that district controls.' },
            { q: 'Is a Tampa mailing address enough?', a: 'No. Unincorporated Hillsborough, including many Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene lots, is not the city ADU map. The county reviews those addresses.' },
            { q: 'Is a garage conversion an ADU?', a: 'Only if it is a separate dwelling with cooking, bathing, and sleeping, and the zoning allows it. A garage opened into the house without a kitchen is living space. That is a different permit.' },
            { q: 'Does an ADU need a building permit?', a: 'Yes. Zoning approval and a building permit are both real steps. The building permit is filed on Accela inside the city, or through HillsGovHub in the unincorporated county, under Fla. Stat. § 553.79.' },
            { q: 'What code edition applies?', a: 'The filing date decides. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). A detached unit is designed for the wind speed on that lot. Tampa is outside the high-velocity hurricane zone.' },
            { q: 'What if the lot is in a flood zone?', a: 'The finished floor and the equipment have to meet the flood rules for the mapped zone. We do not assume a backyard is above the required elevation. The survey and the flood reviewer decide.' },
            { q: 'Is $160,428 the price of a Tampa ADU?', a: 'No. That figure is the 2025 Cost vs. Value Report\'s Sarasota market price for one defined accessory dwelling project. A Tampa unit is priced from the lot, the utilities, and the flood rule, in a line-item proposal.' },
            { q: 'Do you run new water and power to the unit?', a: 'When the unit needs them, yes. The city guide says a separate utility meter is permitted. The proposal lists the connections. It does not assume the existing service is large enough.' },
            { q: 'Can a condo association allow an ADU?', a: 'A condominium is a different ownership. Adding a dwelling that touches common elements follows Fla. Stat. § 718.113. Most backyard ADUs are on single-house lots, not in stacked condos.' },
            { q: 'What warranty applies?', a: 'Two years on workmanship under license CGC1542451, plus manufacturer warranties on the equipment that is installed. Zoning approval is not a warranty.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000, under Fla. Stat. § 713.135, before the first inspection.' },
        ],
        related: [
            { label: 'ADU cost', to: '/guides/adu-cost-florida/' },
            { label: 'Accessory dwelling units', to: '/services/accessory-dwelling-units/' },
            { label: 'Garage conversions', to: '/services/garage-conversions/' },
            { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
            { label: 'Tampa service area', to: '/areas-we-serve/hillsborough/tampa/' },
        ],
    },
    {
        path: '/services/outdoor-kitchens/sarasota/',
        kind: 'city',
        date: DATE,
        h1: 'Outdoor Kitchens in Sarasota, FL',
        metaTitle: 'Outdoor Kitchens in Sarasota, FL | Brothers Remodelers',
        metaDescription: 'Outdoor kitchens in Sarasota, FL, for city and county lots, with gas, power, and a cover planned for salt air and flood zones. License CGC1542451.',
        serviceType: 'Outdoor kitchen',
        serviceName: 'Outdoor kitchen',
        defaultCity: 'Sarasota County',
        areaServed: sarasotaArea,
        image: '/images/service-outdoor-living.webp',
        imageAlt: 'Covered outdoor kitchen beside a pool',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Outdoor kitchens', to: '/services/outdoor-kitchens' },
            { label: 'Sarasota' },
        ],
        hero: 'A built-in grill, a sink, and power on a Sarasota lot, permitted by the city or by Sarasota County, and specified for salt air.',
        byline,
        answerHeading: 'Who builds outdoor kitchens in Sarasota?',
        answer: 'Brothers Remodelers builds outdoor kitchens on Sarasota addresses under Florida license CGC1542451. A freestanding grill rolled onto a patio is not this project. A built-in grill tied to gas, a sink tied to plumbing, or a new cover tied to the house is. Inside the city limits the City of Sarasota reviews it. Outside the city, Sarasota County does. The barrier keys add flood and wind rules the mainland does not always share.',
        sections: [
            {
                h2: 'City of Sarasota or Sarasota County',
                blocks: [
                    { p: ['The City of Sarasota Building and Permitting office reviews projects inside the city. Under the city\'s permitting page, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). That page is ', { t: 'Building and Permitting', href: SARA }, '. City Hall is at 1565 1st Street, and permitting is handled with the city\'s development services offices.'] },
                    { p: ['An address that says Sarasota but sits outside the city limits is ', { t: 'Sarasota County', href: SCGOV }, '. Siesta Key, the mainland south of the city, and many Palmer Ranch and Bee Ridge lots are not the same desk. We look up the parcel. Mixing the two is how a gas line review stalls.'] },
                    { p: ['A permit is required when the work adds gas, electrical, or plumbing, under ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. The city\'s own residential checklists cover homeowner remodels. An outdoor kitchen that only sets a grill cabinet on an existing slab, with no new utility, is a smaller scope, and the proposal says so.'] },
                ],
            },
            {
                h2: 'Salt air, wind, and the cover',
                blocks: [
                    { p: ['Sarasota sits on Sarasota Bay, with Siesta Key, Lido Key, and Longboat Key on the Gulf side. Salt air corrodes indoor cabinet boxes and ordinary hinges. The boxes, the counter, and the fasteners are specified for sun and rain. Indoor kitchen cabinets are the wrong material. The Florida Building Code still governs a new cover. The ', { t: 'code editions', href: FBC }, ' are the state\'s. Sarasota County is outside the high-velocity hurricane zone.'] },
                    { p: 'A screen enclosure is not automatically structure for a built-in grill. If the existing lanai frame is damaged, it is repaired or left out of the scope. It is not used to hold a hood until it is sound. Clearance to the cover, drainage of the slab, and where the grease goes are checked before the cabinet run is drawn.' },
                    { p: ['Keys and other mapped flood hazard areas follow floodplain rules. ', { t: 'FEMA floodplain management', href: FEMA }, ' is the federal frame. The city publishes a substantial-improvement package for flood work. Equipment and a gas line in a flood zone are not placed at an elevation we have not verified.'] },
                ],
            },
            {
                h2: 'Associations on the mainland and the keys',
                blocks: [
                    { p: ['Sarasota neighborhoods often have architectural committees, including on the keys and in mainland communities such as Palmer Ranch. ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' limits a homeowners association to the recorded standards. A new cover, a grill that is visible from the street, or a change to a lanai screen is commonly an association review even when the building department is silent about the cabinet box.'] },
                    { p: ['Condominium lanais follow ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' when the work touches a common element. A grill on a condo balcony is often prohibited by the association even when a house on the mainland could have one. We read the documents before we order equipment.'] },
                    { p: noc },
                ],
            },
            {
                h2: 'What sets the price of a Sarasota outdoor kitchen',
                blocks: [
                    { p: ['We found no published Sarasota average for outdoor kitchens. Nationally, Angi lists an average of $16,425, with most projects between $6,310 and $26,903. Gas, electric, a sink, the counter material, and whether a new cover is required move the number. The ', { t: 'outdoor kitchen cost guide', to: '/guides/outdoor-kitchen-cost-florida/' }, ' gives prices by size and by part. You get a line-item proposal after the visit.'] },
                    { p: 'The workmanship warranty is two years under CGC1542451. Manufacturer warranties on the grill and the other equipment are separate and are in the closeout. Financing through Service Finance, Ygrene, Renew Financial, and GreenSky is available, subject to credit approval.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(SARA, 'City of Sarasota Building and Permitting'),
                    src(SCGOV, 'Sarasota County'),
                    src(FBC, 'Florida Building Commission'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(FEMA, 'FEMA floodplain management'),
                ] }],
            },
        ],
        quoteHeading: 'Get a Sarasota outdoor kitchen estimate',
        quoteText: 'Tell us the city or the county address, whether you already have a cover, and whether you want a sink. We visit, confirm the permit desk, and send a line-item proposal. Two-year workmanship warranty.',
        cta: 'Request an outdoor kitchen estimate',
        faqs: [
            { q: 'Do you build outdoor kitchens in the City of Sarasota?', a: 'Yes. The city\'s Building and Permitting office reviews work inside the city limits, under the Florida Building Code edition in force on the filing date.' },
            { q: 'What about a Sarasota address outside the city?', a: 'Sarasota County reviews unincorporated addresses. Siesta Key and many mainland communities are not the city desk. We look up the parcel before we file.' },
            { q: 'Does an outdoor kitchen need a permit?', a: 'Yes, when it adds gas, electrical, or plumbing. A grill that rolls onto the patio and plugs into an existing outlet is not that project.' },
            { q: 'Can the kitchen go under an existing lanai?', a: 'Often, if the frame is sound and the clearance and the slab drainage work. A damaged screen enclosure is repaired or left out of the scope. It is not used as structure until it is sound.' },
            { q: 'Will you use indoor cabinets outside?', a: 'No. Salt air and rain destroy indoor boxes. The cabinets and the counter are specified for the exposure on that lot.' },
            { q: 'Are Siesta Key and Lido Key different from the mainland?', a: 'They are more exposed to salt and more often in mapped flood hazard areas. Equipment height and fasteners follow the flood rule and the wind requirement for that lot.' },
            { q: 'Is Sarasota in the high-velocity hurricane zone?', a: 'No. That zone is Miami-Dade and Broward. A new cover is still designed to the Florida Building Code wind speed for the address.' },
            { q: 'Do associations review outdoor kitchens?', a: 'Often. Fla. Stat. § 720.3035 limits the board to the recorded standards. A visible grill or a new cover is a common architectural review even when the cabinet box itself is not.' },
            { q: 'Can a condo balcony get a built-in grill?', a: 'Only if the association documents allow it. Fla. Stat. § 718.113 covers material alterations of common elements. Many associations prohibit grills on balconies.' },
            { q: 'What code edition is in effect?', a: 'The filing date decides. In the City of Sarasota, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
            { q: 'How much does an outdoor kitchen cost in Sarasota?', a: 'We found no published Sarasota average. Angi lists $16,425 as the national average, with most projects between $6,310 and $26,903. Your price is the line-item proposal after we see the slab, the gas, and the cover.' },
            { q: 'Who pulls the permit?', a: 'Brothers Remodelers files it, with the city or the county that owns the parcel. License CGC1542451.' },
            { q: 'What warranty applies?', a: 'Two years on workmanship, plus the manufacturer warranties on the grill and the other installed equipment.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000, under Fla. Stat. § 713.135, before the first inspection.' },
            { q: 'Do you work only in Sarasota?', a: 'This page is the Sarasota address. The company also serves Hillsborough, Pinellas, Pasco, and Manatee. We do not take work outside those five counties.' },
        ],
        related: [
            { label: 'Outdoor kitchen cost', to: '/guides/outdoor-kitchen-cost-florida/' },
            { label: 'Outdoor kitchens', to: '/services/outdoor-kitchens/' },
            { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
            { label: 'Sarasota service area', to: '/areas-we-serve/sarasota/sarasota/' },
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
        ],
    },
    {
        path: '/services/kitchen-remodeling/palm-harbor/',
        kind: 'city',
        date: DATE,
        h1: 'Kitchen Remodeling in Palm Harbor, FL',
        metaTitle: 'Kitchen Remodeling in Palm Harbor, FL | Brothers Remodelers',
        metaDescription: 'Kitchen remodeling in Palm Harbor, FL, an unincorporated Pinellas community permitted by the county, not by a city hall. License CGC1542451. Free estimates.',
        serviceType: 'Kitchen remodeling',
        serviceName: 'Kitchen remodeling',
        defaultCity: 'Pinellas County',
        areaServed: palmArea,
        image: '/images/kitchen.webp',
        imageAlt: 'Remodeled kitchen with a sink under a window',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling' },
            { label: 'Palm Harbor' },
        ],
        hero: 'A Palm Harbor kitchen permitted by Pinellas County, because Palm Harbor is unincorporated and has no city building department of its own.',
        byline,
        answerHeading: 'Who remodels kitchens in Palm Harbor?',
        answer: 'Brothers Remodelers remodels kitchens in Palm Harbor under Florida license CGC1542451. Palm Harbor is an unincorporated community in north Pinellas County. Pinellas County Building and Development Review Services reviews the permit, not a town hall. The county\'s own page says it serves the unincorporated area. Ozona, Crystal Beach, and the inland golf communities are the same county desk, with very different houses.',
        sections: [
            {
                h2: 'The permit desk is the county',
                blocks: [
                    { p: ['Pinellas County explains which building department serves which place on its ', { t: 'building departments page', href: PIN }, '. Unincorporated Palm Harbor is the county. The county\'s ', { t: 'permit application page', href: PINAPP }, ' and its ', { t: 'residential permits list', href: PINRES }, ' include interior remodels and the trade permits for electrical, plumbing, and gas.'] },
                    { p: ['A kitchen that changes plumbing, electrical, gas, or walls needs a permit under ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. The county\'s application page describes cosmetic painting and similar finish work as generally not a building permit, and describes structural and system work as work that is. A door-only reface that leaves the pipes is the cabinet page. Moving the sink is this page.'] },
                    { p: noc },
                ],
            },
            {
                h2: 'Ozona, Crystal Beach, and the inland subdivisions',
                blocks: [
                    { p: 'Palm Harbor\'s waterfront neighborhoods, including Ozona and Crystal Beach, sit on St. Joseph Sound. Many of those houses are older, on slabs, with kitchens planned as one working wall. Salt air and a flood zone are both possible on the same lot. Inland, 1970s through 1990s subdivisions and golf communities such as Lansbrook, Highland Lakes, and Innisbrook have larger kitchens and an architectural committee that often controls work hours, dumpsters, and any exterior opening.' },
                    { p: ['Low-lying waterfront lots are where flood rules show up. ', { t: 'FEMA floodplain management', href: FEMA }, ' is the federal frame. Pinellas County applies the mapped zone to the parcel. A sink that stays on its center avoids a slab cut. A sink that moves means opening the slab, rerouting the drain, and patching it. That is a different price and a different inspection.'] },
                ],
            },
            {
                h2: 'Associations and the wind rule',
                blocks: [
                    { p: ['Golf and lake communities commonly have architectural review. ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' limits the board to the recorded standards. Interior cabinet work is often a scheduling rule. A new window over the sink is an exterior change and a wind-borne opening. Pinellas is outside the high-velocity hurricane zone. The Florida Building Code still sets the design pressure for that opening. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), per the ', { t: 'Florida Building Commission', href: FBC }, '.'] },
                    { p: 'We do not promise an insurance premium change because a kitchen was remodeled. Wind-mitigation paperwork is about the envelope, not the cabinets. If a window is in the scope, the product approval is in the permit set.' },
                ],
            },
            {
                h2: 'Sarasota market figures, labeled as Sarasota',
                blocks: [
                    { p: ['The 2025 Cost vs. Value Report publishes a Sarasota, Florida column, not a Palm Harbor column. In that Sarasota market, a minor kitchen that keeps 30 linear feet of boxes is $28,579, a midrange major kitchen is $81,115, and an upscale major kitchen is $161,192. Those are defined projects on the ', { t: 'Sarasota table', href: CVV }, '. The report says a defined project does not predict one address. Read ', { t: 'what the numbers mean', href: CVV_MEAN }, '. A Palm Harbor kitchen is the line-item proposal after the visit.'] },
                    { p: 'The workmanship warranty is two years under CGC1542451. Financing through Service Finance, Ygrene, Renew Financial, and GreenSky is available, subject to credit approval.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(PIN, 'Pinellas County building departments'),
                    src(PINAPP, 'Pinellas County, applying for a permit'),
                    src(PINRES, 'Pinellas County residential permits'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(FBC, 'Florida Building Commission'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(CVV, '2025 Cost vs. Value, Sarasota market'),
                ] }],
            },
        ],
        quoteHeading: 'Get a Palm Harbor kitchen estimate',
        quoteText: 'Tell us whether the sink stays and whether the house is on the water or inland. We visit, confirm the county permit path, and send a line-item proposal. Two-year workmanship warranty. License CGC1542451.',
        cta: 'Request a kitchen estimate',
        faqs: [
            { q: 'Who permits a kitchen in Palm Harbor?', a: 'Pinellas County. Palm Harbor is unincorporated. There is no city building department for the community. The county\'s building-departments page is the map.' },
            { q: 'Does every kitchen remodel need a permit?', a: 'A remodel that changes plumbing, electrical, gas, or walls does, under Fla. Stat. § 553.79. A cosmetic refresh that leaves those systems alone is a different scope, and the proposal names which one it is.' },
            { q: 'Are Ozona and Crystal Beach the same permit desk as Lansbrook?', a: 'Yes. They are all unincorporated Pinellas. The houses are not the same. Waterfront lots are more often in a flood zone. Inland golf communities are more often an association review.' },
            { q: 'Why does moving the sink cost more?', a: 'Most of these houses are on a slab. Moving the sink means cutting the slab, rerouting the drain, and patching it. Leaving the sink on its center avoids that work.' },
            { q: 'Is Palm Harbor in the high-velocity hurricane zone?', a: 'No. That zone is Miami-Dade and Broward. A new window is still rated for the design pressure on that wall under the Florida Building Code.' },
            { q: 'Which code edition applies?', a: 'The filing date decides. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
            { q: 'Do golf-course associations review a kitchen?', a: 'They often review work hours, dumpsters, and any exterior opening. Fla. Stat. § 720.3035 limits them to the recorded standards. Interior cabinet work is usually a schedule, not a design denial.' },
            { q: 'Are the Sarasota Cost vs. Value numbers a Palm Harbor bid?', a: 'No. They are the report\'s Sarasota market prices for three defined kitchens: $28,579, $81,115, and $161,192. Your price is the line-item proposal for the house we measure.' },
            { q: 'Will a new kitchen lower my insurance?', a: 'We do not promise that. Wind-mitigation forms are about the envelope. Cabinets are not the envelope. A window in the scope is documented with its product approval.' },
            { q: 'Can you reface instead of replacing the boxes?', a: 'Yes, when the boxes are square and the layout stays. That scope is cabinet refacing. Swollen sink bases are replaced, not refaced.' },
            { q: 'Who files the permit?', a: 'Brothers Remodelers, through the Pinellas County portal, under license CGC1542451.' },
            { q: 'What about a flood-zone kitchen on the Sound?', a: 'If the work is a substantial improvement of a building in a mapped flood hazard area, the flood rules for that zone apply. We do not guess the elevation. The survey does.' },
            { q: 'What warranty applies?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties on the cabinets and appliances that are installed.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000, under Fla. Stat. § 713.135, before the first inspection.' },
            { q: 'Do you serve only Palm Harbor?', a: 'This page is Palm Harbor. The company also serves the rest of Pinellas and Hillsborough, Pasco, Manatee, and Sarasota. We do not take work outside those five counties.' },
        ],
        related: [
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
            { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
            { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
            { label: 'Palm Harbor service area', to: '/areas-we-serve/pinellas/palm-harbor/' },
        ],
    },
];
