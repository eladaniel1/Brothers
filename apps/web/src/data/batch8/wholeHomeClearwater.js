import { DATE, DBPR, FBC, FEMA_MSC, PINELLAS, S553_79, S713, byline } from '../batch5/sources.js';
import { CLEARWATER } from '../batch2/sources.js';

const sources = [
    { href: CLEARWATER, label: 'City of Clearwater' },
    { href: PINELLAS, label: 'Pinellas County' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const wholeHomeClearwaterPage = {
    path: '/services/whole-home-remodeling/clearwater/',
    kind: 'city',
    date: DATE,
    h1: 'Home Remodeling in Clearwater, FL',
    metaTitle: 'Home Remodeling in Clearwater, FL | Brothers Remodelers',
    metaDescription: 'Home remodeling in Clearwater under CGC1542451. Coastal ranches and split-levels, wind-borne debris, and the FEMA 50 percent rule. City permits.',
    serviceType: 'Whole-home remodeling',
    serviceName: 'Whole-home remodel',
    defaultCity: 'Pinellas County',
    image: '/images/whole-home.webp',
    imageAlt: 'A remodeled interior in a single-story Florida house',
    photo: '/images/project-kitchen-sink.webp',
    photoAlt: 'A kitchen opened to the rest of the house during a remodel',
    crumbs: [
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling' },
        { label: 'Clearwater' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who remodels a Clearwater house?',
    answer: 'Brothers Remodelers remodels Clearwater houses under CGC1542451, including Clearwater Beach, Island Estates, and Countryside. The usual house is a 1960s to 1980s ranch or split-level. Wind-borne debris protection and the FEMA 50 percent rule are checked before demolition is final. The City of Clearwater permits the work. The written proposal after the walk-through is the price.',
    stats: [
        { num: '1960s–1980s', label: 'Ranch and split-level houses are the common starting point' },
        { num: 'Wind-borne debris', label: 'Opening protection is confirmed for the wall, outside the HVHZ' },
        { num: '50 percent', label: 'A flood-zone test the official decides, priced before demo' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'A coastal ranch is not a new production house',
            blocks: [
                { p: ['The parent service is ', { t: 'whole-home remodeling', to: '/services/whole-home-remodeling/' }, '. Clearwater, Clearwater Beach, and Island Estates are city addresses. Countryside is in the city as well. The permit path for work inside the city is ', { t: 'myclearwater.com', href: CLEARWATER }, '. ', { t: 'Pinellas County', href: PINELLAS }, ' is the county around it. We confirm the parcel. A beach-access lot and an inland Countryside lot are not the same flood map and not the same wind exposure, even when both say Clearwater.'] },
                { p: 'The houses people remodel here were often built from the 1960s through the 1980s: low ranches, split-levels with a sunken room, original aluminum windows, and a panel that has been added to more than once. Opening the plan means a header, and it also means the openings in the exterior walls may no longer meet a wind-borne debris rule. The High Velocity Hurricane Zone is Miami-Dade and Broward. Pinellas is outside that zone. It is still commonly inside a wind-borne debris region, so glazed openings are impact-rated or covered by an approved shutter. The product approval has to match the design pressure of that wall.' },
                { p: ['Low streets and the beach side can be on a flood map. The panel is read at the ', { t: 'FEMA Flood Map Service Center', href: FEMA_MSC }, '. A large remodel can meet a substantial-improvement test against the building value. When it does, the official can require more of the house to meet current flood rules. The explanation on this site is the FEMA 50 percent rule guide. The official decides the file. We price the path that decision describes, before demolition is treated as final.'] },
            ],
        },
        {
            h2: 'One sequence for walls, wet rooms, and openings',
            blocks: [
                { p: 'Kitchens, baths, flooring, and the systems in the walls are one contract. Plumbing, electrical, and HVAC are licensed specialty trade partners. Rough inspections happen before insulation and board. A split-level adds stairs and a ceiling height that a single-story ranch does not, so the temporary kitchen and the path through the house are drawn, not assumed.' },
                { p: 'Original wiring and galvanized or polybutylene supply lines show up when the walls open. They are separate lines once they are seen, written as changes before the work proceeds. A window package is measured and permitted with the product approval, not swapped for a similar size from a different file. Interior finishes wait on those inspections.' },
                { p: ['The code edition is the one in effect on the application date under section 553.79, through the ', { t: 'Florida Building Commission', href: FBC }, '. On a direct contract over $5,000, section 713.135 requires the recorded notice of commencement and a copy filed before the first inspection. You sign it. We record it and file the copy. Draws follow inspections and rooms you can walk.'] },
                {
                    table: {
                        caption: 'Clearwater whole-home contexts',
                        columns: ['Place', 'Typical house', 'What to check first', 'Permit desk'],
                        rows: [
                            ['Clearwater Beach', 'Low coastal houses', 'Flood map and wind-borne debris', 'City of Clearwater'],
                            ['Island Estates', 'Mid-century waterfront', 'Openings and the 50 percent test', 'City of Clearwater'],
                            ['Inland Clearwater', 'Ranch and split-level', 'Old wiring and the panel', 'City, confirmed by parcel'],
                            ['Countryside', 'Later subdivision stock', 'Association plus the original systems', 'City of Clearwater'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'How the Clearwater price is written',
            blocks: [
                { p: 'Rooms, demolition, new work, and exclusions. The flood path and the opening package are identified before a finish allowance is treated as the whole price. Appliances, furniture, and landscaping stay out unless the proposal lists them. Change orders are written before the extra work. A beach house and a Countryside house do not share a dumpster plan or a flood note, and the proposal should not pretend they do.' },
                { p: 'Workmanship is warranted for two years under CGC1542451. Product warranties, including the door and window approvals, sit in the closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. You can confirm the license on the DBPR record below. The office is in Tampa. The job is the Clearwater address on the city application.' },
                { sources },
            ],
        },
        {
            h2: 'Access, elevation, and a house you can finish',
            blocks: [
                { p: 'Beach and island access limits the hour a dumpster and a material delivery can sit. Those rules are in the schedule. A Countryside lot is a different problem: a homeowners association and a narrower side yard, usually without the flood elevation of the beach. We price the lot we walked.' },
                { p: 'If the substantial-improvement path requires the finished floor to come up, that is a different project from a finish remodel. It can mean a new floor height, new stairs, and new exterior doors. We do not start demolition that makes that path unavoidable and then price it. The official determination comes first when the numbers are close.' },
                { p: 'Split-level houses hide ducts and beams in the ceiling of the lower room. Opening that ceiling for a new look is a mechanical coordination, not only a drywall patch. The HVAC partner is in the plan before the ceiling comes down. A ranch is simpler in section and harder in the sense that every trade is on one floor while you are trying to live there.' },
                { p: 'Baths on a slab of this era often have a tub on the exterior wall and a fan that never kept up. A new shower is a membrane and a slope. Moving the drain is a plumbing line, saw-cut in the slab, not a tile choice. The bathroom rules do not relax because the rest of the house is also in the contract.' },
                { p: 'Windows and doors are ordered to the measured openings and the design pressure. A 1970s opening that is out of square is repaired so the new buck is in plane. The impact sliding door page is the product conversation when that opening is a slider. The whole-home contract says whether those openings are in this price.' },
                { p: 'Selections have dates. Tile and cabinets that miss the date move the schedule in writing. Living arrangements are honest: some beach remodels are easier vacant because the only bath is in the scope. The proposal says so.' },
                { p: 'Closeout is the city card, the product approvals, the flood documentation if the file had any, and a punch walk. Two years of workmanship covers the contracted installation. A later storm claim on a window is the product approval and the manufacturer, provided we installed the unit that was approved. The same whole-home service covers the rest of the five counties. This page is Clearwater wind, flood, and the houses that were built before the current code.' },
                { p: 'Island Estates and Clearwater Beach add a flood panel and a delivery window that Countryside does not. The inland house is more often an association color book and an original air handler in a tight attic. Both can be a whole-home contract under the same license. They should not be the same allowance list. Openings on the water get a product approval for that wall. Openings inland get the approval the exposure actually requires, which may still be impact glass and may, on a sheltered wall, be a choice rather than a code minimum. We write which. The City of Clearwater application is the same portal. The attachments are not.' },
                { p: 'A 1970s split-level often has a low ceiling on the lower floor and a tall window on the stair. That window is an opening in the wind-borne debris check, not a trim item. Replacing it with a unit that lacks an approval for the pressure is a failed inspection even when the interior remodel is beautiful. We measure it with the other openings. The stair itself, if it moves to open the plan, is drawn for headroom and for a landing you can actually use. Temporary protection of the remaining bath is part of a lived-in job. A vacant beach house skips that protection and gains a simpler sequence, which is why the proposal states the living plan before the first draw.' },
            ],
        },
    ],
    quoteHeading: 'Get a Clearwater remodeling price',
    quoteText: 'Tell us the neighborhood and whether the house is a ranch or a split-level. We check the flood panel and the openings, then send a line-item proposal.',
    cta: 'Request a whole-home estimate',
    faqs: [
        { q: 'Do you remodel homes in Clearwater?', a: 'Yes, under CGC1542451, including Clearwater Beach, Island Estates, and Countryside. The City of Clearwater is the permit desk for parcels inside the city.' },
        { q: 'Where are the permits filed?', a: 'On the City of Clearwater path at myclearwater.com when the parcel is in the city. We confirm the parcel rather than trusting the mailing city alone.' },
        { q: 'Are these houses in the High Velocity Hurricane Zone?', a: 'No. That zone is Miami-Dade and Broward. Pinellas is outside it. Glazed openings can still be in a wind-borne debris region, and the product approval has to match the wall.' },
        { q: 'What is the 50 percent rule?', a: 'A flood-zone substantial-improvement test against the building value. The official decides. If the project is close, we price that path before demolition is final. The guide on this site explains the test.' },
        { q: 'Do you raise the house?', a: 'Only when the official determination and the contract say so. A finish remodel and a floor-elevation change are different projects. Demolition waits when the numbers are close enough that the official has to decide.' },
        { q: 'Can you open a split-level plan?', a: 'Yes when the structure allows it. Ducts and beams in the lower ceiling are coordinated with the HVAC partner before the ceiling comes down.' },
        { q: 'Who handles plumbing and electrical?', a: 'Licensed specialty trade partners. Original wiring and old supply piping are written as changes when the walls reveal them.' },
        { q: 'Can we live in the house?', a: 'Sometimes, if a bath and a way to cook remain. A beach house with one bath in the scope is often easier vacant. The proposal says which.' },
        { q: 'Which code edition applies?', a: 'The Florida Building Code edition in effect on the permit application date.' },
        { q: 'What is a notice of commencement?', a: 'On a direct contract over $5,000 it is recorded and a copy is filed before the first inspection. You sign it. We record and file the copy.' },
        { q: 'How are draws set?', a: 'Against inspections and rooms you can walk. Finish draws wait until the rough inspections that must pass have passed.' },
        { q: 'Do you replace the windows in the same contract?', a: 'When the proposal includes them. Each unit needs a product approval for that opening. A similar size from a different file is not a substitute.' },
        { q: 'What warranty covers the remodel?', a: 'Two years on workmanship under CGC1542451, plus manufacturer warranties and the product approvals in the closeout.' },
        { q: 'Can the project be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'How do I verify the license?', a: 'On the Florida DBPR record for CGC1542451, linked on this page.' },
    ],
    related: [
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
        { label: 'Whole-home remodel in Tampa', to: '/services/whole-home-remodeling/tampa/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Impact sliding glass doors', to: '/services/doors/impact-sliding-glass-doors/' },
        { label: 'Home additions', to: '/services/home-additions/' },
        { label: 'Impact windows', to: '/services/windows/impact-windows/' },
    ],
};
