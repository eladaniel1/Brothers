import { DBPR, S553_79, byline } from '../batch5/sources.js';
import { walkInShowerPrices } from '../marketPrices.js';
import { CHECKED_1227, HILLS_EXEMPT, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const walkInShowerCostPage = {
    path: '/guides/walk-in-shower-cost-florida/',
    kind: 'guide',
    date: CHECKED_1227,
    h1: 'Walk-In Shower Cost in Tampa Bay & Sarasota',
    metaTitle: 'Walk-In Shower Cost in Tampa & Florida (2026 Prices)',
    metaDescription: 'Walk-in showers in Tampa run $1,315 to $9,160 in published prices, and tiled ones reach $20,040. Compare prefab, custom tile and curbless.',
    serviceType: 'Walk-in shower installation',
    serviceName: 'Walk-in shower',
    defaultCity: 'Hillsborough County',
    image: '/images/walk-in-shower.webp',
    imageAlt: 'Marble-tiled walk-in shower with a low curb and a glass panel',
    photo: '/images/service-bathroom.webp',
    photoAlt: 'Dark-tiled bathroom with a glass shower screen and a freestanding tub',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Walk-in shower cost' },
    ],
    hero: 'What a ready-made shower, a custom tile shower and a curbless shower cost, and the choices that move you from one to the next.',
    byline,
    bylineNote,
    answerHeading: 'How much does a walk-in shower cost in Tampa?',
    answer: 'A walk-in shower in Tampa runs $1,315 to $9,160 installed in published prices, and a tiled one runs $2,400 to $20,040. The average for all shower types is $9,611. Nationally, a prefab walk-in is $1,000 to $8,000 and custom tile is $3,500 to $15,000. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$9,611', label: 'Published Tampa average, all shower types' },
        { num: '$1,315–$9,160', label: 'Published Tampa range for a walk-in shower' },
        { num: '$2,400–$20,040', label: 'Published Tampa range for a tiled walk-in' },
    ],
    sections: [
        walkInShowerPrices,
        {
            h2: 'Prefab, custom tile or curbless',
            blocks: [
                { p: 'The way the floor is built decides the price more than the size of the shower does.' },
                {
                    table: {
                        caption: 'Three kinds of walk-in shower compared',
                        columns: ['Shower', 'How it is built', 'What it is good for', 'Limits'],
                        rows: [
                            ['Prefab', 'A ready-made base with acrylic or fiberglass walls', 'The lowest price and the shortest job', 'Set sizes, and the drain has to line up'],
                            ['Custom tile', 'A sloped, waterproofed floor with tile over it', 'Any size or shape, with a niche or a bench', 'Grout needs care, and the waterproofing has to be right'],
                            ['Curbless', 'A tile shower with its floor level with the bathroom', 'Walkers, wheelchairs and a clean look', 'The slab or the floor framing has to be lowered'],
                        ],
                    },
                },
                { p: ['Neither price guide lists a price for a curbless shower by that name. The closest local number is a whole room: the 2025 Cost vs. Value Report lists $41,630 in Sarasota for an accessible 5 by 7 foot bathroom that includes a zero-threshold shower. Our page on ', { t: 'curbless and roll-in showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' }, ' explains how the floor is lowered.'] },
            ],
        },
        {
            h2: 'What the extras cost',
            blocks: [
                { p: 'These are published national figures from HomeGuide for the parts people add most often.' },
                {
                    table: {
                        caption: 'Published national prices for walk-in shower extras',
                        columns: ['Item', 'Published price', 'Worth knowing'],
                        rows: [
                            ['Frameless glass door', '$600 to $1,900', 'Measured after the tile is finished'],
                            ['Fixed glass screen', '$300 to $1,000', 'No hinges to wear out, and easier to clean'],
                            ['Bench', '$300 to $800', 'Easiest to add while the walls are open'],
                            ['Niche or built-in shelf', '$200 to $500', 'Keep it off an outside wall when you can'],
                            ['New shower valve', '$225 to $575', 'Replace an old one before it is behind new tile'],
                            ['Plumbing and waterproofing', '$600 to $6,500', 'The high end covers a moved drain'],
                        ],
                    },
                },
                { p: 'Ask for wood blocking in the walls even if you do not want grab bars yet. It costs little while the wall is open, and a bar can go in later without breaking tile.' },
            ],
        },
        {
            h2: 'Why two showers of the same size cost different amounts',
            blocks: [
                { p: 'The drain is the first reason. Most Florida houses sit on a concrete slab, so moving a drain means cutting the floor, and then patching it. If the new shower can use the old drain, that work goes away.' },
                { p: 'What is behind the old walls is the second. Rotten framing, old galvanized pipe or a leak nobody knew about only shows once the tile is off. Ask how each contractor prices that before the work starts.' },
                { p: 'The tile is the third. Large porcelain tile goes up faster than small mosaic, and natural stone costs more to buy, to set and to seal. The shower floor needs small tile or a textured finish so it is not slippery when wet.' },
                { p: ['If a bathtub is coming out to make room, use the ', { t: 'tub-to-shower conversion cost guide', to: '/guides/tub-to-shower-conversion-cost-florida/' }, ' instead. It includes the tub removal and the drain change.'] },
            ],
        },
        {
            h2: 'Permits and how to compare quotes',
            blocks: [
                { p: ['Tile by itself is on ', { t: 'Hillsborough County’s list', href: HILLS_EXEMPT }, ' of work that is exempt from a permit. Replacing or rearranging valves, pipes and fixtures is not. A new shower nearly always includes that work, so expect a plumbing permit from the city or county where the house sits.'] },
                { p: 'Ask each contractor to name the waterproofing system and to say how the shower floor will be tested before tile goes on. Filling the pan with water and leaving it is the simple test. Also ask for demolition, glass, tile allowance and the permit as separate lines.' },
                { p: ['Brothers Remodelers manages the plumbing, the waterproofing, the tile and the glass under one contract, with a two-year workmanship warranty. See ', { t: 'walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/' }, ' or ', { t: 'shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a walk-in shower price for your bathroom',
    quoteText: 'Tell us the city, what is there now, and whether you want a curb. We check the drain and the floor, then send a line-item proposal.',
    cta: 'Request a walk-in shower estimate',
    faqs: [
        { q: 'How much does a walk-in shower cost installed?', a: 'Angi’s Tampa guide lists $1,315 to $9,160 for a walk-in shower and $2,400 to $20,040 for a tiled one. HomeGuide’s national range is $1,000 to $15,000.' },
        { q: 'How much does a custom tile shower cost?', a: 'HomeGuide lists $3,500 to $15,000 nationally. Angi’s Tampa guide goes up to $20,040 for a tiled walk-in shower.' },
        { q: 'How much does a curbless shower cost?', a: 'We found no dependable average for one on its own. It costs more than the same shower with a curb, because the floor has to be lowered and more of the room waterproofed.' },
        { q: 'What is the cheapest walk-in shower?', a: 'A prefab base and wall panels on the existing drain. Angi lists a basic 32 by 32 inch unit without a door at about $1,710 in Tampa.' },
        { q: 'What is the standard size of a walk-in shower?', a: '60 by 30 inches is common, because it fits where a tub was. HomeGuide lists 36 by 36 inches for small ones, and showers for two can be longer than 60 by 72.' },
        { q: 'Does a walk-in shower need a door?', a: 'No, if it is long enough to keep the spray inside. A fixed glass panel is often enough. A small shower needs a door or a curtain.' },
        { q: 'Should I keep one bathtub in the house?', a: 'Many buyers with small children want one. If this is your only tub, think about who may buy the house next.' },
        { q: 'Can I finance a new shower?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/' },
        { label: 'Curbless and roll-in showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' },
        { label: 'Tub to shower conversion cost', to: '/guides/tub-to-shower-conversion-cost-florida/' },
        { label: 'Shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' },
        { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
        { label: 'Walk-in tub cost', to: '/guides/walk-in-tub-cost-florida/' },
    ],
};
