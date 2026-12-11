import { DATE, DBPR, FBC, S553_79, S713, S720, SARASOTA_CO, byline } from '../batch5/sources.js';
import { MANATEE } from '../batch2/sources.js';

const sources = [
    { href: MANATEE, label: 'Manatee County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: S720, label: 'Florida Statutes section 720.3035' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const wholeHomeLwrPage = {
    path: '/services/whole-home-remodeling/lakewood-ranch/',
    kind: 'city',
    date: DATE,
    h1: 'Home Remodeling in Lakewood Ranch, FL',
    metaTitle: 'Home Remodeling in Lakewood Ranch, FL | Brothers Remodelers',
    metaDescription: 'Home remodeling in Lakewood Ranch under CGC1542451. HOA and CDD review, Manatee or Sarasota County permits, open-concept wall removal.',
    serviceType: 'Whole-home remodeling',
    serviceName: 'Whole-home remodel',
    defaultCity: 'Manatee County',
    image: '/images/whole-home.webp',
    imageAlt: 'An open living area after a whole-home remodel',
    photo: '/images/hero-great-room.webp',
    photoAlt: 'A great room after walls, finishes, and flooring were updated together',
    crumbs: [
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling' },
        { label: 'Lakewood Ranch' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who remodels a Lakewood Ranch house?',
    answer: 'Brothers Remodelers remodels Lakewood Ranch houses under CGC1542451 as one whole-home sequence. The community spans Manatee County and Sarasota County, so the parcel picks the building department. HOA and CDD architectural review is a separate approval. Open walls, kitchens, baths, and floors are one scope. The written proposal after the walk-through is the price.',
    stats: [
        { num: 'Two counties', label: 'The parcel is Manatee or Sarasota, and that county permits it' },
        { num: 'HOA and CDD', label: 'Architectural review is not the building permit' },
        { num: 'One sequence', label: 'Walls, kitchens, baths, and floors in a single contract' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'One community, two building departments',
            blocks: [
                { p: ['The parent service is ', { t: 'whole-home remodeling', to: '/services/whole-home-remodeling/' }, '. The license and the trade sequence are the ', { t: 'general contracting', to: '/services/general-contracting/' }, ' role. Lakewood Ranch is not a city with its own building department. A lot on the Manatee side is permitted by ', { t: 'Manatee County', href: MANATEE }, '. A lot on the Sarasota side is permitted by ', { t: 'Sarasota County', href: SARASOTA_CO }, '. The mailing address can say Lakewood Ranch either way. We confirm the parcel before the application is drawn.'] },
                { p: ['The association and, where one exists, the community development district review architecture: colors, windows, and anything visible from the street. That review applies recorded standards under ', { t: 'section 720.3035', href: S720 }, '. It does not replace the county permit. A county permit does not replace the association. Both clocks are on the schedule. Ordering windows before the association has approved the elevation is how a Ranch job waits with materials in a garage.'] },
                { p: 'These houses are mostly 1990s and later production homes: slab on grade, block walls, and a plan that closed the kitchen off from the family room. The remodel owners ask for is usually an open wall, a new kitchen, updated baths, and flooring that runs through the rooms that are now one space. That is a whole-home sequence, not a cabinet order with a hope that the wall comes out later.' },
            ],
        },
        {
            h2: 'Opening a wall, then the rooms that depend on it',
            blocks: [
                { p: 'A wall between a kitchen and a family room may be bearing. The header, the posts, and the footing under those posts are designed before demolition. A non-bearing partition is a different price and a different inspection. We do not guess from a door header in a similar model. The plan is specific to this house. Temporary shoring stays until the new beam is in and the county has seen what the permit requires.' },
                { p: 'Plumbing, electrical, and HVAC that were in that wall move with licensed specialty trade partners. A kitchen that shifts the sink or the range is a plumbing and electrical permit as well as a building permit. The rough inspections happen before insulation and board. Finishes are not drawn as complete while the wall is still a concept.' },
                { p: ['The code edition is the one in effect on the application date under section 553.79, through the ', { t: 'Florida Building Commission', href: FBC }, '. On a direct contract over $5,000, section 713.135 requires a recorded notice of commencement and a copy filed before the first inspection. You sign it. We record it and file the copy. Draws follow inspections and rooms you can walk.'] },
                {
                    table: {
                        caption: 'Lakewood Ranch whole-home decisions before demolition',
                        columns: ['Question', 'Manatee side', 'Sarasota side', 'Who else reviews'],
                        rows: [
                            ['Building permit', 'Manatee County', 'Sarasota County', 'The parcel, not the mailing city'],
                            ['Street-facing changes', 'County plus association', 'County plus association', 'HOA or CDD architectural review'],
                            ['Bearing wall', 'Engineered header in the set', 'Same', 'Inspection before the temporary shore comes out'],
                            ['Kitchen move', 'Building, plumbing, electrical', 'Same trades, other desk', 'Selections dated before the order'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'How a Ranch-wide price is written',
            blocks: [
                { p: 'Every room in the scope, what is demolished, what is new, and what is excluded. Appliances, landscaping, and furniture stay out unless the proposal lists them. Allowances name a specification or a deadline. A change after that deadline is a written change order with time and cost. An open-concept price that hides the beam and the moved duct is not a price you can compare.' },
                { p: 'Workmanship is warranted for two years under CGC1542451. Product warranties are in the closeout with the permits. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The office is in Tampa. The job is the Lakewood Ranch address on the county application. You can confirm the license on the DBPR record below.' },
                { sources },
            ],
        },
        {
            h2: 'Living through it, and finishing so the rooms read as one',
            blocks: [
                { p: 'A phased Ranch remodel can keep a bath and a temporary kitchen if the plan says so. A full gut of the kitchen and every bath usually cannot. The proposal says which rooms go offline and for how long. Hours can be limited by the association. Those hours are on the schedule before the dumpster is ordered.' },
                { p: 'Flooring that runs through a new opening is installed after the beam and the drywall are done, so the floor does not have to be cut back for a post. Transitions at rooms that stayed are a detail, not an afterthought. Tile in a wet room and wood-look plank in the new great room meet at a line we drew.' },
                { p: 'Baths keep their waterproofing even when the rest of the house is a finish update. A new shower is a membrane and a slope, not a new wall color. If the tub stays, the surround and the valve are still specified. The bathroom scope inside this contract follows the same rules as a standalone bath.' },
                { p: 'Cabinets are measured after the wall is opened if the opening changes the run. Ordering a kitchen from the old plan, then removing a wall, is how fillers and a refrigerator niche fail. The cabinet page on this site is the box-level conversation. Here the cabinets are a line inside the whole house.' },
                { p: 'Mechanical equipment in a 1990s or 2000s attic is often original. If the open plan changes the load or the ducts have to move for the beam, a licensed HVAC specialty trade partner prices that change before demolition. A beam that lands in a trunk line is found on the walk-through, not on the day the crane is in the driveway.' },
                { p: 'Selections for tile, slab, and fixtures have lead times written next to the allowance. A Ranch job that waits on a slab while the association also waits on a window color loses weeks that were available at the start. We date both approvals. Construction starts when the ones that gate the work are in hand.' },
                { p: 'Closeout is the county card, the association letter if one was required, the product sheets, and a punch walk in daylight. Two years of workmanship starts at substantial completion of the contracted scope. Items that are installation are ours. Items that are a manufacturer defect go to that warranty. The counties differ. The license on the contract does not.' },
                { p: 'Village architecture books differ. A window grid that is approved in one village can be rejected in the next, even when both lots say Lakewood Ranch and both are slabs of about the same year. We read the book for the lot before the order. Interior work that cannot be seen from the street is usually the county permit only. A new front door, a new window, or a changed lanai opening is usually both. The CDD, where it reviews drainage or a visible improvement, is a third date on the same calendar. None of those reviews designs the beam. The beam is still the engineering for this house, and the county inspection still sees it before the shore comes down.' },
                { p: 'Flooring samples are viewed in the room that will be opened, not in a showroom that is darker than a Ranch afternoon. A plank that looked quiet in the store can read busy once the kitchen wall is gone and the light runs the length of the house. Tile in the baths is chosen with the curb or the curbless detail already drawn, so the layout is not a leftover. If a room is excluded, the flooring stops on a line we can finish cleanly, and that line is in the drawing. The two-year workmanship warranty covers the installation. A later association repaint of the exterior, if they require one on a schedule of their own, is not this contract unless the proposal says the exterior is in it. Interior paint, when it is included, follows the drywall level named for the new opening so the beam bulkhead does not read as a different wall from the rooms it now joins.' },
            ],
        },
    ],
    quoteHeading: 'Get a Lakewood Ranch remodeling price',
    quoteText: 'Tell us which village and whether the scope opens a wall. We confirm Manatee or Sarasota County and send a line-item proposal.',
    cta: 'Request a whole-home estimate',
    faqs: [
        { q: 'Do you remodel homes in Lakewood Ranch?', a: 'Yes, under CGC1542451, as a whole-home sequence. The proposal lists every room, the wall work, and the exclusions.' },
        { q: 'Is Lakewood Ranch its own city?', a: 'No. The parcel is in Manatee County or Sarasota County, and that county is the building department. The mailing city does not decide.' },
        { q: 'What is the HOA review?', a: 'Architectural review under the recorded standards, often including a CDD where one applies. It is separate from the county permit. Section 720.3035 is the statute.' },
        { q: 'Can you remove a wall for an open kitchen?', a: 'When the structure allows it. A bearing wall gets an engineered header. A partition is a different scope. The plan is for this house, not a neighboring model.' },
        { q: 'Who moves the plumbing and electrical?', a: 'Licensed specialty trade partners, scheduled so rough inspections happen before drywall. The general contractor holds the building sequence.' },
        { q: 'Do you update baths and floors in the same contract?', a: 'Yes. That is the point of a whole-home scope. Wet rooms keep their waterproofing. Flooring is timed after the new opening is finished.' },
        { q: 'Can we live in the house?', a: 'Sometimes, if a bath and a way to cook can stay. A full kitchen and bath gut usually cannot. The proposal says which rooms go offline.' },
        { q: 'Which code edition applies?', a: 'The Florida Building Code edition in effect on the permit application date, in whichever county owns the parcel.' },
        { q: 'What is a notice of commencement?', a: 'On a direct contract over $5,000 it is recorded and a copy is filed before the first inspection. You sign it. We record and file the copy.' },
        { q: 'How are draws set?', a: 'Against inspections and rooms you can walk. Finishes are not drawn before the rough inspections that must pass.' },
        { q: 'Do you publish a price per square foot?', a: 'No. A price per square foot hides the beam, the moved duct, and the allowances. The proposal is line-item.' },
        { q: 'What if the association is slow?', a: 'The schedule includes that review. Materials that the association must approve are not ordered ahead of the letter.' },
        { q: 'What warranty covers the remodel?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties collected at closeout.' },
        { q: 'Can the project be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'How do I verify the license?', a: 'On the Florida DBPR record for CGC1542451, linked on this page. The same license covers both counties.' },
    ],
    related: [
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
        { label: 'General contracting', to: '/services/general-contracting/' },
        { label: 'Whole-home remodel in Tampa', to: '/services/whole-home-remodeling/tampa/' },
        { label: 'Home remodeling in Clearwater', to: '/services/whole-home-remodeling/clearwater/' },
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
    ],
};
