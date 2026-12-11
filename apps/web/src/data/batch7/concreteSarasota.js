import { DATE, DBPR, FBC, S553_79, S713, SARASOTA_CITY, SARASOTA_CO, byline } from '../batch5/sources.js';
import { BSC_FLOOR, USGS_KARST } from '../batch2/sources.js';

const sources = [
    { href: USGS_KARST, label: 'USGS circular on west-central Florida mantled karst' },
    { href: BSC_FLOOR, label: 'Building Science, concrete floor problems' },
    { href: SARASOTA_CITY, label: 'City of Sarasota' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const concreteSarasotaPage = {
    path: '/services/concrete-foundations/sarasota/',
    kind: 'city',
    date: DATE,
    h1: 'Concrete Contractors in Sarasota, FL',
    metaTitle: 'Concrete Contractors in Sarasota, FL | Brothers Remodelers',
    metaDescription: 'Concrete contractors in Sarasota for high-water-table slabs, lanai pours, and pool decks. City or county permits. Salt-air cover. CGC1542451.',
    serviceType: 'Concrete and foundations',
    serviceName: 'Concrete',
    defaultCity: 'Sarasota County',
    image: '/images/concrete-footing.webp',
    imageAlt: 'A footing excavated before a residential concrete placement',
    photo: '/images/service-concrete.webp',
    photoAlt: 'Flatwork prepared beside a Florida house',
    crumbs: [
        { label: 'Concrete and foundations', to: '/services/concrete-foundations' },
        { label: 'Sarasota' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who places concrete in Sarasota?',
    answer: 'Brothers Remodelers places concrete in Sarasota under CGC1542451, including slabs where the water table is high, lanai pours, and pool-deck flatwork. Salt air is why reinforcing cover follows the drawing for that exposure. The City of Sarasota and unincorporated Sarasota County are different permit desks. The written proposal after the site visit is the price.',
    stats: [
        { num: 'High water', label: 'Dewatering and the slab section are decided before the truck' },
        { num: 'Cover', label: 'Salt air is why the steel stays inside the concrete the drawing requires' },
        { num: 'Two desks', label: 'City of Sarasota or Sarasota County, from the parcel' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'A high water table changes the pour',
            blocks: [
                { p: ['The parent service is ', { t: 'concrete and foundations', to: '/services/concrete-foundations/' }, '. Movement in a slab you already have is the ', { t: 'foundation repair cost', to: '/guides/foundation-repair-cost-florida/' }, ' page. New work on the coast is a different problem: the hole fills. Siesta Key, barrier lots, and low mainland streets can show groundwater at the bottom of a footing trench the same day it is dug. The pour is scheduled when the excavation can be kept dry long enough to place steel and concrete. Pumping is a line when the site needs it, not a surprise on pour morning.'] },
                { p: ['West-central Florida, which includes this coast, is described as mantled karst in the ', { t: 'USGS circular', href: USGS_KARST }, '. Sand over limestone is the regional setting. It is not a sinkhole finding for a specific Sarasota lot. If the soil or an engineer says the footing has to change, the proposal changes in writing before concrete is ordered. A monolithic slab and a stem wall are still different sections. The one on the drawing is the one we form.'] },
                { p: ['Moisture moving up through a slab is a documented problem, covered by ', { t: 'Building Science', href: BSC_FLOOR }, '. On a coastal lot the vapor barrier, the laps, and the seals at pipes matter more, not less. A barrier that floats in a wet hole is repaired or the pour waits. Concrete placed in standing water is not the mix the ticket described.'] },
            ],
        },
        {
            h2: 'Salt air, lanais, and which permit desk',
            blocks: [
                { p: 'Salt air reaches reinforcing steel when the concrete cover is too thin or the slab is cracked open to the bar. The cover is the dimension on the drawing for that exposure, checked before the pour, not a thickness invented in a brochure. Chairs and dobies hold the steel up. Walking the steel into the sand is how cover disappears. We correct that before the inspector, and before the truck, sees it.' },
                { p: 'Lanai slabs and pool-deck pours are flatwork with a slope that has to leave the house and, at a pool, meet the coping the pool contractor set. Brothers Remodelers places the concrete deck. A pool shell is a licensed pool contractor. If both are in one project, the elevations are agreed before either crew finishes. A deck that holds water against a sliding door is rejected on our punch, not explained later as a coating problem.' },
                { p: ['Addresses inside the City of Sarasota are permitted with the city. Unincorporated Sarasota County, including much of the area people call Sarasota outside the city limits, is ', { t: 'Sarasota County', href: SARASOTA_CO }, '. The city site is ', { t: 'sarasotafl.gov', href: SARASOTA_CITY }, '. The code edition is the one in effect on the application date under section 553.79, through the ', { t: 'Florida Building Commission', href: FBC }, '. On a direct contract over $5,000, section 713.135 requires the recorded notice of commencement and a copy filed before the first inspection. You sign it. We record it and file the copy.'] },
                {
                    table: {
                        caption: 'Sarasota concrete contexts',
                        columns: ['Place', 'What changes the pour', 'Permit desk', 'Flatwork note'],
                        rows: [
                            ['Siesta Key and bay lots', 'Groundwater in the excavation', 'City or county by parcel', 'Dewatering before steel'],
                            ['City mainland', 'Older slabs and tight access', 'City of Sarasota', 'Match the existing floor elevation'],
                            ['Unincorporated county', 'Master-planned lots and HOA rules', 'Sarasota County', 'Association review is not the permit'],
                            ['Pool deck or lanai', 'Slope to the coping or the yard', 'The desk that owns the parcel', 'Pool shell is a pool contractor'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'What the proposal lists',
            blocks: [
                { p: 'Square footage, thickness, reinforcement, vapor barrier, finish, demolition, and dewatering if the site needs it. Control joints are drawn. The mix is the one the drawing names, confirmed on the delivery ticket. An allowance that says "concrete patio" without thickness and steel cannot be compared with another bid. We write the section.' },
                { p: 'Workmanship is warranted for two years under CGC1542451. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. A later coating, such as a deck paint, is a separate scope and only after the slab has cured as that coating requires. The concrete page ends at the cured slab and the joints.' },
                { sources },
            ],
        },
        {
            h2: 'Access, cure, and a deck that drains',
            blocks: [
                { p: 'Island and downtown access can limit the hour a truck is allowed. Condo and association rules on Siesta Key are read before we promise a pour day. A pump line across a neighbor lot is a permission, not an assumption. Those logistics are in the price when they exist. A mainland lot in Palmer Ranch usually does not carry the same hour rule, and the proposal should not pretend it does.' },
                { p: 'Forms are set so water leaves the house. At a pool, the deck elevation meets the coping. At a lanai, the slab meets the existing track without a dam. We check those elevations with the forms still empty. Moving a form after the steel is tied is cheaper than grinding a ponding birdbath out of cured concrete.' },
                { p: 'Coastal sun shortens the finish window. The crew and the mix are planned for that, including a backup if a storm fills the hole. If lightning or a downpour hits mid-pour, the cold joint is a written decision. The next truck does not erase a seam. Stopping and jointing the plane is the placement we will stand behind.' },
                { p: 'Curing on a breezy key lot is as important as curing in town. A slab that dries from the top while the bottom is still wet on a wet subgrade curls and maps. We cure the way the mix requires and keep traffic off. Furniture, a grill, and a car are not curing methods.' },
                { p: 'Joints are cut while the slab will still crack at the joint. A long lanai without joints will crack anyway, usually through the middle of the furniture layout. The joint plan is part of the drawing you see before the pour. Later tile or a coating has to honor those joints or the coating tears.' },
                { p: 'Where new concrete ties to an old slab, the edge is cleaned to sound material and doweled if the drawing says the two should move together. A feathered edge of fresh concrete over a painted or dirty face lets go. Salt air then finds the steel at that joint. The joint is tooled or sealed as the detail shows.' },
                { p: 'Closeout is the delivery ticket, the inspection result, and the warranty note. Two years of workmanship covers the placement in the contract. It does not cover a pool-shell leak, a plumbing line under the slab, or a geological condition an engineer has not closed. You can confirm the license on the DBPR record below. The same contractor places the Tampa pours on the Tampa concrete page. This page is the coastal water table, the salt air, and the Sarasota desks.' },
                { p: 'Irrigation, a pool cage footer, and a paver border are marked before the forms go in. Cutting a footer because the chalk line ran through it is a change nobody priced. On a key lot the mixer may have to stay on the street, and the association hour is the hour. On a Palmer Ranch lot the truck can usually use the driveway, and the association cares more about a later coating than about the pour itself. The concrete is still the thickness, the steel, and the slope in the proposal. The access is the only part that should change between those two addresses.' },
            ],
        },
    ],
    quoteHeading: 'Get a Sarasota concrete price',
    quoteText: 'Tell us whether the lot is in the city or the county, and whether the pour is a slab, a lanai, or a pool deck. We look at the water and send a line-item proposal.',
    cta: 'Request a concrete estimate',
    faqs: [
        { q: 'Are you concrete contractors in Sarasota?', a: 'Yes, under CGC1542451. The proposal names the section, the thickness, the steel, and whether dewatering is included.' },
        { q: 'Why does the water table matter?', a: 'A footing trench on a low coastal lot can fill the day it is dug. Concrete placed in standing water is not the pour we specified. Pumping is a line when the site needs it.' },
        { q: 'What is concrete cover?', a: 'The concrete between the reinforcing steel and the outside face. Salt air is why that dimension is taken from the drawing for the exposure, and checked before the pour.' },
        { q: 'Do you build the pool?', a: 'The pool shell is a licensed pool contractor. We place concrete decks and lanai slabs and coordinate elevations with that contractor when both are in the project.' },
        { q: 'City or county?', a: 'City of Sarasota if the parcel is inside the city. Sarasota County if it is unincorporated. The mailing city is not the test.' },
        { q: 'Is an HOA approval the permit?', a: 'No. An association can require a review of a visible deck. The building permit, when one is required, is still the city or the county.' },
        { q: 'What does the vapor barrier do?', a: 'It limits moisture rising through the slab. On a wet coastal lot it has to stay continuous. Tears are taped before the pour.' },
        { q: 'Can you pour a monolithic slab on the key?', a: 'Only when the drawing and the water allow it. Some lots need a different section or a day of dewatering. The fastest section is not the one we form if the drawing says otherwise.' },
        { q: 'How do you handle a storm on pour day?', a: 'If the hole floods or lightning stops the truck, the joint is a written decision. We do not bury a weak seam and call it one pour.' },
        { q: 'When can we walk on a new lanai?', a: 'After the cure time in the proposal. A grill and furniture are not the next-day load. Vehicle traffic on a driveway is later still.' },
        { q: 'Do you cut control joints?', a: 'Yes, on the layout in the proposal, while the slab will still crack at the joint. A coating later has to respect those joints.' },
        { q: 'What is the notice of commencement?', a: 'On a direct contract over $5,000 it is recorded and a copy is filed before the first inspection. You sign it. We record and file the copy.' },
        { q: 'Which code edition applies?', a: 'The Florida Building Code edition in effect on the permit application date.' },
        { q: 'What warranty covers the work?', a: 'Two years on workmanship under CGC1542451. A pool-shell leak or a plumbing leak under the slab is a different scope.' },
        { q: 'Can the pour be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
    ],
    related: [
        { label: 'Concrete and foundations', to: '/services/concrete-foundations/' },
        { label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/' },
        { label: 'Concrete in Tampa', to: '/services/concrete-foundations/tampa/' },
        { label: 'Driveway cost', to: '/guides/driveway-cost-florida/' },
        { label: 'Painters in Sarasota', to: '/services/painting/sarasota/' },
        { label: 'Home additions', to: '/services/home-additions/' },
    ],
};
