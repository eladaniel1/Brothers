import { ACCELA, DATE, DBPR, FBC, FEMA_MSC, HILLS, S553_79, S713, TAMPA, byline } from '../batch5/sources.js';

const sources = [
    { href: ACCELA, label: 'City of Tampa Accela Citizen Access' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const gcTampaPage = {
    path: '/services/general-contracting/tampa/',
    kind: 'city',
    date: DATE,
    h1: 'General Contractor in Tampa, FL',
    metaTitle: 'General Contractor in Tampa, FL | Brothers Remodelers',
    metaDescription: 'General contractor in Tampa for city Accela permits and unincorporated Hillsborough. One license, CGC1542451, coordinating licensed trade partners.',
    serviceType: 'General contracting',
    serviceName: 'General Contracting',
    defaultCity: 'Hillsborough County',
    image: '/images/service-general-contracting.webp',
    imageAlt: 'A remodeling project coordinated from drawings through closeout',
    photo: '/images/whole-home.webp',
    photoAlt: 'An interior after a coordinated whole-house renovation',
    crumbs: [
        { label: 'General contracting', to: '/services/general-contracting' },
        { label: 'Tampa' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who is the general contractor for a Tampa remodel?',
    answer: 'Brothers Remodelers is the general contractor for Tampa remodels under CGC1542451. City lots are permitted on Accela. A Tampa mailing address in unincorporated Hillsborough is a county permit. Plumbing, electrical, and HVAC are licensed specialty trade partners in one sequence. The written proposal after the walk-through is the price.',
    stats: [
        { num: 'Accela', label: 'City of Tampa portal when the parcel is inside the city' },
        { num: 'County', label: 'Unincorporated Hillsborough even when the mail says Tampa' },
        { num: 'One sequence', label: 'Rough inspections before finishes' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'One license, and the parcel decides the desk',
            blocks: [
                { p: ['The parent service is ', { t: 'general contracting', to: '/services/general-contracting/' }, '. A whole house in one contract is ', { t: 'whole-home remodeling in Tampa', to: '/services/whole-home-remodeling/tampa/' }, '. If the lot is inside the city, applications go through ', { t: 'Accela', href: ACCELA }, '. If the lot is unincorporated, including much of Carrollwood, Westchase, Town and Country, and Lake Magdalene, ', { t: 'Hillsborough County', href: HILLS }, ' reviews it. ', { t: 'tampa.gov', href: TAMPA }, ' is the city, not every address that uses the Tampa post office.'] },
                { p: 'South Tampa and Hyde Park are often older block houses on tight lots, sometimes with a flood zone or an architectural review. Seminole Heights is the same era of house on a different street grid. New Tampa is newer stock and often an association on top of whichever government owns the parcel. The proposal names the reviewer before demolition is priced as final.' },
                { p: 'Plumbing, electrical, gas, and HVAC are not performed under the general contractor license as if it were those specialty licenses. Licensed specialty trade partners do that work. Brothers Remodelers schedules them so the rough inspections happen, then insulation or drywall as the permit requires, then finishes. That single sequence is the point of hiring one contractor.' },
            ],
        },
        {
            h2: 'Flood zones, older houses, and the 50 percent test',
            blocks: [
                { p: ['Low streets in South Tampa can be on a flood map. The panel is read at the ', { t: 'FEMA Flood Map Service Center', href: FEMA_MSC }, '. A large remodel can meet a substantial-improvement test against the building value. When it does, the official can require more of the house to meet current flood rules. The explanation on this site is the FEMA 50 percent rule guide. The official decides the file. We price the path that decision describes.'] },
                { p: 'Older wiring, galvanized water lines, and cast-iron drains show up when walls open in Hyde Park and Seminole Heights. Those are not finish allowances. They are separate lines once they are seen, written as changes before the work proceeds. A New Tampa house may instead be fighting original mechanical equipment and an association color book. The walk-through says which house we are in.' },
                { p: 'Setbacks still apply if the remodel includes an addition. A rear bump-out on a narrow South Tampa lot can fail zoning even when the interior scope is straightforward. We measure the lot. An addition cost guide on this site explains the published benchmarks. The Tampa lot is the proposal.' },
                {
                    table: {
                        caption: 'Tampa general-contracting contexts',
                        columns: ['Place', 'Typical stock', 'Permit desk to confirm', 'Issue to check early'],
                        rows: [
                            ['Hyde Park and South Tampa', 'Older block, close lots', 'City, if inside the limits', 'Flood map and any district review'],
                            ['Seminole Heights', 'Early block houses', 'Usually the city', 'Old wiring and out-of-level floors'],
                            ['Carrollwood and Westchase', 'Often unincorporated', 'Hillsborough County', 'Association rules where they exist'],
                            ['New Tampa', 'Newer subdivisions', 'City or county by parcel', 'Association plus original mechanical equipment'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Draws, paperwork, and closeout',
            blocks: [
                { p: 'Draws match inspections and rooms you can walk. A draw for finishes before rough inspections have passed is the wrong schedule. When the direct contract is over $5,000, the notice of commencement under section 713.135 is recorded and a copy is filed before the first inspection. You sign it. We record it and file the copy.' },
                { p: 'The code edition is the one in effect on the application date, under section 553.79, through the Florida Building Commission. Change orders are written before the extra work. A Tampa job without written changes becomes an argument at the end. The document is how the original price stays readable.' },
                { p: 'Workmanship is warranted for two years. Product warranties sit in the closeout with the permits and the signed inspection record. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. License CGC1542451 is the qualifier for Republic Renovations Inc, doing business as Brothers Remodelers. Verify it on the DBPR record linked below.' },
                { sources },
            ],
        },
        {
            h2: 'What we need before a Tampa number is real',
            blocks: [
                { p: 'A real price starts with the parcel, the flood panel, and a walk of the systems, not with a cost per square foot. Photos help. They do not replace the attic, the panel, and the lowest bath. If you have prior plans or a survey, send them. Narrow lots in South Tampa often need the survey before an addition line is anything but an allowance.' },
                { p: 'Selections for cabinets, tile, and fixtures are dated. An allowance without a specification cannot be compared with another contractor. We name the spec or we name the allowance as a placeholder with a deadline. After that deadline, a change is a written change order with time and cost.' },
                { p: 'Neighbors, dumpsters, and work hours matter on tight streets. We note them before demo. A historic or architectural district can add a review before Accela treats the permit as routine. That review is on the schedule, not discovered after the dumpster arrives. The same license covers the county lots. The desk on the application is what changes.' },
            ],
        },
        {
            h2: 'How the trades stay in one schedule',
            blocks: [
                { p: 'A Tampa remodel that opens walls will usually need a plumber, an electrician, and sometimes an HVAC contractor before the drywall goes back. Each of those licenses is a specialty trade partner. The general contractor license is the one that holds the building permit and the schedule. The proposal names which partner is expected so you are not hiring three companies and hoping they arrive in order.' },
                { p: 'Rough-in is the gate. Plumbing waste and water, electrical homeruns, and any duct changes are inspected before insulation and board. A finish that gets installed early gets cut back out, and that cost is avoided by waiting. Hyde Park houses with plaster over wood lath need a different patch plan than a 2005 house in New Tampa with standard board. The proposal says which wall we are opening.' },
                { p: 'Selections have dates. Tile, cabinets, and fixtures that arrive after the room is ready add days that the schedule did not have. We list lead times next to the allowance. If a selection misses the date, the written change says what moved. The office at 13542 N Florida Ave is where the contract lives. The job is the address on the permit.' },
                { p: 'Closeout is the permit card, the product sheets, the as-built notes for any moved wall, and the warranty letter. Two years of workmanship starts at substantial completion of the contracted scope. A punch list is walked with you, not emailed as a photo dump. Items that are manufacturer defects go to that warranty. Items that are installation go to ours.' },
                { p: 'A South Tampa alley and a New Tampa cul-de-sac do not share a dumpster plan. We write the hours, the parking, and who moves a car on inspection morning. If a historic or architectural review sits in front of Accela, that review is a predecessor on the schedule, and the trades are not called for a start date the city has not opened. Seminole Heights plaster and a Carrollwood production wall are different patch details once the rough inspections pass, and the drywall line says which. The same CGC1542451 contract covers both. The card on the fridge is the one the inspector expects.' },
                { p: 'Owners sometimes ask for a single number before the parcel is known. That number is a range at best, and a range is not a bid. The walk covers the panel, the lowest bath, the attic if there is one, and the flood panel if the street is low. Photos of a kitchen can start the conversation. They cannot close it. If a survey is required for an addition on a narrow Hyde Park lot, the proposal says the addition line is an allowance until the survey is in hand. The rest of the interior scope can still be priced. Keeping those two facts apart is how a Tampa general-contracting proposal stays readable from the first draw to the last punch.' },
            ],
        },
    ],
    quoteHeading: 'Get a Tampa general-contracting price',
    quoteText: 'Tell us the neighborhood and whether the scope is one room or the whole house. We confirm city or county and send a line-item proposal.',
    cta: 'Request a general-contracting estimate',
    faqs: [
        { q: 'Are you a general contractor in Tampa?', a: 'Yes. Daniel Alejandro Cardenas Romero holds CGC1542451 and qualifies Republic Renovations Inc, doing business as Brothers Remodelers. Specialty trades are licensed partners.' },
        { q: 'Do you use Accela?', a: 'For lots inside the City of Tampa, yes. Unincorporated Hillsborough uses the county, even when the mailing city is Tampa.' },
        { q: 'Is Carrollwood a city permit?', a: 'Often no. Much of Carrollwood is unincorporated. We confirm the parcel before the application is filed.' },
        { q: 'What is the difference between this page and whole-home remodeling?', a: 'Whole-home is one kind of general-contracting scope: most of the house in one sequence. This page is the Tampa coordination role, including smaller permitted remodels.' },
        { q: 'Do you pull the plumbing permit yourself?', a: 'The licensed plumbing specialty trade partner pulls the plumbing permit. We schedule it with the electrical and HVAC permits so inspections line up.' },
        { q: 'Does every Tampa remodel hit the 50 percent rule?', a: 'No. It is a flood-zone test. Inland lots may never trigger it. The map and the building value decide. The official makes the call.' },
        { q: 'Can we live in the house?', a: 'Sometimes, if a kitchen or a bath can stay in service. A full gut usually cannot. The proposal says which rooms go offline.' },
        { q: 'How are draws set?', a: 'Against inspections and visible milestones written in the proposal. Finishes are not drawn before the rough inspections that must pass.' },
        { q: 'What is a notice of commencement?', a: 'On a direct contract over $5,000 it is recorded and a copy is filed before the first inspection. You sign it. We record and file the copy.' },
        { q: 'Which code edition applies?', a: 'The Florida Building Code edition in effect on the permit application date.' },
        { q: 'Do you work in Hyde Park and New Tampa?', a: 'Yes, and in Seminole Heights, Carrollwood, Westchase, and the rest of the Tampa area we serve. The permit desk still follows the parcel.' },
        { q: 'Can you add a room inside the same contract?', a: 'Yes when zoning allows. Setbacks and flood rules still apply. The addition is a line, not a hidden allowance.' },
        { q: 'What warranty covers the job?', a: 'Two years on workmanship, plus manufacturer warranties on installed products, collected at closeout.' },
        { q: 'Can the project be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'How do I verify the license?', a: 'On the Florida DBPR record for CGC1542451, linked on this page. The Tampa street address is the office, not a second license.' },
    ],
    related: [
        { label: 'General contracting', to: '/services/general-contracting/' },
        { label: 'Whole-home remodel in Tampa', to: '/services/whole-home-remodeling/tampa/' },
        { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Concrete in Tampa', to: '/services/concrete-foundations/tampa/' },
    ],
};
