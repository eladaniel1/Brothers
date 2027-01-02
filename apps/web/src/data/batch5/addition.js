import { CVV_BATH_ADD, CVV_SUITE, DBPR, FEMA_MSC, S553_79, S713, byline } from './sources.js';
import { PRICES_CHECKED, additionPrices } from '../marketPrices.js';

const sources = [
    { href: CVV_SUITE, label: 'Cost vs. Value, midrange primary suite addition, project description (June 20, 2025)' },
    { href: CVV_BATH_ADD, label: 'Cost vs. Value, midrange bathroom addition, project description' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: S713, label: 'Florida Statutes section 713.135, notice of commencement' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const additionCostPage = {
    path: '/guides/home-addition-cost-florida/',
    kind: 'guide',
    date: PRICES_CHECKED,
    h1: 'Home Addition Cost in Tampa Bay & Sarasota',
    metaTitle: 'Home Addition Cost in Tampa & Sarasota | Brothers Remodelers',
    metaDescription: 'Home additions in Tampa run $120 to $250 per square foot in published prices. See costs for a primary suite, a bathroom and a second story.',
    serviceType: 'Home addition',
    serviceName: 'Home Additions',
    defaultCity: 'Hillsborough County',
    image: '/images/service-additions.webp',
    imageAlt: 'House addition framing against an existing wall',
    photo: '/images/concrete-footing.webp',
    photoAlt: 'Concrete placed in a footing, the start of an addition foundation',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Home addition cost' },
    ],
    hero: 'Published prices for a ground-floor room, a primary suite, a bathroom and a second story, and the local rules that change them.',
    byline,
    bylineNote: 'The prices on this page are published market figures, with the source, area and date beside each one. They are not a Brothers Remodelers quote.',
    answerHeading: 'How much does a home addition cost in Tampa Bay?',
    answer: 'A ground-floor home addition in Tampa runs $120 to $250 per square foot in published prices, or $48,000 to $100,000 for 400 square feet. A second story runs $250 to $400 or more per square foot. In Sarasota, a midrange primary suite is listed at $165,185. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$120–$250 / sq ft', label: 'Published Tampa range for a ground-floor addition' },
        { num: '$250–$400+ / sq ft', label: 'Published Tampa range for a second story' },
        { num: '$165,185', label: 'Midrange primary suite, Sarasota, Cost vs. Value 2025' },
    ],
    sections: [
        additionPrices,
        {
            h2: 'What the published projects include',
            blocks: [
                { p: ['The $165,185 Sarasota suite is a 24 by 16 foot bedroom with a walk-in closet, a soaking tub, a separate tile shower and a double vanity. The ', { t: 'project description', href: CVV_SUITE }, ' puts it over a crawlspace. Most houses here sit on concrete slabs, so a local foundation will be priced differently.'] },
                { p: ['The $59,424 bathroom is a new 6 by 8 foot room with a fiberglass tub and shower, a toilet and a vanity. It is also ', { t: 'described over a crawlspace', href: CVV_BATH_ADD }, '. On a slab, the new drain lines run under concrete.'] },
                { p: 'The Tampa suite range is lower than the Sarasota figure. The two sources describe different sizes and finishes, so use them as the two ends of a conversation instead of averaging them.' },
            ],
        },
        {
            h2: 'Bump-out, new room or second story',
            blocks: [
                {
                    table: {
                        caption: 'Types of home addition compared',
                        columns: ['Addition', 'What it involves', 'What can stop it', 'Living at home during the work'],
                        rows: [
                            ['Bump-out', 'A few extra feet on one room, with its own foundation and roof tie-in', 'The side setback', 'Usually possible'],
                            ['New ground-floor room', 'A new slab, walls and roof beside the house', 'Lot coverage and easements', 'Usually possible'],
                            ['Primary suite', 'A new room plus plumbing for a bathroom', 'Septic or sewer capacity, setbacks', 'Usually possible'],
                            ['Second story', 'New floors and walls carried by the house below', 'The strength of the existing walls and foundation', 'Often means moving out for part of it'],
                        ],
                    },
                },
                { p: 'A small bump-out can cost more per square foot than a full room. It still needs an engineer, a foundation, a permit and a roof tie-in, spread over fewer square feet.' },
            ],
        },
        {
            h2: 'Local rules that change the price',
            blocks: [
                { p: 'Zoning sets how close to the lot lines you can build and how much of the lot you can cover. An HOA can be stricter. Start with a survey, because an easement or a side setback can rule out the room you sketched.' },
                { p: ['Flood zones matter as much. If the work costs enough compared with the value of the building, the whole house may have to meet current flood rules. Check the ', { t: 'FEMA flood map', href: FEMA_MSC }, ', then read our guide to the ', { t: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' }, '.'] },
                { p: 'The house has limits of its own. The electrical panel may be full, and the air conditioner may not have room for more space. Ask for both to be checked before the price is final.' },
            ],
        },
        {
            h2: 'Permits and how to compare quotes',
            blocks: [
                { p: 'Every addition needs a building permit from the city or county where the house sits. A Tampa mailing address can be in the city or in unincorporated Hillsborough County, and each has its own office.' },
                { p: 'Ask each contractor to list the foundation, the engineering, the windows, the cooling, the electrical work and the finishes on separate lines. Make sure each quote covers the same square footage. A low total often leaves one of those lines out.' },
                { p: ['Brothers Remodelers manages the design, the permit and the licensed trades under one contract, with a two-year workmanship warranty. See ', { t: 'home additions', to: '/services/home-additions/' }, ', or ', { t: 'in-law suites', to: '/services/accessory-dwelling-units/in-law-suites/' }, ' if the new space will have its own kitchen.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get an addition price for your lot',
    quoteText: 'Tell us the city and whether you want a bump-out, a new room or a second story. We check setbacks and the flood map, then send a line-item proposal.',
    cta: 'Request an addition estimate',
    faqs: [
        { q: 'How much does a home addition cost per square foot in Tampa?', a: 'Published prices run $120 to $250 per square foot on the ground floor and $250 to $400 or more for a second story.' },
        { q: 'How much does it cost to add a primary suite?', a: 'A Tampa guide lists $80,000 to $130,000. The 2025 Cost vs. Value Report lists $165,185 for a midrange suite in Sarasota and $339,565 for an upscale one.' },
        { q: 'How much does it cost to add a bathroom?', a: 'The 2025 Cost vs. Value Report lists $59,424 for a new 6 by 8 foot bathroom addition in Sarasota. Fitting a bathroom inside the existing house is a different job.' },
        { q: 'Is it cheaper to build up or out?', a: 'Out, in the published Tampa prices. Building up can still make sense when the lot has no room left.' },
        { q: 'Can any house take a second story?', a: 'No. An engineer has to confirm that the walls and foundation can carry it, or design the work to strengthen them.' },
        { q: 'Do I need a permit for a home addition in Florida?', a: 'Yes. Every addition changes the structure and needs a building permit, plus permits for plumbing, electrical and cooling work when they apply.' },
        { q: 'Does the FEMA 50 percent rule apply to an addition?', a: 'It can, if the house is in a flood zone. The local building official compares the cost of the work with the value of the building.' },
        { q: 'Can I finance a home addition?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        { q: 'Are these Brothers Remodelers prices?', a: 'No. They are published market prices with the source beside each one. Your price is the written proposal after we see the house.' },
    ],
    related: [
        { label: 'Home additions', to: '/services/home-additions/' },
        { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
        { label: 'Sunroom addition cost', to: '/guides/sunroom-lanai-addition-cost-florida/' },
        { label: 'In-law suites', to: '/services/accessory-dwelling-units/in-law-suites/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Remodeling costs in Tampa Bay', to: '/guides/remodeling-cost-tampa-bay/' },
    ],
};
