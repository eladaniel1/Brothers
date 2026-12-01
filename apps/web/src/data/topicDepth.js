const FBC = 'https://www.floridabuilding.org/';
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
const ACCELA = 'https://aca-prod.accela.com/Tampa/Default.aspx';
const SCGOV = 'https://www.scgov.net/';
const CVV = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';
const DISASTER = 'https://www.floridadisaster.org/';
const CVV_MEANING = 'https://www.jlconline.com/cost-vs-value/2025/what-the-numbers-mean/';

const src = (href, label) => ({ href, label });

export const depthByPath = {
    '/services/cabinet-refacing/': {
        sections: [
            {
                h2: 'How Florida humidity treats cabinet boxes',
                blocks: [
                    { p: 'A reface only works when the box behind the new door is still a box. In Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, the failure we open up is almost always moisture, not style. A sink base that has held a slow leak through a Florida summer swells at the bottom rail. The shelf pin holes oval out. The face frame twists. Paint or a new door on that box telegraphs the twist. We probe the sink base, the dishwasher end, and any cabinet on an exterior wall before we order doors.' },
                    { p: 'Particleboard and unprotected MDF drink Gulf humidity. Plywood boxes with a sealed edge hold up better, which is why a 1990s Tampa ranch and a 2010 Wesley Chapel house can need opposite advice even when the doors look equally dated. Thermofoil doors that face a west window often peel at the edge from heat, not from age. Refinishing those doors means stripping a film that has already failed. Refacing replaces the door. If the box is sound, that is the whole job. If the box is soft, that run is replaced and the proposal says so before the order.' },
                    { p: 'Coastal hardware is a separate line. Houses on the Pinellas beaches, Anna Maria, Longboat, Siesta, and the Venice island side see salt on hinges and pulls even when the kitchen is indoors, because the house is opened to the breeze. We specify corrosion-resistant hinges there. An inland Lutz or Parrish kitchen does not get that spec added to sound thorough. The address decides.' },
                ],
            },
            {
                h2: 'When a reface becomes a permitted kitchen',
                blocks: [
                    { p: ['Florida law requires a permit to construct, enlarge, alter, repair, or change a building, and to install or alter electrical, gas, mechanical, or plumbing systems. That is ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. A door-and-drawer reface that leaves the pipes, the circuits, and the walls alone usually stays on the cosmetic side of that line. The moment the sink moves, a dishwasher is added, a disposal needs a new circuit, or a hood is ducted, the job is a permitted remodel. We name which version the bid is, in the same document.'] },
                    { p: ['The desk depends on the parcel. Inside Tampa, plans that need review go through ', { t: 'City of Tampa Accela', href: ACCELA }, '. Unincorporated Hillsborough, including many Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene addresses that still say Tampa on the mail, uses ', { t: 'HillsGovHub', href: HCFL }, '. Unincorporated Pinellas, and the towns Pinellas County permits for, go through the county portal described on ', { t: 'pinellas.gov', href: PIN }, '. St. Petersburg, Clearwater, Largo, and Dunedin have their own departments. Pasco applications go through ', { t: 'PascoGateway', href: PASCO }, '. Manatee uses the Accela portal at Development Services, now at 9000 Town Center Parkway in Lakewood Ranch, per ', { t: 'mymanatee.org', href: MAN }, '. Sarasota County reviews unincorporated addresses. Venice city limits use ', { t: 'eTRAKiT', href: 'https://trakit.venicegov.com/etrakit/default.aspx' }, '.'] },
                    { p: ['If the direct contract is greater than $5,000 and a permit is required, a notice of commencement is recorded and a copy is filed before the first inspection (', { t: 'Fla. Stat. § 713.135', href: S713 }, '). A pure reface often never reaches that inspection. A reface that grew a plumbing change does. You sign the notice. We record it and file the copy.'] },
                ],
            },
            {
                h2: 'HOAs, condos, and what the association can actually require',
                blocks: [
                    { p: ['Interior cabinet faces rarely need an architectural letter. Exterior paint, a new kitchen window, or a vent hood that punches the wall does. ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' is the HOA statute on architectural control: the association applies the recorded standards, and it has to have those standards if it is going to deny an application. We ask for the recorded guidelines before we promise a color on an exterior elevation.'] },
                    { p: ['In a condominium, ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' is the section on material alterations and substantial additions to the common elements. A kitchen that stays inside the unit and does not touch the stack, the slab tendons, or the exterior is usually a unit alteration under the declaration, not a common-element change. We still get the association\'s alteration form, because the declaration can require it even when the city does not. Work hours, elevator pads, and dumpster bans are contract terms. They go on the schedule.'] },
                    { p: 'Active-adult communities in Pasco, Manatee, and south Sarasota County often limit the hours a saw can run and where a contractor can park. That does not change the cabinet specification. It changes the day the doors are installed. We write those hours into the proposal so the install day is not a surprise to the board.' },
                ],
            },
            {
                h2: 'What the Sarasota market figure is, and what it is not',
                blocks: [
                    { p: ['The Journal of Light Construction\'s 2025 Cost vs. Value Report prices a minor kitchen remodel at $28,579 in the Sarasota market. That project keeps 30 linear feet of boxes, replaces the fronts, and also replaces the range, the refrigerator, the sink, the laminate counters, the paint, and the resilient floor. It is a package. Door-only refacing is a smaller scope and is priced from the openings we count. The report explains that a defined project is not a prediction for one address. Read the ', { t: 'Sarasota market table', href: CVV }, ' and ', { t: 'what the numbers mean', href: CVV_MEANING }, '.'] },
                    { p: 'We do not add a Florida markup on top of that figure and call it your price. Slab plumbing, a block-wall opening, impact glass if a window is in the scope, and the permit fee are either in the proposal as their own lines or they are excluded in writing. License CGC1542451. The workmanship warranty is two years, plus the door manufacturer\'s warranty, both in the closeout.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79, building permits'),
                    src(S713, 'Fla. Stat. § 713.135, notice of commencement'),
                    src(S720, 'Fla. Stat. § 720.3035, HOA architectural control'),
                    src(S718, 'Fla. Stat. § 718.113, condominium alterations'),
                    src(FBC_CODES, 'Florida Building Commission, code editions'),
                    src(HCFL, 'Hillsborough County permits, HillsGovHub'),
                    src(PIN, 'Pinellas County building departments'),
                    src(PASCO, 'Pasco County Building Construction Services'),
                    src(MAN, 'Manatee County Building Division'),
                    src(VENICE, 'City of Venice permitting'),
                    src(CVV, '2025 Cost vs. Value, Sarasota market, Journal of Light Construction'),
                    src(DBPR, 'Florida DBPR license search'),
                ] }],
            },
        ],
        faqs: [
            { q: 'Will new doors fix a swollen sink base?', a: 'No. If the box is soft or out of square, that run is replaced. A new door on a twisted frame will not close.' },
            { q: 'Do coastal kitchens need different hinges?', a: 'On salt-air lots, yes. We specify corrosion-resistant hinges. An inland house does not get that hardware added without a reason.' },
            { q: 'Does an HOA have to approve cabinet colors inside the house?', a: 'Usually no. If the work changes the exterior, Fla. Stat. § 720.3035 is the architectural-control statute, and we follow the recorded standards.' },
            { q: 'Who checks the license?', a: 'You can. CGC1542451 is on the Florida DBPR license search at myfloridalicense.com. The qualifier is Daniel Alejandro Cardenas Romero.' },
            { q: 'Can a reface include a new counter without a permit?', a: 'Often yes, when the sink stays on its drain and no new circuit is added. The proposal says whether this one needs a permit.' },
            { q: 'What if the association limits work hours?', a: 'Those hours go on the schedule. They do not change the door specification. They change when the install happens.' },
        ],
    },
};
