import { HILLS_EXEMPT, bylineNote, notOurPrice } from '../batch10/sources.js';
import { DBPR, S553_79, S720, byline } from '../batch5/sources.js';
import { outdoorKitchenPrices } from '../marketPrices.js';
import { CHECKED, PINELLAS_PERMITS } from './sources.js';

const sources = [
    { href: PINELLAS_PERMITS, label: 'Pinellas County, residential permits' },
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: S720, label: 'Florida Statutes section 720.3035, association design review' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const outdoorKitchenCostPage = {
    path: '/guides/outdoor-kitchen-cost-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Outdoor Kitchen Cost in Tampa Bay & Sarasota',
    metaTitle: 'Outdoor Kitchen Cost in Florida (2026 Market Prices)',
    metaDescription: 'Outdoor kitchens average $16,425 in published prices, and most run $6,310 to $26,903. See costs by size and by part, and what holds up in Florida.',
    serviceType: 'Outdoor kitchen construction',
    serviceName: 'Outdoor kitchen',
    defaultCity: 'Hillsborough County',
    image: '/images/stock/brick-patio.webp',
    imageAlt: 'Covered tile patio with a standing grill and chimney',
    photo: '/images/service-outdoor-living.webp',
    photoAlt: 'Pool and covered outdoor living area lit up in the evening',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Outdoor kitchen cost' },
    ],
    hero: 'What a grill island, a full outdoor kitchen and a covered one cost, part by part, and where Florida weather changes the choice.',
    byline,
    bylineNote,
    answerHeading: 'How much does an outdoor kitchen cost?',
    answer: 'An outdoor kitchen averages $16,425 in published national prices, and most cost $6,310 to $26,903. A small grill island runs $4,000 to $10,000. A large kitchen with a bar and several appliances runs $20,000 to $50,000 or more. We found no independent Tampa Bay average. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$16,425', label: 'Published national average' },
        { num: '$4,000–$10,000', label: 'Small grill island, national' },
        { num: '$20,000–$50,000+', label: 'Large kitchen with a bar, national' },
    ],
    sections: [
        outdoorKitchenPrices,
        {
            h2: 'What each part costs',
            blocks: [
                { p: 'The grill gets the attention, but the counter, the utilities and the labor make up most of the bill. These are national figures from Angi and HomeGuide.' },
                {
                    table: {
                        caption: 'Published national prices for the parts of an outdoor kitchen',
                        columns: ['Part', 'Published price', 'Worth knowing'],
                        rows: [
                            ['Grill', '$1,500 to $7,500', 'Choose it first, because the cabinet is cut to fit'],
                            ['Cabinets', '$2,000 to $8,000', 'Masonry, marine-grade polymer or stainless steel'],
                            ['Countertop', '$1,000 to $5,000', 'Dark stone gets very hot in the sun'],
                            ['Outdoor refrigerator', '$675 to $2,500', 'Must be rated for outdoor use'],
                            ['Sink', '$330 to $1,300', 'The drain often costs more than the sink'],
                            ['Range hood', '$650 to $2,100', 'Usually needed under a solid cover'],
                            ['Gas line, per foot', '$12 to $25', 'Distance from the meter or tank sets the total'],
                            ['Electrical', '$800 to $3,000', 'Outlets, lights and a fan'],
                            ['Labor', '$3,000 to $10,000', 'More when the slab has to be cut'],
                        ],
                    },
                },
                { p: 'Appliances are where quotes differ most. Ask whether the grill, the refrigerator and the hood are included, and by which model number.' },
            ],
        },
        {
            h2: 'Three ways to spend less without regretting it',
            blocks: [
                { p: 'Put the kitchen close to the house. Gas, water and power all cost more by the foot, and the far corner of the yard can add a trench through a finished patio.' },
                { p: 'Skip the sink at first. If the indoor kitchen is a few steps away, many people use an outdoor sink less than they expected. Have the water and drain lines stubbed in while the work is open, and add the sink later.' },
                { p: 'Build the counter longer and buy fewer appliances. Space to set down a tray gets used every time. A side burner and a warming drawer often do not.' },
            ],
        },
        {
            h2: 'What holds up in Florida',
            blocks: [
                {
                    table: {
                        caption: 'Outdoor kitchen materials on the Gulf Coast',
                        columns: ['Part', 'Holds up', 'Avoid'],
                        rows: [
                            ['Cabinet boxes', 'Concrete block, marine-grade polymer', 'Particleboard and indoor plywood boxes'],
                            ['Doors and drawers', '316 stainless steel near salt water', 'Lower-grade steel close to the Gulf'],
                            ['Countertop', 'Granite, porcelain slab, sealed concrete', 'Indoor quartz, which can discolor in the sun'],
                            ['Finish', 'Stucco, tile or stone on masonry', 'Wood framing close to the grill'],
                            ['Fasteners', 'Stainless steel', 'Plain or lightly plated screws'],
                        ],
                    },
                },
                { p: 'Cover matters as well. A roof keeps the afternoon rain off the food and makes the refrigerator last longer. It also traps smoke, so a solid cover over a grill usually needs a hood and safe clearances above the flame. Follow the clearances in the grill manual, because they override the drawing.' },
                { p: ['If you need the cover too, price it separately. Our ', { t: 'pergola cost guide', to: '/guides/pergola-cost-florida/' }, ' and ', { t: 'pool cage cost guide', to: '/guides/pool-cage-cost-florida/' }, ' show what each structure adds.'] },
            ],
        },
        {
            h2: 'Permits, HOA approval and quotes',
            blocks: [
                { p: ['A grill on wheels does not need a permit. A new gas line, a new circuit or a sink normally does. ', { t: 'Pinellas County', href: PINELLAS_PERMITS }, ', for example, issues trade permits for electrical, plumbing and gas work, including new or extended gas systems. A new roof over the kitchen is a structure and is reviewed as one.'] },
                { p: ['An association may review the size, the color and the place under ', { t: 'section 720.3035', href: S720 }, '. Get that approval before you order anything. Condo balconies are different, and many associations do not allow grills on them.'] },
                { p: ['Ask for the base, the cabinets, the counter, each appliance and each utility on its own line. Brothers Remodelers coordinates the masonry and the licensed gas, plumbing and electrical trades under one contract, with a two-year workmanship warranty. See ', { t: 'outdoor kitchens', to: '/services/outdoor-kitchens/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get an outdoor kitchen price',
    quoteText: 'Tell us the city, the length you have in mind, and whether there is gas and a cover already. We check the utilities, then send a line-item proposal.',
    cta: 'Request an outdoor kitchen estimate',
    faqs: [
        { q: 'How much does a small outdoor kitchen cost?', a: 'Angi lists $4,000 to $10,000 nationally for a small grill island with little storage. A do-it-yourself island kit runs $1,500 to $6,000 before the grill is connected.' },
        { q: 'How much does a 10 by 10 outdoor kitchen cost?', a: 'Fixr lists $4,000 to $13,000 for 100 square feet, with an average of $7,500. Its figures are older, from February 2025.' },
        { q: 'How much does a covered outdoor kitchen cost?', a: 'Add the cover to the kitchen. HomeGuide lists $10,000 to $22,500 for a covered patio and $1,450 to $5,750 for a pergola kit.' },
        { q: 'How much does it cost to run a gas line outside?', a: 'HomeGuide lists $12 to $25 per foot, and more on harder jobs. A propane tank can avoid a long run if there is a legal place for it.' },
        { q: 'Do you need a permit for an outdoor kitchen in Florida?', a: 'Usually, because it adds gas, electrical or plumbing work. The city or county where the house sits issues it.' },
        { q: 'Can I put an outdoor kitchen under my lanai?', a: 'Often. The grill needs clearance from the screen, the ceiling and the wall, and a solid ceiling usually needs a hood.' },
        { q: 'Does an outdoor kitchen add value?', a: 'It can help a house sell here, but do not count on getting the full cost back. Build it for how you live.' },
        { q: 'Can I finance an outdoor kitchen?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Outdoor kitchens', to: '/services/outdoor-kitchens/' },
        { label: 'Outdoor kitchens in Sarasota', to: '/services/outdoor-kitchens/sarasota/' },
        { label: 'Pergola cost', to: '/guides/pergola-cost-florida/' },
        { label: 'Paver patio cost', to: '/guides/paver-patio-cost-florida/' },
        { label: 'Pool cage cost', to: '/guides/pool-cage-cost-florida/' },
        { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
    ],
};
