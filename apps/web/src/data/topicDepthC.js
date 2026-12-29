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

export const depthC = {
    '/services/bathroom-remodeling/walk-in-showers/': {
        sections: [
            {
                h2: 'Curbless showers on a Florida slab',
                blocks: [
                    { p: 'A curbless shower is a floor problem before it is a glass problem. The bathroom floor and the shower floor meet, so the shower floor has to sit lower, or the whole bathroom floor has to be rebuilt to create the slope. Most houses we work in from Hillsborough through Sarasota are slab-on-grade. Recessing the shower means cutting and lowering concrete, then building a bonded waterproofing system that turns up the walls. If a joist, a plumbing stack, or a post-tension cable is in the way, the honest answer is a low curb. We say that before glass is templated.' },
                    { p: 'Linear drains let the slope run one direction, which is often the only way a narrow hall bath can lose its curb. The membrane, the corners, and every penetration are complete before tile. In this humidity, a pinhole becomes a soft spot. The inspector and our own check both happen while the membrane is visible. Large-format tile needs a flat, stiff substrate. On older wood floors in Seminole Heights, Hyde Park, and parts of St. Petersburg, that means stiffening the joists first. Tile laid over a bouncing pine floor cracks, curb or no curb.' },
                    { p: ['A private single-family house is not automatically reviewed as a commercial accessibility project. We still build the entry, the seat blocking, and the controls the household asked for. When a building is required to meet the accessibility volume of the Florida Building Code, the permit set follows that volume. We do not paste commercial clearances onto a hall bath and call them required. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). See the ', { t: 'Florida Building Commission', href: FBC_CODES }, ' and the ', { t: 'milestone PDF', href: FBC_MILE }, '.'] },
                ],
            },
            {
                h2: 'Ventilation, glass, and the Sarasota benchmark',
                blocks: [
                    { p: 'The shower can be perfect and the room can still grow mold if the fan dumps into the attic. We duct the fan outdoors and size it for the room. Coastal houses add salt to every metal finish in a bath that opens to a balcony. Those finishes are specified. Inland finishes are not upgraded for a coast the house does not have.' },
                    { p: ['If the shower includes a new exterior window, and the lot is in the wind-borne debris region, that window is impact-rated or protected. The region is defined in the Florida Building Code: within one mile of the coast at 130 mph and anywhere the ultimate design wind speed is 140 mph or greater. Miami-Dade and Broward are the High-Velocity Hurricane Zone. We do not work there. The Sarasota market universal-design bathroom, which includes a zero-threshold shower in a 5-by-7 room, is $41,630 in the ', { t: '2025 Cost vs. Value table', href: CVV }, '. That is one specified room, not your shower.'] },
                ],
            },
            {
                h2: 'Permits, associations, and flood',
                blocks: [
                    { p: ['A new pan and valve are a plumbing permit under ', { t: '§ 553.79', href: S553 }, '. A new fan circuit is electrical. Tampa uses ', { t: 'Accela', href: ACCELA }, '. Unincorporated Hillsborough uses ', { t: 'HillsGovHub', href: HCFL }, '. Pinellas County\'s role, and the list of towns it permits, is on ', { t: 'pinellas.gov', href: PIN }, '. ', { t: 'PascoGateway', href: PASCO }, ' is Pasco. Manatee\'s Building Division address and Accela portal are on ', { t: 'mymanatee.org', href: MAN }, '. Venice city limits are electronic through the city.'] },
                    { p: ['Grab-bar blocking goes in while the wall is open. The bars can be mounted now or later. Condo approvals follow the declaration and, where the common elements are altered, ', { t: '§ 718.113', href: S718 }, '. HOA work hours follow the recorded rules under ', { t: '§ 720.3035', href: S720 }, '. A shower inside a larger remodel in a flood zone is checked against the substantial-improvement test ', { t: 'FEMA describes', href: FEMA }, '. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' puts the notice of commencement copy on file before the first inspection. Two-year workmanship warranty. CGC1542451.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(FBC_CODES, 'Florida Building Commission'),
                    src(FBC_MILE, 'Commission milestones, 9th Edition date'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(CVV, '2025 Cost vs. Value, Sarasota market'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Is a curbless shower required by code in a house?', a: 'Not in a typical single-family house. We build it when the floor can take the slope and you want it. Commercial accessibility rules apply when that volume of the code applies to the building.' },
            { q: 'What stops a zero-entry pan?', a: 'A joist, a post-tension cable, or a floor that cannot be lowered. Then the buildable shower has a low curb, and the proposal says the height.' },
            { q: 'Do you waterproof before tile?', a: 'Yes. The membrane is inspected before tile. That sequence does not change by county.' },
            { q: 'Does a new shower window have to be impact glass?', a: 'When the opening is in the wind-borne debris region, it has to be impact-rated or covered by an approved shutter. We confirm the address.' },
            { q: 'Where is the Manatee permit filed?', a: 'Manatee County Development Services, 9000 Town Center Parkway, Lakewood Ranch, through Accela, for county jurisdiction. Cities inside Manatee have their own departments.' },
            { q: 'Is $41,630 the curbless price?', a: 'No. That is the Sarasota market universal-design bathroom in the 2025 Cost vs. Value Report, one specified 5-by-7 room.' },
        ],
    },
    '/services/bathroom-remodeling/walk-in-tubs/': {
        sections: [
            {
                h2: 'What a walk-in tub asks of a Florida bathroom',
                blocks: [
                    { p: 'The tub is a fixture with a door, a seat, and a drain that must empty before the door opens. The room around it has to let a person reach that door. We measure the path from the bathroom door to the tub door, the swing of both doors, and the reach to the hand shower from the seat. A tub that fits the alcove and blocks the only path is the wrong tub. Aging in place is that whole path, not the brochure photo.' },
                    { p: 'The alcove in a 1960s Tampa or Bradenton ranch was built for a 30-by-60 steel tub. Many walk-in units are deeper. If the unit does not fit, the wall moves or a different unit is chosen. We do not force a fit by cutting a structural block wall without an engineered lintel in the permit set. The drain either matches the old center or the slab is cut. Heaters and whirlpool pumps, when the chosen unit has them, are electrical and go on the same permit. There is no separate surprise circuit.' },
                    { p: 'Water supply matters. A tub that fills from a tired water heater can take a long time, and the door stays shut until it drains. We look at the heater and the mixing valve as part of the selection, not after delivery. Coastal trim is corrosion-resistant. Inland trim is not dressed up to match a beach house.' },
                ],
            },
            {
                h2: 'Permits, condos, and associations',
                blocks: [
                    { p: ['Connecting the drain and the valve is plumbing. A pump or heater is electrical. Both need permits under ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. Under the Florida Building Code, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). Private single-family houses are not automatically held to the commercial accessibility code. We build the clearances you need. We do not invent a code section that does not apply.'] },
                    { p: ['Ground-floor condos are the usual setting, because a heavy tub and a shared stack do not belong on a guess. ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' is the condominium alteration statute. The association\'s declaration can require an application even for work inside the unit. We carry the insurance certificate and we do not open a shared stack without approval. HOA communities use ', { t: '§ 720.3035', href: S720 }, ' when exterior standards are in play. Interior hours are still enforced.'] },
                    { p: ['Filing desks match the parcel: ', { t: 'Tampa Accela', href: ACCELA }, ', ', { t: 'HillsGovHub', href: HCFL }, ', ', { t: 'Pinellas County', href: PIN }, ', ', { t: 'PascoGateway', href: PASCO }, ', ', { t: 'Manatee Building Division', href: MAN }, ', and the City of Venice portal inside that city. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' requires the recorded notice before the first inspection. The Cost vs. Value Sarasota table does not price a walk-in tub. We do not borrow the $26,113 midrange bath, which still has a standard tub, and call it this fixture.'] },
                ],
            },
            {
                h2: 'Insurance, flood, and the warranty',
                blocks: [
                    { p: ['A walk-in tub is not an opening-protection credit. Wind-mitigation forms from the ', { t: 'Florida Office of Insurance Regulation', href: FLOIR }, ' ask about the envelope, not the bathtub. ', { t: 'Citizens Property Insurance', href: CITIZENS }, ' is a residual-market insurer on this coast. We do not promise a premium change from a bathroom fixture. If the bath is part of a larger remodel in a flood zone, the substantial-improvement question is the one that matters, and ', { t: 'FEMA', href: FEMA }, ' is where that test is framed.'] },
                    { p: 'The workmanship warranty is two years under CGC1542451. The manufacturer warrants the tub. Both documents are in the closeout. Advertised tub prices are the fixture. Removal, the permit, the surround, and any drain move are in our proposal after the alcove is measured.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(FBC_CODES, 'Florida Building Commission'),
                    src(FLOIR, 'Florida Office of Insurance Regulation'),
                    src(CITIZENS, 'Citizens Property Insurance Corporation'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Does a walk-in tub lower my insurance?', a: 'No. Wind-mitigation forms ask about the building envelope. A tub is not opening protection. We do not promise a premium change.' },
            { q: 'Can the tub go in upstairs?', a: 'Only when the structure, the drain route, and any association rule allow the weight and the plumbing. Many installs are ground floor for that reason.' },
            { q: 'What happens if the alcove is too small?', a: 'We change the unit or we move a non-structural wall. A block wall moves only with an engineered lintel in the permit set.' },
            { q: 'Is a permit required in Pasco?', a: 'Yes, for the plumbing connection and for any pump or heater. Pasco applications go through PascoGateway.' },
            { q: 'Do you quote from an advertised tub price?', a: 'No. That number is the fixture. The installed scope, including the permit, is the proposal.' },
            { q: 'Who holds CGC1542451?', a: 'Licensed Florida Certified General Contractor, CGC1542451, for Republic Renovations Inc d/b/a Brothers Remodelers. Verify it at myfloridalicense.com.' },
        ],
    },
    '/services/sunrooms-lanais/': {
        sections: [
            {
                h2: 'A screen cage and a sunroom are different permits',
                blocks: [
                    { p: 'A screened lanai is posts, beams, a cover, and screen. It keeps insects out and sheds rain. It is not a room you can cool. A sunroom addition is conditioned space: foundation or slab detail, insulation, windows, and a mechanical system, tied into the house so water does not enter the wall. A porch enclosure can be either, which is why the proposal uses one name and then describes the structure. Florida owners use "Florida room" for both. The building department does not.' },
                    { p: ['Both are structures under ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. The Florida Building Code sets the wind design. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), the date recorded in the ', { t: 'Commission milestones', href: FBC_MILE }, '. Screen is not an impact-rated wall. If you later condition the space, the new glazed openings in a wind-borne debris region need impact products or approved covers, with a Florida Product Approval that meets the design pressure. The High-Velocity Hurricane Zone is Miami-Dade and Broward. These five counties are outside it.'] },
                    { p: ['Hurricane Milton in October 2024 damaged screen enclosures across Venice and Lakewood Ranch. That is already part of how we look at an existing cage: if it is racked, it is repaired or replaced before anything new hangs on it. Statewide storm context is at the ', { t: 'Florida Division of Emergency Management', href: DISASTER }, '.'] },
                ],
            },
            {
                h2: 'Heat, energy code, and the Sarasota addition figure',
                blocks: [
                    { p: 'A conditioned sunroom on this coast is a glass box in a hot, wet climate. The Florida Building Code, Energy Conservation, is what the reviewer uses for insulation and glazing performance. We do not install a wall of unmarked glass and hope it passes. The glass is specified to the code edition on the permit. Interior finishes wait until the envelope is closed and inspected.' },
                    { p: ['The 2025 Cost vs. Value Report prices a midrange primary-suite addition at $165,185 in the Sarasota market. A sunroom is not that suite. The number is useful only as proof that a real addition is a structure with a real cost, not a weekend kit. The table is here: ', { t: 'Sarasota market, Journal of Light Construction', href: CVV }, '. Your sunroom is priced from the footprint and the engineering.'] },
                ],
            },
            {
                h2: 'Setbacks, HOAs, and where the permit goes',
                blocks: [
                    { p: ['Zoning setbacks are local. A cage that fits the patio can still cross a setback if the patio already did, or if the new posts land past the allowed line. We check that before engineering. HOAs under ', { t: '§ 720.3035', href: S720 }, ' commonly review screen color, the roof line of a cover, and whether the enclosure is visible from a golf course. Lakewood Ranch, New Tampa, and many Sarasota communities are in that category. The recorded guidelines are the standard, not a neighbor\'s opinion.'] },
                    { p: ['City of Tampa additions and enclosures inside the limits use ', { t: 'Accela', href: ACCELA }, '. Unincorporated Hillsborough uses ', { t: 'HillsGovHub', href: HCFL }, '. Pinellas splits between the county and the cities, as ', { t: 'pinellas.gov lists', href: PIN }, '. Pasco is ', { t: 'PascoGateway', href: PASCO }, '. Manatee county jurisdiction is the Building Division at 9000 Town Center Parkway. Venice city limits use the city portal, and the city\'s plan-review page cites the Florida Building Code, 8th Edition (2023). Over $5,000, ', { t: '§ 713.135', href: S713 }, ' applies. Two-year workmanship warranty. CGC1542451.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(FBC_CODES, 'Florida Building Commission'),
                    src(FBC_MILE, 'Commission milestones'),
                    src(DISASTER, 'Florida Division of Emergency Management'),
                    src(CVV, '2025 Cost vs. Value, Sarasota primary-suite addition'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Can I air-condition a screen enclosure?', a: 'Not as a screen enclosure. Conditioning it makes it a sunroom addition, with insulation, rated glazing, and a different permit.' },
            { q: 'Are we in the High-Velocity Hurricane Zone?', a: 'No. That zone is Miami-Dade and Broward. Our five counties are outside it. Wind-borne debris rules can still apply to a given address.' },
            { q: 'Does the HOA replace the building permit?', a: 'No. The association reviews design. The building department reviews the structure. Both can be required. Neither cancels the other.' },
            { q: 'What is a Florida room on the permit?', a: 'Whatever the drawings show. We use the owner\'s words in conversation and the structure\'s real name in the application.' },
            { q: 'Is $165,185 a sunroom price?', a: 'No. That is the Sarasota market midrange primary-suite addition in the 2025 Cost vs. Value Report. A sunroom is priced from its own footprint.' },
            { q: 'When does the 9th Edition of the Florida Building Code start?', a: 'December 31, 2026, in the Commission\'s milestone record. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
        ],
    },
    '/services/garage-conversions/': {
        sections: [
            {
                h2: 'Living space is not automatically an ADU',
                blocks: [
                    { p: 'Florida does not give every lot a statewide right to a second dwelling. Whether a converted garage can be an accessory dwelling, with cooking and bathing and a separation from the main house, is a zoning question for the city or county that holds the parcel. A garage that becomes a bedroom opening into the existing house is living space. It is still a change of use. It is not, by itself, an apartment. We read the zoning district before we draw a kitchen.' },
                    { p: ['The 2025 Cost vs. Value Report prices its defined accessory dwelling unit at $160,428 in the Sarasota market. That project is a dwelling, not "drywall over the garage door." We cite it so the two scopes stay apart. The table is the ', { t: 'Sarasota market page', href: CVV }, '. Your conversion is priced from the slab, the walls, and whether a bath is allowed.'] },
                    { p: 'The slab was poured to park a car. It often slopes to the door. A bedroom floor cannot slope that way, and it cannot stay a vapor-open slab under carpet in this humidity. We treat the moisture and level the floor as part of the scope. Insulation goes in the walls and the ceiling because the Florida energy code applies once the space is conditioned. The old garage door is removed. It is not buried behind drywall, where it rusts and leaves a hollow wall.' },
                ],
            },
            {
                h2: 'Egress, parking, flood, and the new wall',
                blocks: [
                    { p: 'A bedroom needs an egress opening that meets the residential code: size, sill height, and a way out. Filling the vehicle opening is the usual place that window or door goes. The new wall is built to the wind design for the address. If the lot is in the wind-borne debris region, the new glazed opening is impact-rated or shuttered. The header over the old door opening was sized for a garage door. We do not assume it is the header for a bearing wall of living space without looking.' },
                    { p: ['Some zoning districts still require a covered parking space. If converting the only garage removes a required space, the conversion stops or a legal space is provided. Flood elevation matters when the garage slab is below the base flood elevation. Finishing that slab as bedrooms can be the wrong project entirely. ', { t: 'FEMA floodplain management', href: FEMA }, ' is the frame. The local floodplain office applies it. We check before drawings.'] },
                ],
            },
            {
                h2: 'Where the change-of-use permit is filed',
                blocks: [
                    { p: ['', { t: 'Fla. Stat. § 553.79', href: S553 }, ' requires the permit. Tampa city limits use ', { t: 'Accela', href: ACCELA }, '. Unincorporated Hillsborough uses ', { t: 'HillsGovHub', href: HCFL }, '. Pinellas County permits unincorporated areas and named towns from 440 Court Street in Clearwater, listed on ', { t: 'pinellas.gov', href: PIN }, '. The county\'s permit page separates express, residential, and commercial records and says most work that changes structure or systems needs a permit. Pasco is ', { t: 'PascoGateway', href: PASCO }, '. Manatee county permits go through the Building Division at 9000 Town Center Parkway. Venice and the City of Sarasota permit their own limits. Sarasota County permits the unincorporated county.'] },
                    { p: ['HOAs can prohibit the conversion even when zoning allows it. ', { t: '§ 720.3035', href: S720 }, ' is how an association applies recorded architectural standards. If the guidelines ban garage conversions, we stop. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' requires the notice of commencement. The workmanship warranty is two years. License CGC1542451, verifiable at myfloridalicense.com.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(CVV, '2025 Cost vs. Value, Sarasota ADU project'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(FBC_CODES, 'Florida Building Commission'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PINAPP, 'Pinellas County permit application page'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Does Florida law let every house add an apartment?', a: 'No. A second dwelling is a zoning decision by the city or county. We read that district before we draw a kitchen.' },
            { q: 'Is $160,428 the garage conversion price?', a: 'No. That is the Sarasota market cost of the report\'s defined accessory dwelling unit. A conversion of your garage is a different scope.' },
            { q: 'Can the garage slab stay as the bedroom floor?', a: 'Not untreated. Garage slabs often slope and pass moisture. The floor treatment is part of the scope in this climate.' },
            { q: 'What if my HOA forbids conversions?', a: 'Then we do not build it. Recorded rules control. A building permit does not override them.' },
            { q: 'Does the new window in the old door opening need impact glass?', a: 'When that wall is in the wind-borne debris region, yes, or an approved cover. The address decides.' },
            { q: 'Where do Pasco garage permits go?', a: 'Through PascoGateway, with counters in New Port Richey, Land O\' Lakes, and Dade City.' },
        ],
    },
};
