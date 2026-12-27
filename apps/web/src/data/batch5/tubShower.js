import { CVV, DBPR, S553_79, byline } from './sources.js';
import { TAMPA_INSPECT } from '../batch4/sources.js';
import { PRICES_CHECKED, tubShowerPrices } from '../marketPrices.js';

const sources = [
    { href: CVV, label: '2025 Cost vs. Value Report, Sarasota, universal-design bathroom' },
    { href: TAMPA_INSPECT, label: 'City of Tampa residential inspection list' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const tubShowerCostPage = {
    path: '/guides/tub-to-shower-conversion-cost-florida/',
    kind: 'guide',
    date: PRICES_CHECKED,
    h1: 'Tub to Shower Conversion Cost in Tampa Bay & Sarasota',
    metaTitle: 'Tub to Shower Conversion Cost, Tampa Bay | Brothers Remodelers',
    metaDescription: 'A tub to shower conversion in Tampa Bay runs $4,500 to $12,000 in published prices. See what a new base, a moved drain and custom tile change.',
    serviceType: 'Tub to shower conversion',
    serviceName: 'Bathroom Remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/walk-in-shower.webp',
    imageAlt: 'A tiled walk-in shower with a curb and a glass panel',
    photo: '/images/project-bath.webp',
    photoAlt: 'Bright bathroom with a freestanding tub and a vanity',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Tub to shower conversion cost' },
    ],
    hero: 'What it costs to take out a bathtub and put in a shower, from a ready-made base to custom tile with no curb.',
    byline,
    bylineNote: 'The prices on this page are published market figures, with the source, area and date beside each one. They are not a Brothers Remodelers quote.',
    answerHeading: 'How much does a tub to shower conversion cost in Tampa Bay?',
    answer: 'A standard tub to shower conversion in Tampa Bay runs $4,500 to $12,000 in published prices. A basic one starts near $3,500, and custom tile can reach $18,000 or more. Keeping the drain where it is saves the most. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$4,500–$12,000', label: 'Published Tampa Bay range for a standard conversion' },
        { num: '$3,500', label: 'Published starting price for a budget conversion' },
        { num: '$18,000+', label: 'Published high end for a premium conversion' },
    ],
    sections: [
        tubShowerPrices,
        {
            h2: 'What you get at each level',
            blocks: [
                {
                    table: {
                        caption: 'Types of tub to shower conversion compared',
                        columns: ['Conversion', 'Drain', 'Walls and floor', 'What to know'],
                        rows: [
                            ['Ready-made base and wall panels', 'Usually stays in place', 'Acrylic or similar panels', 'The fastest and simplest option'],
                            ['Tiled shower with a curb', 'May move to the center', 'Waterproof membrane, then tile', 'More labor and drying time'],
                            ['Shower with no curb', 'Often a long drain at one side', 'Recessed or sloped floor, membrane, then tile', 'The slab may have to be cut'],
                        ],
                    },
                },
                { p: ['A full accessible bathroom is a bigger project. The 2025 Cost vs. Value Report lists ', { t: '$41,630 in Sarasota', href: CVV }, ' for one with a shower you can roll into, and that covers the whole room.'] },
            ],
        },
        {
            h2: 'Why the drain matters so much here',
            blocks: [
                { p: 'Most houses in Tampa Bay and Sarasota sit on a concrete slab, so the drain pipe is under the floor. If the new shower can use the tub drain, the concrete stays closed. If the drain moves, a crew has to cut the slab, move the pipe and patch it.' },
                { p: 'A shower often needs a larger drain pipe than a tub, so the drain can need work even when it stays in the same spot. The water valve usually moves up the wall as well. Ask every contractor whether both are in the price.' },
            ],
        },
        {
            h2: 'Waterproofing is the part you cannot see',
            blocks: [
                { p: 'Tile and grout are not waterproof on their own. The membrane behind them keeps water out of the wall. Ask which system is being used and whether the shower floor will be filled with water and checked before the tile goes on.' },
                { p: ['Glass is measured after the tile is finished, so it often arrives later. See ', { t: 'shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' }, ' for the choices.'] },
            ],
        },
        {
            h2: 'Should you keep one bathtub?',
            blocks: [
                { p: 'If this is the only tub in the house, think about who might buy it later. Families with small children often want one. If there is a second bathroom with a tub, a conversion is an easier choice.' },
                { p: ['If you want a tub that is safer to get into, compare ', { t: 'walk-in tub costs', to: '/guides/walk-in-tub-cost-florida/' }, ' first. A shower with no curb is usually easier to use with a walker or wheelchair. We explain those in ', { t: 'curbless and roll-in showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' }, '.'] },
            ],
        },
        {
            h2: 'Permits and who does the work',
            blocks: [
                { p: ['Changing the drain or the valve is plumbing work and generally needs a permit. Tampa has its own ', { t: 'list of residential inspections', href: TAMPA_INSPECT }, ', and other cities and counties have theirs. Plumbing is checked before the walls are closed.'] },
                { p: ['Brothers Remodelers manages the demolition, a licensed plumber, the waterproofing and the tile under one contract, with a two-year workmanship warranty. See ', { t: 'tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' }, ' for how the work goes.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a price for your bathroom',
    quoteText: 'Tell us the city and whether you want a curb. We look at the drain and the walls, then send a line-item proposal.',
    cta: 'Request a bathroom estimate',
    faqs: [
        { q: 'How much does it cost to convert a tub to a shower in Tampa?', a: 'Published prices for a standard conversion run $4,500 to $12,000 in Tampa Bay. A second Tampa source lists $1,375 to $9,160.' },
        { q: 'What is the cheapest way to replace a tub with a shower?', a: 'A ready-made base and wall panels that use the existing drain. Published budget prices in Tampa Bay run $3,500 to $6,000.' },
        { q: 'How much more does a tiled shower cost?', a: 'Custom tile usually lands in the premium tier, which is $12,000 to $18,000 or more in published Tampa Bay prices.' },
        { q: 'Does the drain have to move?', a: 'Not always. Many ready-made bases line up with the old tub drain. A centered drain or a shower with no curb usually means cutting the slab.' },
        { q: 'Do I need a permit?', a: 'Generally yes, if the valve or the drain changes. Your city or county building department makes the call.' },
        { q: 'Will removing a tub hurt resale value?', a: 'It can matter if it is the only tub in the house. With a second tub elsewhere, it is usually less of a concern.' },
        { q: 'When is the shower glass measured?', a: 'After the tile is finished, so it fits the opening that was built. That is why the glass is often installed on a later visit.' },
        { q: 'Can I finance the project?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        { q: 'Are these Brothers Remodelers prices?', a: 'No. They are published market prices with the source beside each one. Your price is the written proposal after we see the bathroom.' },
    ],
    related: [
        { label: 'Tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' },
        { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
        { label: 'Curbless showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' },
        { label: 'Walk-in tub cost', to: '/guides/walk-in-tub-cost-florida/' },
        { label: 'Shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
    ],
};
