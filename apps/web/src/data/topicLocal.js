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

const noc = ['When the direct contract is greater than $5,000, Florida requires a recorded notice of commencement, and a copy filed with the building department before the first inspection (', { t: 'Fla. Stat. § 713.135', href: S713 }, '). You sign it. We record it and file the copy.'];

const tampaArea = { '@type': 'City', name: 'Tampa', containedInPlace: { '@type': 'AdministrativeArea', name: 'Hillsborough County, Florida' } };
const stPeteArea = { '@type': 'City', name: 'St. Petersburg', containedInPlace: { '@type': 'AdministrativeArea', name: 'Pinellas County, Florida' } };
const sarasotaArea = { '@type': 'City', name: 'Sarasota', containedInPlace: { '@type': 'AdministrativeArea', name: 'Sarasota County, Florida' } };
const palmArea = { '@type': 'City', name: 'Palm Harbor', containedInPlace: { '@type': 'AdministrativeArea', name: 'Pinellas County, Florida' } };

const tampaDesk = ['Inside the city limits, plan review goes through the City of Tampa on ', { t: 'Accela', href: ACCELA }, '. A Tampa mailing address is not the same fact. Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene are often unincorporated Hillsborough County, and those permits go through ', { t: 'HillsGovHub', href: HCFL }, '. We look up the parcel before we name the desk.'];

export const localPages = [
    {
        path: '/services/cabinet-refacing/tampa/',
        kind: 'city',
        date: DATE,
        h1: 'Cabinet Refacing in Tampa, FL',
        metaTitle: 'Cabinet Refacing in Tampa, FL | Brothers Remodelers',
        metaDescription: 'Cabinet refacing in Tampa, FL, for city and unincorporated county houses. Sound boxes get new doors. Swollen boxes are replaced. License CGC1542451.',
        serviceType: 'Cabinet refacing',
        serviceName: 'Cabinet refacing',
        defaultCity: 'Hillsborough County',
        areaServed: tampaArea,
        image: '/images/kitchen.webp',
        imageAlt: 'Kitchen with painted cabinet doors and a light counter',
        crumbs: [
            { label: 'Services', to: '/services' },
            { label: 'Cabinet refacing', to: '/services/cabinet-refacing' },
            { label: 'Tampa' },
        ],
        hero: 'New doors and drawer fronts on Tampa cabinet boxes that are still square, with the city or the county named before anything is ordered.',
        byline,
        answerHeading: 'Who refaces cabinets in Tampa?',
        answer: 'Brothers Remodelers refaces cabinets on Tampa addresses under Florida license CGC1542451. Refacing replaces the doors, the drawer fronts, and usually the hinges. The boxes stay. Refinishing paints the doors you already have. Replacing the boxes is a kitchen remodel. Which one you need is decided at the house, after the boxes are checked for swell and square.',
        sections: [
            {
                h2: 'Which desk reviews a Tampa kitchen?',
                blocks: [
                    { p: tampaDesk },
                    { p: ['Florida law requires a permit to construct, enlarge, alter, or repair a building, and to change electrical, gas, mechanical, or plumbing systems. That is ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. A door-and-drawer reface that leaves the pipes, the circuits, and the walls alone usually stays on the cosmetic side of that line. Moving the sink, adding a dishwasher, or ducting a hood makes it a permitted kitchen. The proposal says which one the job is.'] },
                ],
            },
            {
                h2: 'What Tampa houses do to cabinet boxes',
                blocks: [
                    { p: 'Seminole Heights and Hyde Park still have early bungalows and later block houses whose kitchens were one working wall. South Tampa ranches from the 1950s through the 1970s often have the same plan: a sink under a window, a refrigerator that barely clears the door, and boxes that have taken decades of dishwasher steam. Newer infill in those neighborhoods is a different kitchen, and it is priced as the house that is standing, not as the neighborhood average.' },
                    { p: 'Humidity is the failure mode. A sink base that has swollen, a face frame that is out of square, or a hinge that no longer closes is not a candidate for new doors. Paint will not pull a warped stile back to square. We say so at the measure, and that run is replaced. Coastal South Tampa and Davis Islands also punish cheap hinges. Inland Carrollwood is less about salt and more about the same steam and the same slab.' },
                ],
            },
            {
                h2: 'Associations, condos, and the order',
                blocks: [
                    { p: ['Many Tampa addresses are single houses with no architectural board. Where there is a homeowners association, ', { t: 'Fla. Stat. § 720.3035', href: S720 }, ' limits the board to the recorded standards. Interior doors are often a work-hours rule, not a design denial. An exterior opening, if the reface is paired with a new window, is a different review.'] },
                    { p: ['Condominium kitchens follow ', { t: 'Fla. Stat. § 718.113', href: S718 }, ' when the work touches a common element. A stacked condo plumbing wall is not a place to move a sink on a guess. We do not core a post-tensioned slab. The association may also limit the hours a saw can run and how debris leaves the building. Those hours go in the proposal.'] },
                    { p: noc },
                ],
            },
            {
                h2: 'What the Sarasota market figure is not',
                blocks: [
                    { p: ['The 2025 Cost vs. Value Report prices a minor kitchen remodel at $28,579 in the Sarasota, Florida market. That defined project keeps 30 linear feet of boxes and also replaces the range, the refrigerator, the sink, the laminate, the paint, and the resilient floor. It is not a price for doors alone. The table is the ', { t: 'Sarasota market report', href: CVV }, ', and the report\'s own warning is in ', { t: 'what the numbers mean', href: CVV_MEAN }, '. A Tampa reface is the count of openings on the boxes we measure.'] },
                    { p: 'The workmanship warranty is two years under CGC1542451. The door manufacturer\'s warranty is separate and is in the closeout. Financing through Service Finance, Ygrene, Renew Financial, and GreenSky is available, subject to credit approval. The wider kitchen scope, when the boxes have to go, is on the kitchen remodeling page.' },
                ],
            },
            {
                h2: 'Sources for this page',
                blocks: [{ sources: [
                    src(S553, 'Fla. Stat. § 553.79, building permits'),
                    src(S713, 'Fla. Stat. § 713.135, notice of commencement'),
                    src(S720, 'Fla. Stat. § 720.3035, HOA architectural control'),
                    src(S718, 'Fla. Stat. § 718.113, condominium alterations'),
                    src(FBC, 'Florida Building Commission, code editions'),
                    src(ACCELA, 'City of Tampa Accela'),
                    src(HCFL, 'Hillsborough County permits'),
                    src(CVV, '2025 Cost vs. Value, Sarasota market'),
                ] }],
            },
        ],
        quoteHeading: 'Get a Tampa refacing price from the boxes you have',
        quoteText: 'We measure every box, check them for swell and square, and tell you whether a reface, a refinish, or new cabinets is the honest scope. The proposal is line-item, with a two-year workmanship warranty.',
        cta: 'Request a cabinet estimate',
        faqs: [
            { q: 'What is cabinet refacing in Tampa?', a: 'New doors, drawer fronts, and hardware on the cabinet boxes you already have. The boxes stay. The faces change. If a box is swollen or out of square, that run is replaced instead.' },
            { q: 'Is refinishing the same job?', a: 'No. Refinishing paints or stains the existing doors. Refacing replaces those doors. We recommend paint only when the doors are still flat and the hinges still close.' },
            { q: 'Does the City of Tampa permit a reface?', a: 'A door-only reface that leaves plumbing, electrical, and walls alone usually does not need a building permit. Moving a sink or adding a circuit does, and the city or the county reviews it depending on the parcel.' },
            { q: 'Why would Hillsborough County review a Tampa address?', a: 'A lot of mail that says Tampa is unincorporated county. Carrollwood, Town \'n\' Country, Westchase, and Lake Magdalene are common examples. The parcel decides, not the ZIP code on the mailbox.' },
            { q: 'Can you reface cabinets in Seminole Heights or Hyde Park?', a: 'Yes, when the boxes are sound. Those kitchens are often a single working wall. The useful change is new faces and hardware, not a pretend open plan that the slab will not support.' },
            { q: 'Do South Tampa houses need different hardware?', a: 'Salt air near the bay corrodes cheap hinges and pulls. We specify hardware for the lot. Inland houses fail more often from dishwasher steam than from salt, and a swollen sink base is still replaced.' },
            { q: 'Is $28,579 the price of a Tampa reface?', a: 'No. That figure is the 2025 Cost vs. Value Report\'s Sarasota minor kitchen, which includes appliances, a sink, counters, paint, and flooring. Door-only refacing is a smaller scope and is priced from the openings we count.' },
            { q: 'Can the counter change during a reface?', a: 'Yes. The new top is an allowance until you choose it, and it is templated from the boxes after the new doors are on, so the edge matches the boxes that are actually standing.' },
            { q: 'What if the association limits work hours?', a: 'Those hours go in the proposal. Fla. Stat. § 720.3035 limits an HOA to its recorded standards. Interior door changes are often a scheduling rule. An exterior opening is a separate review.' },
            { q: 'Can you reface a condo kitchen in Tampa?', a: 'Often yes, when the work stays inside the unit. Moving plumbing in a stacked wall, or touching a common element, follows Fla. Stat. § 718.113. We do not core a post-tensioned slab.' },
            { q: 'Do you reface a box that has water damage?', a: 'No. A swollen box or a stile that is out of square is replaced. The proposal says so before a door is ordered.' },
            { q: 'How is this different from a full kitchen remodel?', a: 'A remodel replaces boxes, and it often moves plumbing or electrical. Refacing keeps sound boxes. If the layout has to change, the job is the kitchen remodeling scope, not a reface.' },
            { q: 'What warranty covers the new doors?', a: 'A two-year workmanship warranty under license CGC1542451, plus the manufacturer warranty on the doors. Both are in the closeout.' },
            { q: 'Do you serve only the City of Tampa?', a: 'This page is the Tampa address. The company also works in Pinellas, Pasco, Manatee, and Sarasota counties. We do not take work outside those five counties.' },
            { q: 'When is the notice of commencement required?', a: 'When the direct contract is greater than $5,000. It is recorded, and a copy is filed with the building department before the first inspection, under Fla. Stat. § 713.135.' },
        ],
        related: [
            { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
            { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
            { label: 'Tampa service area', to: '/areas-we-serve/hillsborough/tampa/' },
        ],
    },
];
