import { bylineNote, notOurPrice } from '../batch10/sources.js';
import { PINELLAS_ADU, TAMPA_ADU, TAMPA_ADU_GUIDE } from '../batch3/sources.js';
import { DBPR, FEMA_MSC, S553_79, byline } from '../batch5/sources.js';
import { aduPrices } from '../marketPrices.js';
import { CHECKED, CVV_ADU, SARASOTA_CITY_ADU, SARASOTA_IMPACT_FEES, SARASOTA_ZONING_FAQ, STPETE_ADU } from './sources.js';

const sources = [
    { href: CVV_ADU, label: 'Cost vs. Value, accessory dwelling unit project description' },
    { href: TAMPA_ADU, label: 'City of Tampa, accessory dwelling units' },
    { href: TAMPA_ADU_GUIDE, label: 'City of Tampa, ADU general standards' },
    { href: STPETE_ADU, label: 'City of St. Petersburg, accessory dwelling units' },
    { href: PINELLAS_ADU, label: 'Pinellas County, accessory dwelling unit update (September 2024)' },
    { href: SARASOTA_ZONING_FAQ, label: 'Sarasota County, zoning FAQ (updated February 3, 2026)' },
    { href: SARASOTA_CITY_ADU, label: 'City of Sarasota, guide to accessory dwelling units (April 2022)' },
    { href: SARASOTA_IMPACT_FEES, label: 'Sarasota County, impact fee FAQ' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const aduCostPage = {
    path: '/guides/adu-cost-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'ADU Cost in Tampa Bay & Sarasota',
    metaTitle: 'ADU Cost in Florida: Tampa & Sarasota Prices (2026)',
    metaDescription: 'A one-bedroom ADU is listed at $160,428 in Sarasota, and a 600 square foot unit in Tampa at $88,000 to $210,000. Compare types and local size limits.',
    serviceType: 'Accessory dwelling unit construction',
    serviceName: 'Accessory dwelling unit',
    defaultCity: 'Hillsborough County',
    image: '/images/palm-entry.webp',
    imageAlt: 'White wood cottage with a front porch, steps and palms',
    photo: '/images/palm-cottage.webp',
    photoAlt: 'Small cottage with a tiled roof among palms',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'ADU cost' },
    ],
    hero: 'What a backyard cottage, an attached unit or a converted garage costs, and the size limit in your city before you design one.',
    byline,
    bylineNote,
    answerHeading: 'How much does it cost to build an ADU in Florida?',
    answer: 'A 660 square foot, one-bedroom ADU is listed at $160,428 in Sarasota in the 2025 Cost vs. Value Report. In Tampa, one cost guide puts a detached 600 square foot unit at $88,000 to $210,000. Nationally, ADUs run $100 to $300 per square foot. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$160,428', label: 'One-bedroom ADU, Sarasota, Cost vs. Value 2025' },
        { num: '$88,000–$210,000', label: 'Detached, 600 square feet, Tampa' },
        { num: '$100–$300 / sq ft', label: 'Published national range' },
    ],
    sections: [
        aduPrices,
        {
            h2: 'ADU cost by type',
            blocks: [
                { p: 'Using walls and a roof you already have is usually the cheapest way in. A new cottage costs more, but it leaves your house alone while it is built.' },
                {
                    table: {
                        caption: 'Published national ADU prices by type',
                        columns: ['Type', 'Per square foot', '600 square feet', 'Good fit when'],
                        rows: [
                            ['Garage conversion', '$50 to $200', '$30,000 to $120,000', 'The floor is above flood level and you can give up the parking'],
                            ['Prefab or modular', '$80 to $160', '$50,000 to $100,000', 'A crane or truck can reach the yard, and the unit is approved for Florida'],
                            ['Attached to the house', '$125 to $225', '$75,000 to $135,000', 'The lot is narrow and the house has a good wall to join'],
                            ['Detached cottage', '$150 to $250', '$90,000 to $150,000', 'You want privacy and have room for the setbacks'],
                            ['Above a garage', '$200 to $500 or more', '$120,000 to $300,000', 'The yard is full and the garage can carry a second floor'],
                        ],
                    },
                },
                { p: ['These are HomeGuide figures. The garage total is our multiplication of its per-foot price. The Sarasota and Tampa prices above run higher than some of these, so trust the local number first. For a garage, see the ', { t: 'garage conversion cost guide', to: '/guides/garage-conversion-cost-florida/' }, '.'] },
            ],
        },
        {
            h2: 'How big an ADU can be, city by city',
            blocks: [
                { p: 'Check this before you pay for a plan. The limit follows the lot, not the mailing address, and many lots do not qualify at all.' },
                {
                    table: {
                        caption: 'Published ADU size limits in Tampa Bay and Sarasota',
                        columns: ['Where the lot is', 'Largest size', 'Also check'],
                        rows: [
                            ['City of Tampa', '950 square feet', 'Allowed only in mapped areas. One parking space, and the owner must live on the property'],
                            ['City of St. Petersburg', '800 square feet, or 67% of the house if that is less', 'Minimum lot size depends on zoning. No short-term rentals'],
                            ['Unincorporated Pinellas', '1,000 square feet, or 750 in flood and coastal storm areas', 'One parking space if it is over 750 square feet'],
                            ['Unincorporated Sarasota County', '750 square feet in RE and RSF zoning', 'Not allowed on the barrier islands or in cluster subdivisions'],
                            ['City of Sarasota', '650 square feet', 'The city guide dates from 2022, so confirm it with the zoning office'],
                        ],
                    },
                },
                { p: ['Other cities and counties set their own rules. An association can be stricter than any of them. Our page on ', { t: 'ADUs in Tampa', to: '/services/accessory-dwelling-units/tampa/' }, ' covers the mapped areas.'] },
            ],
        },
        {
            h2: 'Costs outside the building',
            blocks: [
                { p: 'The price per square foot is for the unit itself. A second home also needs its own way in, its own services and its own paperwork.' },
                {
                    table: {
                        caption: 'ADU costs that are easy to leave out',
                        columns: ['Item', 'Published national price', 'What changes it here'],
                        rows: [
                            ['Plans', '$1,200 to $5,000', 'Florida wind engineering has to be part of the drawings'],
                            ['Survey', '$400 to $1,800', 'Needed to prove the setbacks'],
                            ['Grading and leveling', '$1,000 to $5,000', 'Low lots may need fill and a drainage plan'],
                            ['Building permit', '$500 to $2,000', 'Fees differ by city and grow with the value of the work'],
                            ['Water, sewer and power', 'No dependable figure', 'Distance to the house, septic capacity and panel size'],
                            ['Impact fees', 'No dependable figure', 'Set by each county or city'],
                        ],
                    },
                },
                { p: ['Ask about impact fees early. ', { t: 'Sarasota County', href: SARASOTA_IMPACT_FEES }, ' bases its residential fees on the air-conditioned square footage of each unit and wants them paid before the certificate of occupancy.'] },
                { p: ['In a flood zone the floor may have to be raised, and that changes the foundation, the stairs and the price. Look up the lot on the ', { t: 'FEMA flood map', href: FEMA_MSC }, ' first.'] },
            ],
        },
        {
            h2: 'What the money gets you back',
            blocks: [
                { p: 'The 2025 Cost vs. Value Report puts the resale value of the Sarasota unit at $60,043. That is a little over a third of what it cost. An ADU makes more sense as a home for family or as a long-term rental than as a quick way to raise the sale price.' },
                { p: 'If you plan on rent, check the rental rules before you do the math. St. Petersburg requires stays of 30 days or more in residential districts, with narrow exceptions, so a weekly vacation rental is not a safe plan there.' },
                { p: ['Every ADU needs a building permit, plus electrical, plumbing and cooling work under it. Ask each contractor to price the unit, the site work and the utility connections on separate lines. Brothers Remodelers checks the zoning first, then runs the drawings, permit and trades under one contract with a two-year workmanship warranty. See ', { t: 'accessory dwelling units', to: '/services/accessory-dwelling-units/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get an ADU price for your lot',
    quoteText: 'Tell us the address, the size you want, and who will live there. We check the zoning and flood map, then send a line-item proposal.',
    cta: 'Request an ADU estimate',
    faqs: [
        { q: 'How much does a 600 square foot ADU cost?', a: 'One 2026 cost guide lists $88,000 to $210,000 in Tampa, with a middle figure of $134,000. HomeGuide lists $60,000 to $180,000 nationally.' },
        { q: 'How much does an ADU cost per square foot in Florida?', a: 'The Sarasota project in the 2025 Cost vs. Value Report works out to about $243 per square foot. The published national range is $100 to $300.' },
        { q: 'What is the cheapest way to build an ADU?', a: 'Converting a garage usually costs least, if zoning allows it and the floor is above flood level. HomeGuide lists $50 to $200 per square foot nationally.' },
        { q: 'Can I build an ADU on any lot in Tampa?', a: 'No. The city allows them only in mapped areas. Elsewhere in the city, a unit for a family member may be possible under separate rules.' },
        { q: 'Can I rent out an ADU in Florida?', a: 'Often, but the rules are local. Some places require the owner to live on the property, and St. Petersburg does not allow short-term rentals.' },
        { q: 'Does an ADU need its own electric meter?', a: 'It depends on the city and the utility. Tampa’s guide says a separate utility meter is permitted. Ask your utility what a new service would cost.' },
        { q: 'Does an ADU raise property taxes?', a: 'New living space is normally assessed. Ask the county property appraiser how it would affect your bill and your homestead exemption.' },
        { q: 'Can I finance an ADU?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Accessory dwelling units', to: '/services/accessory-dwelling-units/' },
        { label: 'ADUs in Tampa', to: '/services/accessory-dwelling-units/tampa/' },
        { label: 'In-law suites', to: '/services/accessory-dwelling-units/in-law-suites/' },
        { label: 'Garage conversion cost', to: '/guides/garage-conversion-cost-florida/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
        { label: 'Second-story addition cost', to: '/guides/second-story-addition-cost-florida/' },
    ],
};
