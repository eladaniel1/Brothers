import { DBPR, FEMA_MSC, S720, byline } from '../batch5/sources.js';
import { paverPatioPrices } from '../marketPrices.js';
import { CHECKED, PINELLAS_GUIDE, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: PINELLAS_GUIDE, label: 'Pinellas County, permitting guide' },
    { href: S720, label: 'Florida Statutes section 720.3035, association design review' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const paverPatioCostPage = {
    path: '/guides/paver-patio-cost-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Paver Patio Cost in Tampa Bay & Sarasota',
    metaTitle: 'Paver Patio Cost in Florida: Price per Square Foot (2026)',
    metaDescription: 'Paver patios in Florida average $16 per square foot installed in published prices, and $15 to $25 in Tampa. See totals by size and what adds cost.',
    serviceType: 'Paver patio installation',
    serviceName: 'Driveways',
    defaultCity: 'Sarasota County',
    image: '/images/stock/herringbone-pavers.webp',
    imageAlt: 'Herringbone pattern of gray concrete pavers seen from above',
    photo: '/images/stock/interlocking-pavers.webp',
    photoAlt: 'Close view of light gray interlocking concrete pavers with open joints',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Paver patio cost' },
    ],
    hero: 'The price per square foot, the total for common patio sizes, and the work under the pavers that a low quote can leave out.',
    byline,
    bylineNote,
    answerHeading: 'How much does a paver patio cost in Florida?',
    answer: 'A paver patio in Florida averages $16 per square foot installed in published prices, with a range of $10 to $25. In Tampa, concrete and brick pavers run $15 to $25 per square foot. A 300 square foot patio is about $4,800 at the state average. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$16 / sq ft', label: 'Published Florida average, installed' },
        { num: '$15–$25 / sq ft', label: 'Published Tampa range, installed' },
        { num: '$3,000–$7,500', label: 'Published Florida range for 300 square feet' },
    ],
    sections: [
        paverPatioPrices,
        {
            h2: 'Paver patio cost by size',
            blocks: [
                { p: 'These totals multiply the published Florida prices by the size of the patio. They are a way to check a quote. They do not include drainage work, walls, steps or difficult access.' },
                {
                    table: {
                        caption: 'Paver patio totals at published Florida prices',
                        columns: ['Patio size', 'At $10 per sq ft', 'At $16 average', 'At $25 per sq ft'],
                        rows: [
                            ['10 by 10 feet (100 sq ft)', '$1,000', '$1,600', '$2,500'],
                            ['12 by 16 feet (192 sq ft)', '$1,920', '$3,072', '$4,800'],
                            ['15 by 20 feet (300 sq ft)', '$3,000', '$4,800', '$7,500'],
                            ['20 by 20 feet (400 sq ft)', '$4,000', '$6,400', '$10,000'],
                            ['20 by 30 feet (600 sq ft)', '$6,000', '$9,600', '$15,000'],
                        ],
                    },
                },
                { p: 'Small patios often cost more per square foot than the table shows. The crew, the delivery and the compactor cost about the same for 100 square feet as for 300.' },
            ],
        },
        {
            h2: 'What you are paying for under the pavers',
            blocks: [
                { p: 'The paver is often less than half the price. The rest is the work that keeps it flat.' },
                {
                    table: {
                        caption: 'Published Florida prices for each part of a paver patio',
                        columns: ['Part', 'Per square foot', 'Why it matters'],
                        rows: [
                            ['Concrete pavers', '$3 to $8', 'Thickness, color and shape'],
                            ['Base rock and bedding sand', '$2 to $5', 'Carries the weight and stops settling'],
                            ['Installation labor', '$4 to $9', 'Laying, cutting and compacting'],
                            ['Digging and hauling away', '$1 to $5', 'Removes grass, roots and loose soil'],
                            ['Edge restraint and joint sand', '$0.50 to $2', 'Keeps the outside rows from spreading'],
                            ['Sealing, optional', '$1 to $2.50', 'Deepens color and has to be repeated'],
                        ],
                    },
                },
                { p: 'The same guide adds $2 to $8 per square foot for soft, sandy or wet ground, and $2 to $6 for detailed patterns. Sandy soil and a high water table are normal here, so ask how deep the base will be and how it will be compacted.' },
                { p: 'Taking out an old patio is extra. Angi lists $3 to $5 per square foot to remove pavers in Tampa and $3 to $8 to remove concrete.' },
            ],
        },
        {
            h2: 'Drainage, permits and HOA rules',
            blocks: [
                { p: 'A patio has to send water away from the house and not onto the neighbor. On a flat lot that can mean a channel drain or a dry well, and Angi lists added drainage in Tampa at $500 to $2,000. If water already stands near the back door, fix that before the pavers go down.' },
                { p: ['Rules for patios differ by city and county. ', { t: 'Pinellas County', href: PINELLAS_GUIDE }, ', for example, includes patios, slabs and paving in its zoning review. Many places also limit how much of a lot can be covered by hard surfaces, and an easement or a septic drain field can rule out part of the yard. Adding a roof, a screen cage, gas or lighting brings in building permits.'] },
                { p: ['In a community with an association, the paver color and the layout may need approval first, under rules covered by ', { t: 'section 720.3035', href: S720 }, '. If the home is in a flood zone, check the ', { t: 'FEMA map', href: FEMA_MSC }, ' before raising the yard.'] },
            ],
        },
        {
            h2: 'How to compare paver quotes',
            blocks: [
                { p: 'Two quotes for the same patio can be thousands of dollars apart because of what is under it. Ask each company to write down:' },
                {
                    table: {
                        caption: 'What a paver patio quote should say',
                        columns: ['Ask for', 'Why'],
                        rows: [
                            ['Base depth and material', 'A thin base is the easiest place to cut the price'],
                            ['Compaction in layers', 'Rock dumped and rolled once will settle'],
                            ['Paver brand and thickness', 'So you compare the same product'],
                            ['Edge restraint', 'Without it the outer rows drift'],
                            ['Slope and where water goes', 'It should leave the house, on paper, before work starts'],
                            ['Removal and disposal', 'Old concrete, roots and soil are heavy'],
                        ],
                    },
                },
                { p: ['Brothers Remodelers plans the base, the drainage and any screen cage together, with a two-year workmanship warranty. See ', { t: 'paver patios and pool decks', to: '/services/driveways/paver-patios/' }, '. For a surface that carries cars, use the ', { t: 'driveway cost guide', to: '/guides/driveway-cost-florida/' }, ', because the base is deeper.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a paver price for your yard',
    quoteText: 'Tell us the city, the rough size, and whether there is a pool or an old slab. We check the grade and the drainage, then send a line-item proposal.',
    cta: 'Request a paver patio estimate',
    faqs: [
        { q: 'How much does a paver patio cost per square foot in Florida?', a: 'Published Florida prices run $10 to $25 per square foot installed, with an average of $16. Angi lists $15 to $25 in Tampa.' },
        { q: 'How much does a 20 by 20 paver patio cost?', a: 'At published Florida prices, 400 square feet works out to $4,000 to $10,000, or about $6,400 at the state average.' },
        { q: 'Are pavers cheaper than concrete?', a: 'Not at first. Angi lists concrete patios in Tampa at $10 to $18 per square foot and pavers at $15 to $25. Pavers can be lifted and reset when one spot sinks.' },
        { q: 'Why is one paver quote so much lower?', a: 'Usually the base. Less digging, less rock and less compaction are hard to see on the day the job is finished and easy to see a year later.' },
        { q: 'Can pavers go over an old concrete patio?', a: 'Sometimes, with thin pavers, if the slab is sound and slopes the right way. The added height has to clear the door and stay below the house wall finish.' },
        { q: 'How much does a paver pool deck cost?', a: 'A Sarasota company lists $5,000 to $15,000 for a paver pool deck or driveway. Coping, drains and work around a screen cage add to it.' },
        { q: 'Do I need a permit for a paver patio?', a: 'It depends on the city or county. Some review patios for zoning and drainage. A roof, screen cage, gas line or lighting usually needs a building permit.' },
        { q: 'Can I finance a paver patio?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Paver patios and pool decks', to: '/services/driveways/paver-patios/' },
        { label: 'Driveway cost', to: '/guides/driveway-cost-florida/' },
        { label: 'Pool cage cost', to: '/guides/pool-cage-cost-florida/' },
        { label: 'Inground pool cost', to: '/guides/inground-pool-cost-florida/' },
        { label: 'Outdoor kitchens', to: '/services/outdoor-kitchens/' },
        { label: 'Remodeling costs in Tampa Bay', to: '/guides/remodeling-cost-tampa-bay/' },
    ],
};
