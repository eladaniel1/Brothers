const FBC_CODES = 'https://www.floridabuilding.org/c/default.aspx?menu=Building_Codes';
const FBC_MILE = 'https://www.floridabuilding.org/fbc/commission/FBC_1026/Commission/FBC-Updated-Commission-Milestones.pdf';
const S553 = 'https://www.flsenate.gov/Laws/Statutes/2025/553.79';
const S713 = 'https://www.flsenate.gov/Laws/Statutes/2025/713.135';
const S720 = 'https://www.flsenate.gov/Laws/Statutes/2025/720.3035';
const S718 = 'https://www.flsenate.gov/Laws/Statutes/2025/718.113';
const FEMA = 'https://www.fema.gov/floodplain-management';
const FLOIR = 'https://floir.com/';
const CITIZENS = 'https://www.citizensfla.com/';
const HCFL = 'https://hcfl.gov/businesses/permits-and-records/permits';
const PIN = 'https://pinellas.gov/building-departments-in-pinellas-county/';
const PINAPP = 'https://pinellas.gov/applying-for-a-building-permit/';
const PASCO = 'https://www.pascocountyfl.gov/services/building_construction/';
const MAN = 'https://www.mymanatee.org/departments/development-services-department/building-division';
const ACCELA = 'https://aca-prod.accela.com/TAMPA/Default.aspx';
const CVV = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';
const DISASTER = 'https://www.floridadisaster.org/';
const src = (href, label) => ({ href, label });

export const depthB = {
    '/services/outdoor-kitchens/': {
        sections: [
            {
                h2: 'Gas, power, and water under the Florida code',
                blocks: [
                    { p: ['An outdoor kitchen is a set of systems sitting in the weather. Gas piping, a new circuit, and a sink are each regulated work under ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. The Florida Building Code, including the fuel-gas, mechanical, plumbing, and electrical volumes, is the code the reviewer uses. The 8th Edition (2023) took effect December 31, 2023. The Florida Building Commission\'s milestone record sets the 9th Edition (2026) effective date at December 31, 2026. An application filed before that date is reviewed on the edition then in force. We do not design to a brochure.'] },
                    { p: 'Receptacles in a damp or wet location need the protection the electrical code requires for that location, including ground-fault protection where the code calls for it. A grill tied to the house gas meter is not a portable cylinder rolled onto the pavers. The shutoff, the piping material, and the sediment trap are drawn before the cabinet is built around them. A sink needs a supply and a drain that will not pond on a slab that was pitched to shed rain, not to hold a trap. We check the slope before we promise the sink.' },
                    { p: 'The cabinet box is a marine problem even when the lot is inland. Summer heat on a dark counter, afternoon rain, and months of humidity delaminate indoor particleboard. We use boxes and fasteners specified for exterior exposure. On Pinellas barrier-island lots, Anna Maria, and the Sarasota keys, salt air is the extra load on hinges, burners, and refrigeration coils. Those lots get corrosion-resistant hardware. A Land O\' Lakes courtyard does not automatically get the same metal.' },
                ],
            },
            {
                h2: 'Wind, flood, and the screen cage',
                blocks: [
                    { p: ['If the kitchen sits under a screen enclosure, the enclosure is a structure in the wind, not a decoration. After the 2024 storms, many cages on this coast were racked. We do not hang a grill cabinet from a beam that is already out of line. A new cover is engineered and permitted on its own. Glazed openings that become part of the conditioned house, if you later enclose the lanai, fall under the wind-borne debris rules in the Florida Building Code. Screen is not impact glazing. Hurricane season context for the state is published by the ', { t: 'Florida Division of Emergency Management', href: DISASTER }, '.'] },
                    { p: ['A patio that is the lowest floor of a house in a Special Flood Hazard Area can pull a large project into the substantial-improvement test the National Flood Insurance Program describes. ', { t: 'FEMA floodplain management', href: FEMA }, ' is the federal frame. The local floodplain office applies it to the address. We run that question before the grill is ordered, using the same approach as our FEMA guide. A kitchen on a second-story balcony of a condo is a different problem: the slab may be post-tensioned, and ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' governs material alterations of the common elements. We scan before anyone cores the slab.'] },
                ],
            },
            {
                h2: 'Which desk gets the outdoor-kitchen permit',
                blocks: [
                    { p: ['Tampa city limits use ', { t: 'Accela', href: ACCELA }, '. Unincorporated Hillsborough uses ', { t: 'HillsGovHub', href: HCFL }, '. Pinellas County Building and Development Review Services, at 440 Court Street in Clearwater, permits unincorporated Pinellas and the towns listed on ', { t: 'its building-department page', href: PIN }, ', including Belleair Beach, Belleair Shores, Indian Rocks Beach, Kenneth City, Oldsmar, and Safety Harbor. St. Petersburg and Clearwater run their own departments. ', { t: 'Pinellas explains the permit types', href: PINAPP }, ', including residential trade work.'] },
                    { p: ['Pasco takes applications on ', { t: 'PascoGateway', href: PASCO }, ', with permitting counters in New Port Richey, Land O\' Lakes, and Dade City. Manatee\'s Building Division is at 9000 Town Center Parkway, Lakewood Ranch, and applications go through Accela, as ', { t: 'mymanatee.org', href: MAN }, ' describes. Sarasota County reviews unincorporated lots. Venice city limits use the city\'s electronic portal. HOA architectural review under ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' often runs first in New Tampa, Lakewood Ranch, and Sarasota golf communities, because the grill, the counter color, and a new cover are visible from the common area.'] },
                    { p: ['Over $5,000, the notice of commencement copy is filed before the first inspection (', { t: 'Fla. Stat. § 713.135', href: S713 }, '). You sign. We record and file. The workmanship warranty is two years under CGC1542451. For published market prices, see the ', { t: 'outdoor kitchen cost guide', to: '/guides/outdoor-kitchen-cost-florida/' }, '.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(FBC_CODES, 'Florida Building Commission, adopted codes'),
                    src(FBC_MILE, 'Florida Building Commission milestones, 9th Edition effective date'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(DISASTER, 'Florida Division of Emergency Management'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PINAPP, 'Pinellas County, applying for a building permit'),
                    src(PASCO, 'Pasco County Building Construction Services'),
                    src(MAN, 'Manatee County Building Division'),
                    src(ACCELA, 'City of Tampa Accela'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Does an outdoor kitchen need a gas permit?', a: 'Yes, when the grill is piped to the house gas system. A portable grill on its own cylinder is not that project.' },
            { q: 'Can you put the kitchen under a damaged screen cage?', a: 'No. We inspect the cage first. A racked beam is not a place to hang cabinets.' },
            { q: 'Which code edition applies?', a: 'The filing date decides. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), per the Florida Building Commission milestone record.' },
            { q: 'Do New Tampa and Lakewood Ranch boards review an outdoor kitchen?', a: 'When the work is visible outside, yes. Fla. Stat. § 720.3035 is the architectural-control statute. We submit the recorded standards they actually adopted.' },
            { q: 'Is there a Sarasota market price for an outdoor kitchen?', a: 'No. The 2025 Cost vs. Value Sarasota table does not include that project. The proposal after the visit is the price.' },
            { q: 'Who verifies CGC1542451?', a: 'The Florida DBPR license search. Licensed Florida Certified General Contractor, CGC1542451, for Republic Renovations Inc d/b/a Brothers Remodelers.' },
        ],
    },
    '/services/bathroom-remodeling/tub-to-shower-conversion/': {
        sections: [
            {
                h2: 'Plumbing code, the valve, and the pan',
                blocks: [
                    { p: ['Taking a tub out and building a shower is plumbing work. ', { t: 'Fla. Stat. § 553.79', href: S553 }, ' is why the permit exists: altering a plumbing system requires a permit. The Florida Building Code, Plumbing, is the volume the inspector uses for the trap, the drain size, and the valve. A tub valve and a shower valve are not interchangeable. The shower valve is pressure-balanced or thermostatic as the code and the fixture require, so a toilet flush does not spike the water on the person standing there.'] },
                    { p: 'The pan is sloped to the drain and covered by a sheet or liquid membrane before tile. Tile is the wearing surface. In this climate the membrane is what keeps a slow leak from becoming a soft floor and a mold complaint six months later. We inspect that membrane, and the city or county inspector sees the plumbing, before tile hides it. Niches are part of the waterproofed wall. They are not cut in after the fact.' },
                    { p: 'On a monolithic slab, which is the floor under most ranch houses from Brandon to Bradenton, keeping the drain on the tub\'s center avoids a saw cut. Moving it means a trench, a new trap, an underground inspection, and a patch. Pier-and-beam houses in older Seminole Heights and parts of St. Petersburg are framed instead. The slope is built in wood, and the subfloor has to be stiff enough for the tile. We say which floor you have at the visit.' },
                ],
            },
            {
                h2: 'Humidity, ventilation, and salt air',
                blocks: [
                    { p: 'A shower that is watertight in the wall still loads the room with vapor. The fan has to move that air outdoors, not into the attic. A fan that terminates in the attic is how Florida bathrooms grow ceiling stains. If the existing fan is ducted wrong, replacing the duct is part of the conversion, not an extra discovered at trim. Coastal baths on the Pinellas beaches, the Manatee islands, and Sarasota\'s keys get corrosion-resistant trim and valve finishes. Inland Pasco houses get a finish chosen for the room, not a coastal spec pasted on.' },
                    { p: ['The Sarasota market midrange bathroom in the 2025 Cost vs. Value Report is $26,113 and still includes a tub. Use it only as a picture of a small bath that kept the tub. This conversion is a different scope. The Journal of Light Construction page is the ', { t: 'Sarasota market table', href: CVV }, '.'] },
                ],
            },
            {
                h2: 'Flood, condos, and the five permit desks',
                blocks: [
                    { p: ['A single bath rarely trips a substantial-improvement finding by itself. A bath plus a kitchen plus new openings can. If the house is in a Special Flood Hazard Area, we check the local floodplain test before we stack scopes. ', { t: 'FEMA\'s floodplain management pages', href: FEMA }, ' describe the federal frame. The city or county applies it.'] },
                    { p: ['Condo stacks are shared. A conversion that stays in the existing chase is still an alteration the association may have to approve. ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' covers material alterations of common elements. We do not core a post-tensioned slab. HOA interiors follow ', { t: '§ 720.3035', href: S720 }, ' only when the recorded standards reach the work. Most interior conversions are a work-hour and insurance-certificate issue, not a design-review issue.'] },
                    { p: ['Tampa city limits: ', { t: 'Accela', href: ACCELA }, '. Unincorporated Hillsborough: ', { t: 'HillsGovHub', href: HCFL }, '. Pinellas unincorporated and the listed towns: ', { t: 'pinellas.gov', href: PIN }, ', and the county says window replacement, water heaters, and similar system changes are typical permit work on ', { t: 'its permit page', href: PINAPP }, '. Pasco: ', { t: 'PascoGateway', href: PASCO }, '. Manatee: ', { t: 'the Building Division', href: MAN }, '. Venice city limits: the city\'s electronic portal. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' requires the notice of commencement copy before the first inspection. Two-year workmanship warranty. License CGC1542451.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(FBC_CODES, 'Florida Building Commission codes'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(CVV, '2025 Cost vs. Value, Sarasota market'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County Building Construction Services'),
                    src(MAN, 'Manatee County Building Division'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Does the shower valve have to be a pressure-balance valve?', a: 'The valve has to meet the plumbing code for a shower. We install the type the code and the fixture require, and the inspector sees it.' },
            { q: 'Can the fan dump into the attic?', a: 'No. Shower vapor has to leave the house. A duct that ends in the attic is corrected as part of the job.' },
            { q: 'Will one bathroom trip the flood rule?', a: 'Rarely by itself. Combined with other work in a Special Flood Hazard Area, it can. We check before scopes are stacked.' },
            { q: 'Do you cut post-tension slabs in condos?', a: 'No. Those slabs are scanned. A missed tendon is structural. Many conversions stay in the existing chase for that reason.' },
            { q: 'Which edition of the code is the pan built to?', a: 'The Florida Building Code edition in force for the application. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
            { q: 'Is the $26,113 figure your conversion price?', a: 'No. That is the Sarasota market midrange bath in the Cost vs. Value Report, and that project still has a tub.' },
        ],
    },
};
