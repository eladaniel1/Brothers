const FBC_CODES = 'https://www.floridabuilding.org/c/default.aspx?menu=Building_Codes';
const FBC_MILE = 'https://www.floridabuilding.org/fbc/commission/FBC_1026/Commission/FBC-Updated-Commission-Milestones.pdf';
const S553 = 'https://www.flsenate.gov/Laws/Statutes/2025/553.79';
const S713 = 'https://www.flsenate.gov/Laws/Statutes/2025/713.135';
const S720 = 'https://www.flsenate.gov/Laws/Statutes/2025/720.3035';
const S718 = 'https://www.flsenate.gov/Laws/Statutes/2025/718.113';
const FEMA = 'https://www.fema.gov/floodplain-management';
const FLOIR = 'https://floir.com/';
const CITIZENS = 'https://www.citizensfla.com/';
const DBPR = 'https://www.myfloridalicense.com/';
const HCFL = 'https://hcfl.gov/businesses/permits-and-records/permits';
const PIN = 'https://pinellas.gov/building-departments-in-pinellas-county/';
const PINAPP = 'https://pinellas.gov/applying-for-a-building-permit/';
const PASCO = 'https://www.pascocountyfl.gov/services/building_construction/';
const MAN = 'https://www.mymanatee.org/departments/development-services-department/building-division';
const VENICE = 'https://www.venicegov.com/government/building-department/permitting';
const VENICE_CODE = 'https://www.venicegov.com/government/building-and-code/plan-review';
const ACCELA = 'https://aca-prod.accela.com/TAMPA/Default.aspx';
const SCGOV = 'https://www.scgov.net/';
const CVV = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';
const CVV_MEANING = 'https://www.jlconline.com/cost-vs-value/2025/what-the-numbers-mean/';
const DISASTER = 'https://www.floridadisaster.org/';
const src = (href, label) => ({ href, label });

export const depthD = {
    '/services/whole-home-remodeling/': {
        sections: [
            {
                h2: 'One permit set for a whole house in Florida',
                blocks: [
                    { p: ['A whole-home remodel touches structure, plumbing, electrical, and mechanical work in the same contract. ', { t: 'Fla. Stat. § 553.79', href: S553 }, ' is why that is a building permit plus the trade permits, not a handshake. Under the Florida Building Code, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), the date in the ', { t: 'Commission milestone record', href: FBC_MILE }, '. We file the edition the application date requires. We do not mix details from two editions in one set.'] },
                    { p: 'On our projects, a typical 1,800 to 3,000 square foot whole-home renovation runs 14 to 22 weeks after the permits are issued. That range is the schedule band we already use. Historic review, a floodplain elevation change, or a custom cabinet lead time moves it. The written schedule is the one you hold. Long-lead items are ordered during pre-construction so the inspection windows are not waiting on a door or a stone slab.' },
                    { p: ['Room costs inside that house are not the whole-house price. The Sarasota market minor kitchen is $28,579 and the midrange bath is $26,113 in the ', { t: '2025 Cost vs. Value Report', href: CVV }, '. Those are defined rooms. A whole house is the sum of the rooms, the openings, and the systems, in a line-item proposal. The report itself says a defined project is a weak predictor of one address.'] },
                ],
            },
            {
                h2: 'Wind, flood, and insurance on a whole-house scope',
                blocks: [
                    { p: ['New exterior windows and doors in the wind-borne debris region have to be impact-rated or covered. That region, in the Florida Building Code, includes areas at 140 mph or greater and coastal areas within a mile at 130 mph or greater. Replacing a handful of openings can be the difference between a cosmetic interior job and an envelope job. The ', { t: 'Office of Insurance Regulation', href: FLOIR }, ' wind-mitigation form asks about opening protection. ', { t: 'Citizens', href: CITIZENS }, ' is the residual market many coastal owners already know. We document what was installed. We do not promise a premium.'] },
                    { p: ['In a Special Flood Hazard Area, a whole-house scope is exactly the kind of project that can meet the substantial-improvement test. ', { t: 'FEMA floodplain management', href: FEMA }, ' describes the federal 50 percent concept. The local floodplain manager applies the rule for that community, including how market value is counted. We run it before demolition, not after the kitchen is ordered. Our FEMA guide walks through the local version of that test.'] },
                ],
            },
            {
                h2: 'Five counties, one license, different desks',
                blocks: [
                    { p: ['Tampa city limits: ', { t: 'Accela', href: ACCELA }, '. Unincorporated Hillsborough: ', { t: 'HillsGovHub', href: HCFL }, '. A Tampa mailing address is not proof of city jurisdiction. Pinellas County at 440 Court Street permits unincorporated Pinellas and the towns on ', { t: 'its department list', href: PIN }, '. St. Petersburg and Clearwater permit themselves. Pasco: ', { t: 'PascoGateway', href: PASCO }, '. Manatee: the Building Division at 9000 Town Center Parkway, ', { t: 'mymanatee.org', href: MAN }, '. Sarasota County for unincorporated lots. Venice uses eTRAKiT inside the city. The City of Sarasota permits its own limits.'] },
                    { p: ['HOA architectural review under ', { t: '§ 720.3035', href: S720 }, ' and condominium alterations under ', { t: '§ 718.113', href: S718 }, ' run beside the building permit. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' requires the notice of commencement before the first inspection. You sign. We record and file. License ', { t: 'CGC1542451', href: DBPR }, '. Two-year workmanship warranty, in the closeout with the manufacturer warranties.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(FBC_MILE, 'Florida Building Commission milestones'),
                    src(CVV, '2025 Cost vs. Value, Sarasota market'),
                    src(FLOIR, 'Florida Office of Insurance Regulation'),
                    src(CITIZENS, 'Citizens Property Insurance'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(DBPR, 'Florida DBPR'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Does a whole-home remodel always need impact windows?', a: 'Only the openings you replace, and only when that wall is in the wind-borne debris region. We confirm the address. We do not specify impact glass for a wall the code does not require it on.' },
            { q: 'Can the flood rule force more than the remodel?', a: 'Yes. If the cost of the work meets the local substantial-improvement threshold, the whole building can have to meet current flood elevation. We check first.' },
            { q: 'Why cite Sarasota prices on a Tampa whole-home page?', a: 'Because that is the Florida market the 2025 Cost vs. Value Report publishes inside our counties. They are room benchmarks, not a whole-house bid.' },
            { q: 'Who permits a house with a Tampa address in Carrollwood?', a: 'Often Hillsborough County, through HillsGovHub. The mailing city is not the test. The parcel is.' },
            { q: 'How long is the build?', a: 'For a typical 1,800 to 3,000 square foot project, 14 to 22 weeks after permits. Your written schedule is the one that governs.' },
            { q: 'What does the two-year warranty cover?', a: 'Workmanship, under CGC1542451. Manufacturer warranties cover the products. Both are in the closeout.' },
        ],
    },
    '/services/windows/impact-windows/': {
        sections: [
            {
                h2: 'What the Florida Building Code requires of an opening',
                blocks: [
                    { p: ['In the wind-borne debris region, glazed openings must be impact resistant or protected by an approved impact-resistant covering. The Florida Building Code defines that region as areas where the ultimate design wind speed is 140 mph or greater, and areas within one mile of the coastal mean high-water line where an Exposure D condition exists upwind and the speed is 130 mph or greater. Openings within 30 feet of grade are tested to the large-missile standard. Openings higher than that use the small-missile test. The ', { t: 'Florida Building Commission', href: FBC_CODES }, ' publishes the code. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).'] },
                    { p: 'The product has to have a Florida Product Approval, or another approval the code accepts, that meets the design pressure of that wall. A similar size from a different approval is not a substitution. Miami-Dade and Broward are the High-Velocity Hurricane Zone, with their own test protocols. We do not work in those counties, and a Tampa or Sarasota opening is not reviewed as if it were. Approved shutters are a legal alternate where the code allows them. We specify one path and install that path.' },
                    { p: ['The 2025 Cost vs. Value Report\'s Sarasota vinyl window replacement is $20,688, and its wood window replacement is $25,754. Neither row is an impact-window project. Citing them as an impact price would be false. The ', { t: 'Sarasota table', href: CVV }, ' is linked so you can see the rows yourself. Your impact price is the measured openings, the design pressure, and the approval, in a line-item proposal.'] },
                ],
            },
            {
                h2: 'Installation, water, and insurance forms',
                blocks: [
                    { p: 'Florida wind-driven rain finds a window that was set without a pan and a proper lap. The opening is measured. The old unit comes out. The rough opening is repaired if the wood is soft, which is common on older coastal sills. The new unit is flashed so water leaves the wall. Interior trim is last. The inspection checks the installation against the approval that was submitted, not against a catalog photo.' },
                    { p: ['Opening protection is one of the questions on the wind-mitigation form used in the Florida insurance market. The ', { t: 'Office of Insurance Regulation', href: FLOIR }, ' publishes the form and the rules around it. ', { t: 'Citizens', href: CITIZENS }, ' is a major residual-market insurer on this coast. A documented impact installation can be what an inspector needs to mark opening protection. The credit, if any, is the insurer\'s. We do not quote a percentage off your premium.'] },
                ],
            },
            {
                h2: 'Who permits window replacement in these counties',
                blocks: [
                    { p: ['', { t: 'Pinellas County', href: PINAPP }, ' lists window replacement among the jobs that generally need a permit. The same is true in the other four counties when the opening is being replaced. Tampa: ', { t: 'Accela', href: ACCELA }, '. Unincorporated Hillsborough: ', { t: 'HillsGovHub', href: HCFL }, '. Pasco: ', { t: 'PascoGateway', href: PASCO }, '. Manatee: ', { t: 'Building Division, 9000 Town Center Parkway', href: MAN }, '. Venice: the city portal, and the city cites the 8th Edition on its plan-review page. Historic districts in Tampa, including areas under the Architectural Review Commission, can require a separate approval before an exterior window change.'] },
                    { p: ['HOAs can regulate exterior color and grid patterns under ', { t: '§ 720.3035', href: S720 }, '. They cannot repeal the wind-borne debris requirement. Condos follow ', { t: '§ 718.113', href: S718 }, ' when the opening is a material alteration of the common element. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' applies. Two-year workmanship warranty. ', { t: 'CGC1542451', href: DBPR }, '.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(FBC_CODES, 'Florida Building Commission, code editions'),
                    src(FBC_MILE, 'Commission milestones'),
                    src(CVV, '2025 Cost vs. Value, Sarasota window rows'),
                    src(FLOIR, 'Florida Office of Insurance Regulation'),
                    src(CITIZENS, 'Citizens Property Insurance'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(PINAPP, 'Pinellas County permit guidance'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                    src(DBPR, 'Florida DBPR'),
                ] }],
            },
        ],
        faqs: [
            { q: 'What is the large-missile test?', a: 'For openings within 30 feet of grade in the wind-borne debris region, the Florida Building Code uses the large-missile impact test. Above that height, the small-missile test applies.' },
            { q: 'Can plywood shutters satisfy the code?', a: 'Outside the High-Velocity Hurricane Zone, the code allows specific temporary wood panels with limits on thickness, span, and height. We specify them only when they actually meet those limits. Impact windows are the permanent alternate.' },
            { q: 'Will impact windows cut my Citizens premium by a set percent?', a: 'We do not state a percent. The insurer applies its own credit after a wind-mitigation inspection. We install to the approval and give you the paperwork.' },
            { q: 'Which code edition do Venice windows use?', a: 'The filing date decides. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). The city\'s plan-review page still cited the 8th Edition when we checked it.' },
            { q: 'Are the $20,688 Sarasota windows impact windows?', a: 'No. That figure is the report\'s vinyl window replacement in the Sarasota market. Impact glass is a different product and a different price.' },
            { q: 'Can an HOA force a non-impact window in a debris region?', a: 'The building code still governs the opening. The association can set color and grids under its recorded standards. It does not repeal the wind-borne debris rule.' },
        ],
    },
    '/services/home-additions/tampa/': {
        sections: [
            {
                h2: 'City of Tampa versus Hillsborough County',
                blocks: [
                    { p: ['An addition is new structure, so it is a building permit under ', { t: 'Fla. Stat. § 553.79', href: S553 }, ', plus trade permits for the mechanical, electrical, and plumbing the room adds. Inside the City of Tampa the submittal is ', { t: 'Accela Citizen Access', href: ACCELA }, '. A Tampa ZIP code in Carrollwood, Town \'n\' Country, Westchase, or Lake Magdalene is often unincorporated Hillsborough County. Those plans go to ', { t: 'HillsGovHub', href: HCFL }, '. We pull the parcel before the engineer draws the foundation. Drawing the wrong jurisdiction is how a review clock starts over.'] },
                    { p: ['The code is the Florida Building Code. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). Wind design comes from the code wind map for the address. For Tampa addresses our site already plans Risk Category II speeds in the 140 to 145 mph band, and the permit set uses the speed that applies to the lot. New glass in the wind-borne debris region is impact-rated or shuttered. The ', { t: 'Commission', href: FBC_CODES }, ' is the code authority.'] },
                    { p: ['The Sarasota market midrange primary-suite addition in the 2025 report is $165,185, and the midrange bathroom addition is $59,424. See the ', { t: 'Sarasota table', href: CVV }, '. A Tampa addition is not either of those drawings. It is your footprint, your tie-in, and your finishes, in a line-item proposal. The report warns that defined projects do not predict one address.'] },
                ],
            },
            {
                h2: 'Historic districts, flood zones, and HOAs',
                blocks: [
                    { p: 'Seminole Heights, Hyde Park, Tampa Heights, and Hampton Terrace sit in historic overlays. An addition that changes a street elevation can need an Architectural Review Commission certificate before the building permit treats the exterior as a simple swap. Interior structure still needs engineering. Ybor and parts of West Tampa have the Barrio Latino Commission for exterior work. We do not discover that board after the trusses are ordered.' },
                    { p: ['Davis Islands, Beach Park, and the Bayshore edge include Special Flood Hazard Areas. A large addition can meet the substantial-improvement test and force work beyond the new room. ', { t: 'FEMA', href: FEMA }, ' frames the federal test. The City of Tampa floodplain office applies it inside the city. We run the worksheet first. New Tampa communities such as Tampa Palms and Hunter\'s Green add an HOA review under ', { t: '§ 720.3035', href: S720 }, '. The recorded guidelines set materials and colors. Work hours on those streets are part of the schedule.'] },
                    { p: ['Over $5,000, ', { t: '§ 713.135', href: S713 }, ' requires the notice of commencement before the first inspection. The tie-in of the new slab to the old slab, and of the new cover to the existing wall, is detailed so water has a path out. Two-year workmanship warranty. ', { t: 'CGC1542451', href: DBPR }, '.'] },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County HillsGovHub'),
                    src(FBC_CODES, 'Florida Building Commission'),
                    src(FBC_MILE, 'Commission milestones'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(CVV, '2025 Cost vs. Value, Sarasota addition rows'),
                    src(DBPR, 'Florida DBPR'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Is a Tampa ZIP code a City of Tampa permit?', a: 'Not always. Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene are often Hillsborough County. The parcel decides.' },
            { q: 'Do Hyde Park additions need a second approval?', a: 'Exterior changes in the historic overlay can need an Architectural Review Commission certificate in addition to the building permit.' },
            { q: 'Is $165,185 a Tampa addition price?', a: 'No. That is the Sarasota market midrange primary-suite addition in the 2025 Cost vs. Value Report. Your addition is priced from the lot.' },
            { q: 'What wind speed do you design to?', a: 'The speed the Florida Building Code assigns to that address. For Tampa we plan in the 140 to 145 mph Risk Category II band and confirm the lot.' },
            { q: 'Can we live in the house?', a: 'Often, for a rear addition, once the work area is separated. The connection into the existing rooms is opened when the new space is ready.' },
            { q: 'When is the notice of commencement due?', a: 'Before the first inspection, when the direct contract is over $5,000. You sign it. We record it.' },
        ],
    },
    '/services/kitchen-remodeling/venice/': {
        sections: [
            {
                h2: 'City of Venice or Sarasota County',
                blocks: [
                    { p: ['Venice Island kitchens that change plumbing or electrical are city permits. The Building Department is at City Hall, 401 West Venice Avenue. Applications are electronic. The city stopped taking paper on October 1, 2021. The portal is eTRAKiT, and the permitting rules are on the ', { t: 'city\'s permitting page', href: VENICE }, '. Plan review cites the Florida Building Code, 8th Edition (2023), on the ', { t: 'plan-review page', href: VENICE_CODE }, '. The 9th Edition effective date is December 31, 2026.'] },
                    { p: ['An address with a Venice mailing that sits outside the city limits is Sarasota County\'s permit, filed with the county, not on the city portal. ', { t: 'Sarasota County', href: SCGOV }, ' is the government. Mixing the two desks is a common reason a kitchen review stalls. We look up the parcel first. ', { t: '§ 553.79', href: S553 }, ' is the permit statute. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' requires the notice of commencement before the first inspection.'] },
                ],
            },
            {
                h2: 'The Sarasota market numbers, applied to a Venice kitchen',
                blocks: [
                    { p: ['Venice is in Sarasota County, and Sarasota is the Gulf Coast market in the 2025 Cost vs. Value Report. A minor kitchen there is $28,579. A midrange major kitchen is $81,115. An upscale major kitchen is $161,192. Those are defined 200-square-foot projects, explained on the ', { t: 'Sarasota table', href: CVV }, ' and in ', { t: 'what the numbers mean', href: CVV_MEANING }, '. A Venice Island ranch with a single working wall is often closer to the minor project if the sink stays. An island sink is new plumbing in the slab and leaves that specification.'] },
                    { p: 'Salt air on the island side corrodes cheap hinges and faucets. Inland gated communities care more about work hours and dumpsters than about salt. Both are real. We specify hardware for the lot you have. Cabinet boxes that have swollen under a sink are replaced, not refaced. The energy code still applies if the kitchen includes new glazed openings. Impact products are used when the wind-borne debris region requires them.' },
                ],
            },
            {
                h2: 'Associations and the island houses',
                blocks: [
                    { p: ['Inland communities around Venice often have architectural committees. ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' limits them to the recorded standards. Interior cabinet work is usually a scheduling rule, not a design denial. An exterior opening is a design review. Condominiums on the island follow ', { t: '§ 718.113', href: S718 }, ' if the work touches common elements. We do not core a post-tensioned slab for an island sink.'] },
                    { p: 'The workmanship warranty is two years under CGC1542451. Manufacturer warranties on cabinets and counters are in the closeout. Financing through Service Finance, Ygrene, Renew Financial, and GreenSky is available, subject to credit approval. The proposal is a line-item written proposal.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(VENICE, 'City of Venice permitting'),
                    src(VENICE_CODE, 'City of Venice plan review, 8th Edition'),
                    src(SCGOV, 'Sarasota County'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(CVV, '2025 Cost vs. Value, Sarasota market'),
                    src(CVV_MEANING, 'What the Cost vs. Value numbers mean'),
                    src(FBC_MILE, 'Florida Building Commission milestones'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Is every Venice address a city permit?', a: 'No. Inside the city limits, the City of Venice. Outside them, Sarasota County. The mailing city is not the test.' },
            { q: 'Does an island sink in a Venice ranch stay a minor kitchen?', a: 'No. The report\'s $28,579 minor kitchen keeps the sink where it is. An island sink is new slab plumbing and a larger scope.' },
            { q: 'Which kitchen number applies in Venice?', a: 'The report\'s Sarasota market: $28,579 minor, $81,115 midrange major, $161,192 upscale major. Your layout is then priced on its own.' },
            { q: 'Do inland HOAs pick the cabinet color?', a: 'Only if the recorded standards say so. Interior work is more often a work-hour rule. Exterior changes are the design review.' },
            { q: 'Can you reface instead of replace?', a: 'Yes, when the boxes are sound and the sink stays. A soft sink base is replaced.' },
            { q: 'What warranty is on the Venice kitchen?', a: 'Two years of workmanship under CGC1542451, plus the product warranties, in the closeout.' },
        ],
    },
    '/services/bathroom-remodeling/venice/': {
        sections: [
            {
                h2: 'Venice permits for a wet room',
                blocks: [
                    { p: ['A bathroom that changes the valve, the pan, or the circuits is a permit under ', { t: '§ 553.79', href: S553 }, '. Inside the city, file with the Building Department at 401 West Venice Avenue through eTRAKiT. The ', { t: 'permitting page', href: VENICE }, ' states the electronic rule. The ', { t: 'plan-review page', href: VENICE_CODE }, ' cites the Florida Building Code, 8th Edition (2023). Outside the city limits the same "Venice" address is Sarasota County. We do not put a county job on the city portal.'] },
                    { p: ['The membrane is inspected before tile. The fan ducts outdoors. Coastal fixtures on the island are corrosion-resistant. Inland active-adult baths are about entry height and work hours, not salt. Over $5,000, ', { t: '§ 713.135', href: S713 }, ' requires the notice of commencement before the first inspection.'] },
                ],
            },
            {
                h2: 'Sarasota market bath figures, and what they leave out',
                blocks: [
                    { p: ['The 2025 report\'s Sarasota midrange bath is $26,113 and still has a tub. The universal-design bath is $41,630 and includes a zero-threshold shower in a 5-by-7 room. The upscale bath is $80,449 and expands the room. All three are on the ', { t: 'Sarasota table', href: CVV }, '. A Venice tub-to-shower conversion is not the midrange row. A curbless primary is not the 5-by-7 universal row unless the room actually matches that specification. ', { t: 'The report\'s own explanation', href: CVV_MEANING }, ' says small scope differences change the price.'] },
                    { p: ['Slab houses on Venice Island keep costs down when the drain stays and costs rise when it moves. Zero-entry needs a floor that can be lowered. If it cannot, we price a low curb. Flood zones on the island are checked before a large bath is bundled with other work, using the substantial-improvement idea ', { t: 'FEMA describes', href: FEMA }, '. The local floodplain office applies the percentage.'] },
                ],
            },
            {
                h2: 'Associations, condos, and the warranty',
                blocks: [
                    { p: ['Inland communities enforce work hours and parking. ', { t: '§ 720.3035', href: S720 }, ' is the HOA architectural statute when a design standard is involved. Island condos follow ', { t: '§ 718.113', href: S718 }, ' for common-element alterations. We do not drill a post-tensioned slab. Grab-bar blocking goes in while the wall is open, which is the aging-in-place detail owners in those communities ask for most often.'] },
                    { p: 'Two-year workmanship warranty under CGC1542451. The valve, membrane, and glass carry manufacturer warranties. Both sets of papers are handed over at the walkthrough. The proposal is line-item after we see the drains.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(VENICE, 'City of Venice permitting'),
                    src(VENICE_CODE, 'City of Venice plan review'),
                    src(SCGOV, 'Sarasota County'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(S720, 'Fla. Stat. § 720.3035'),
                    src(S718, 'Fla. Stat. § 718.113'),
                    src(CVV, '2025 Cost vs. Value, Sarasota bath rows'),
                    src(CVV_MEANING, 'What the numbers mean, Journal of Light Construction'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(FBC_MILE, 'Florida Building Commission milestones'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Who permits a bathroom just outside the Venice city limits?', a: 'Sarasota County. The city portal is only for lots inside the limits.' },
            { q: 'Which code does Venice cite?', a: 'The Florida Building Code. The city\'s plan-review page cites the 8th Edition (2023). Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).' },
            { q: 'Is $26,113 a Venice shower price?', a: 'No. That Sarasota market project still includes a tub. A shower conversion is priced from the alcove.' },
            { q: 'Do active-adult communities require grab bars?', a: 'The association may not. We still block the walls while they are open so bars can be added without breaking tile.' },
            { q: 'Can a condo bath move the shower?', a: 'Only if the slab and the association allow it. Post-tensioned slabs are not cored on a guess.' },
            { q: 'Where is the Venice Building Department?', a: 'City Hall, 401 West Venice Avenue. Permit technicians are there on weekdays. Applications themselves are filed in eTRAKiT.' },
        ],
    },
    '/guides/kitchen-remodel-cost/': {
        sections: [
            {
                h2: 'Why these figures are Sarasota, not a national average',
                blocks: [
                    { p: ['The 2025 Cost vs. Value Report, on the Journal of Light Construction site, prices markets separately. Its Sarasota, Florida page lists the city, then the South Atlantic region, then the national column. We use the Sarasota column only. A minor kitchen there is $28,579 and recoups 104.4 percent. A midrange major kitchen is $81,115 and recoups 49.7 percent. An upscale major kitchen is $161,192 and recoups 35.6 percent. The page is ', { t: 'jlconline.com\'s Sarasota market', href: CVV }, '. ', { t: 'The methodology', href: 'https://www.jlconline.com/cost-vs-value/2025/methodology/' }, ' says costs come from Verisk\'s XactRemodel data and resale opinions come from a Zonda survey of real estate professionals. ', { t: 'What the numbers mean', href: CVV_MEANING }, ' says a defined project is not a prediction for one address.'] },
                    { p: 'The report also prices a basement remodel. A basement is not the floor under a typical house in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota. Those houses are slab-on-grade, sometimes pier-and-beam in the oldest neighborhoods. We do not use a basement row to talk about a Gulf Coast kitchen. This page stays on kitchens.' },
                ],
            },
            {
                h2: 'What Florida adds to the report\'s kitchen specification',
                blocks: [
                    { p: ['The minor specification keeps the sink. On a slab, moving it means a cut, a new drain, and a patch. That is the largest quiet cost in Tampa, St. Petersburg, and Bradenton ranches. Opening a concrete-block wall for a wider kitchen needs an engineered lintel. New exterior openings in the wind-borne debris region need impact products or approved covers under the Florida Building Code. ', { t: '§ 553.79', href: S553 }, ' is the permit. ', { t: '§ 713.135', href: S713 }, ' is the notice of commencement over $5,000.'] },
                    { p: ['The permit desk is the parcel\'s. ', { t: 'Tampa Accela', href: ACCELA }, ' versus ', { t: 'HillsGovHub', href: HCFL }, '. ', { t: 'Pinellas County\'s list', href: PIN }, ' versus the cities. ', { t: 'PascoGateway', href: PASCO }, '. ', { t: 'Manatee\'s Building Division', href: MAN }, '. Venice eTRAKiT inside the city, ', { t: 'Sarasota County', href: SCGOV }, ' outside it. Flood zones can pull a large kitchen, bundled with other rooms, into the substantial-improvement test ', { t: 'FEMA describes', href: FEMA }, '. Humidity swells unprotected cabinet boxes. Salt air on the barrier islands eats cheap hinges. None of that is inside the report\'s 200-square-foot specification, which is why the proposal exists.'] },
                ],
            },
            {
                h2: 'Sources for the Florida cost detail',
                blocks: [{ sources: [
                    src(CVV, '2025 Cost vs. Value, Sarasota, Florida'),
                    src('https://www.jlconline.com/cost-vs-value/2025/methodology/', 'Cost vs. Value methodology'),
                    src(CVV_MEANING, 'What the numbers mean'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(FBC_CODES, 'Florida Building Commission'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                    src(SCGOV, 'Sarasota County'),
                    src(VENICE, 'City of Venice permitting'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Are these prices for Tampa?', a: 'They are the report\'s Sarasota, Florida market, the Gulf Coast market it publishes inside our counties. Tampa is priced from the house after a visit.' },
            { q: 'Why not use the national column?', a: 'This site uses Florida-specific figures. The Sarasota column is the Florida figure. The national column is not used.' },
            { q: 'Does the report include a basement kitchen?', a: 'It prices a basement remodel. That row does not describe slab houses in these five counties, so we do not use it as a kitchen guide.' },
            { q: 'What recouped percent is the Sarasota minor kitchen?', a: '104.4 percent in the 2025 report. That is resale value divided by the report\'s job cost, not a promise about your sale.' },
            { q: 'Who publishes the Sarasota numbers?', a: 'The Journal of Light Construction, in the 2025 Cost vs. Value Report. Verisk supplied cost data. Resale opinions came from a survey of real estate professionals.' },
            { q: 'Does moving the sink stay inside the $28,579 project?', a: 'No. That minor project keeps the sink. A moved sink on a slab is additional plumbing and is priced as such.' },
        ],
    },
    '/guides/bathroom-remodel-cost/': {
        sections: [
            {
                h2: 'Sarasota market bath figures, stated plainly',
                blocks: [
                    { p: ['The Journal of Light Construction\'s 2025 Cost vs. Value page for Sarasota lists three numbers in each cell: Sarasota, the South Atlantic region, and the national average. This page uses Sarasota. A midrange bath is $26,113 and recoups 73.8 percent. A universal-design bath is $41,630 and recoups 56.2 percent. An upscale bath is $80,449 and recoups 38.2 percent. Resale values on those rows are $19,282, $23,387, and $30,706. The source page is the ', { t: 'Sarasota market table', href: CVV }, '. ', { t: 'Methodology', href: 'https://www.jlconline.com/cost-vs-value/2025/methodology/' }, ' and ', { t: 'what the numbers mean', href: CVV_MEANING }, ' explain that these are defined projects.'] },
                    { p: 'The midrange project is a 5-by-7-foot room that still gets a tub. The universal-design project updates that same small room to be wheelchair accessible, including a zero-threshold shower. The upscale project expands a 35-square-foot bath to about 100 square feet with a neo-angle shower, a freestanding tub, and a double vanity. If your room is none of those, the number is a benchmark, not a bid.' },
                ],
            },
            {
                h2: 'Florida conditions the report\'s bath does not include',
                blocks: [
                    { p: ['Slab plumbing, a waterproofed pan instead of a tub, a fan ducted outdoors, impact glass if a window is replaced in the wind-borne debris region, and a floodplain test if the bath is part of a larger job. ', { t: 'FEMA', href: FEMA }, ' frames substantial improvement. ', { t: '§ 553.79', href: S553 }, ' is the permit. ', { t: '§ 713.135', href: S713 }, ' is the notice over $5,000. Applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026).'] },
                    { p: ['Desks: ', { t: 'Tampa Accela', href: ACCELA }, ', ', { t: 'Hillsborough County', href: HCFL }, ', ', { t: 'Pinellas County', href: PIN }, ', ', { t: 'Pasco', href: PASCO }, ', ', { t: 'Manatee', href: MAN }, ', ', { t: 'Venice', href: VENICE }, ' inside the city and ', { t: 'Sarasota County', href: SCGOV }, ' outside it. Insurance wind-mitigation forms from the ', { t: 'Office of Insurance Regulation', href: FLOIR }, ' do not price a bathroom. They ask about the envelope. A bath does not create an opening-protection credit.'] },
                ],
            },
            {
                h2: 'Sources for the Florida bath figures',
                blocks: [{ sources: [
                    src(CVV, '2025 Cost vs. Value, Sarasota, Florida'),
                    src('https://www.jlconline.com/cost-vs-value/2025/methodology/', 'Cost vs. Value methodology'),
                    src(CVV_MEANING, 'What the numbers mean'),
                    src(S553, 'Fla. Stat. § 553.79'),
                    src(S713, 'Fla. Stat. § 713.135'),
                    src(FBC_MILE, 'Florida Building Commission milestones'),
                    src(FEMA, 'FEMA floodplain management'),
                    src(FLOIR, 'Florida Office of Insurance Regulation'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County building construction'),
                    src(MAN, 'Manatee County Building Division'),
                    src(VENICE, 'City of Venice permitting'),
                    src(SCGOV, 'Sarasota County'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Which column did you use?', a: 'The Sarasota, Florida column on the Journal of Light Construction\'s 2025 page. The regional and national columns are on that page and are not repeated here.' },
            { q: 'What is the Sarasota universal-design bath?', a: '$41,630. It is a 5-by-7 accessible update with a zero-threshold shower, not every curbless primary bath.' },
            { q: 'What is the Sarasota upscale bath?', a: '$80,449. It expands a small bath to about 100 square feet with a neo-angle shower and a freestanding tub.' },
            { q: 'Does a bathroom remodel change wind-mitigation credits?', a: 'Not by itself. The Office of Insurance Regulation form asks about opening protection, not tile. A new window in the bath can, if it is impact-rated and documented.' },
            { q: 'Why mention FEMA on a bath cost page?', a: 'Because a bath bundled into a larger remodel in a flood zone can meet the substantial-improvement test. The bath alone usually does not.' },
            { q: 'Is there a Tampa-only row in the report?', a: 'The Florida market we are using is Sarasota, which the report publishes as its own city. Your Tampa bath is the proposal after we see the drains.' },
        ],
    },
};
