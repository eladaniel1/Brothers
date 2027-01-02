import { bylineNote, notOurPrice } from '../batch10/sources.js';
import { DBPR, byline } from '../batch5/sources.js';
import { poolResurfacingPrices } from '../marketPrices.js';
import { CHECKED, PINELLAS_PERMITS, S489_105 } from './sources.js';

const sources = [
    { href: S489_105, label: 'Florida Statutes section 489.105, contractor definitions' },
    { href: PINELLAS_PERMITS, label: 'Pinellas County, residential permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const poolResurfacingCostPage = {
    path: '/guides/pool-resurfacing-cost-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Pool Resurfacing Cost in Tampa Bay & Sarasota',
    metaTitle: 'Pool Resurfacing Cost in Tampa & Florida (2026 Prices)',
    metaDescription: 'Pool resurfacing in Tampa runs $4,000 to $10,000 in published prices. Compare plaster, quartz, pebble and tile by price and by how long each lasts.',
    serviceType: 'Pool resurfacing',
    serviceName: 'Pool resurfacing',
    defaultCity: 'Hillsborough County',
    image: '/images/pool-deck.webp',
    imageAlt: 'Backyard pool with a light interior finish, steps and a raised spa',
    photo: '/images/service-pools.webp',
    photoAlt: 'Blue pool beside a wood deck and a stone wall',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Pool resurfacing cost' },
    ],
    hero: 'What each pool finish costs, how long it lasts, and why an empty pool in Florida is not a do-it-yourself job.',
    byline,
    bylineNote,
    answerHeading: 'How much does it cost to resurface a pool in Tampa?',
    answer: 'Resurfacing a pool in Tampa runs $4,000 to $10,000 in published prices, with concrete or plaster at $5 to $7 per square foot. The national average is $11,000, and most jobs cost $6,000 to $15,000. Pebble and tile cost more and last longer. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$4,000–$10,000', label: 'Published Tampa range' },
        { num: '$5–$7 / sq ft', label: 'Concrete or plaster, Tampa' },
        { num: '$11,000', label: 'Published national average' },
    ],
    sections: [
        poolResurfacingPrices,
        {
            h2: 'Plaster, quartz, pebble or tile',
            blocks: [
                { p: 'The cheapest finish is not always the cheapest over time. Divide the price by the years it should last before you choose.' },
                {
                    table: {
                        caption: 'Pool finishes compared, with published national prices',
                        columns: ['Finish', 'Price per square foot', 'Published life', 'How it feels'],
                        rows: [
                            ['Paint', '$1 to $2', '5 to 7 years', 'Smooth, and it chalks as it ages'],
                            ['Plaster, also called marcite', '$6 to $8', '7 to 12 years', 'Smooth when new, rougher as it wears'],
                            ['Quartz plaster', '$7 to $10', '10 to 15 years', 'Smooth with a light texture'],
                            ['Pebble', '$7 to $15', '15 to 20 years or more', 'Textured underfoot'],
                            ['Tile', '$8 to $30 or more', 'The longest', 'Smooth, with grout lines'],
                        ],
                    },
                },
                { p: 'The prices and lifespans come from HomeGuide. Water chemistry matters as much as the material. Water that is out of balance can wear out new plaster in a few years, and Florida pools are open all year.' },
            ],
        },
        {
            h2: 'How to work out the size of your pool',
            blocks: [
                { p: 'Finishers price the inside surface, not the water surface. The walls and floor together are usually well over the length times the width.' },
                { p: 'For a rough number on a rectangular pool, add the floor area to the area of the four walls. A 15 by 30 foot pool that averages 5 feet deep has 450 square feet of floor and 450 square feet of wall, so about 900 in all. At the Tampa plaster rate of $5 to $7, that is $4,500 to $6,300 before tile, repairs or extras.' },
                { p: 'Steps, a bench and a spa add to it. This is also why some price tables online look too low. They multiply by the water surface and leave out the walls.' },
            ],
        },
        {
            h2: 'Do not drain it yourself',
            blocks: [
                { p: 'Much of the Gulf Coast has groundwater close to the surface. An empty pool is a hollow shell, and wet ground can push it up out of place. That can crack the shell, the plumbing and the deck, and it costs far more than a new finish.' },
                { p: 'A pool crew checks the water table and opens the relief plugs in the floor before the pool is empty. They also try not to leave it empty through heavy rain. Ask how each company handles this, and who is responsible if the shell moves.' },
                { p: ['Florida law treats the interior finish as licensed pool work. ', { t: 'Section 489.105', href: S489_105 }, ' lists interior finishes and refinishing, and draining a pool for repair, in the work of licensed pool contractors. Ask for the license number and look it up with the state.'] },
            ],
        },
        {
            h2: 'What else to fix while it is empty',
            blocks: [
                {
                    table: {
                        caption: 'Work that is easiest while the pool is drained',
                        columns: ['Item', 'Published price', 'Why now'],
                        rows: [
                            ['Waterline tile', '$15 to $20 per square foot for the tile, Tampa', 'The new finish has to meet it'],
                            ['Pool lights', 'About $625 each, national', 'Old fixtures and seals are easy to reach'],
                            ['Crack and leak repair', '$240 to $1,200, national', 'It has to be done before the finish'],
                            ['Drain covers', 'Ask for a price', 'Old covers may not meet the current safety standard'],
                            ['Deck resurfacing', '$500 to $3,000, Tampa', 'One mess instead of two'],
                        ],
                    },
                },
                { p: 'Draining, cleaning and refilling are often left out of the first price. Angi puts them at $425 to $475 nationally, and HomeGuide lists $600 to $650 for draining and cleaning. Ask whether your quote includes the water and the first chemicals.' },
            ],
        },
        {
            h2: 'When it is time, and how to compare quotes',
            blocks: [
                { p: 'Rough walls that scrape feet, plaster that flakes, stains that brushing will not move and gray patches are the usual signs. Falling water is a different problem. Have a leak found and fixed before you pay for a finish.' },
                { p: ['Permit rules for resurfacing vary, and the ', { t: 'Pinellas County permit page', href: PINELLAS_PERMITS }, ' does not mention it by name. Call the building department for your address before work starts. New lights or plumbing usually need a trade permit.'] },
                { p: ['A clear quote names the finish and its maker, says whether the old plaster is chipped out or covered, and lists tile, repairs, water and start-up separately. The job itself usually takes five to seven days, according to Angi. A licensed pool contractor does the finish. Brothers Remodelers coordinates it with the ', { t: 'deck and coping', to: '/services/pools/' }, ' under one contract.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a price for your pool',
    quoteText: 'Tell us the city, the size and depth of the pool, and what the surface looks like now. Photos help. We visit, then send a line-item proposal.',
    cta: 'Request a pool estimate',
    faqs: [
        { q: 'How much does it cost to resurface a 15 by 30 pool?', a: 'With about 900 square feet of walls and floor, plaster at the published Tampa rate is $4,500 to $6,300. Tile, repairs and a better finish add to that.' },
        { q: 'How much does pebble resurfacing cost?', a: 'HomeGuide lists $7 to $15 per square foot nationally, so about $6,300 to $13,500 for 900 square feet of surface.' },
        { q: 'How often should a pool be resurfaced in Florida?', a: 'HomeGuide says every 7 to 15 years, depending on the finish. Year-round use and poor water balance move it toward the short end.' },
        { q: 'How long does pool resurfacing take?', a: 'Usually five to seven days, according to Angi, and longer in wet weather. Filling and balancing the water comes after that.' },
        { q: 'Can I just paint the pool?', a: 'Paint is the cheapest finish at $1 to $2 per square foot, but it needs redoing sooner. It can also mean more preparation if you want plaster later.' },
        { q: 'Can I resurface a pool myself?', a: 'We do not advise it. Draining a pool over high groundwater can lift the shell, and plaster has to be finished quickly by a trained crew.' },
        { q: 'Is it cheaper to resurface or replace a pool?', a: 'Resurfacing costs far less, if the shell is sound. A pool with a moving shell or major cracks needs an engineer before a new finish.' },
        { q: 'Can I finance pool resurfacing?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Pools', to: '/services/pools/' },
        { label: 'Inground pool cost', to: '/guides/inground-pool-cost-florida/' },
        { label: 'Pool cage cost', to: '/guides/pool-cage-cost-florida/' },
        { label: 'Paver patios and pool decks', to: '/services/driveways/paver-patios/' },
        { label: 'Paver patio cost', to: '/guides/paver-patio-cost-florida/' },
        { label: 'Outdoor kitchen cost', to: '/guides/outdoor-kitchen-cost-florida/' },
    ],
};
