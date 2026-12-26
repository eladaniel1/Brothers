import { DBPR, S713, S720, byline } from '../batch5/sources.js';
import { poolCagePrices } from '../marketPrices.js';
import { CHECKED, HILLS_SCREEN, S515_27, S515_29, TAMPA_SCREEN, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: TAMPA_SCREEN, label: 'City of Tampa, residential screen enclosure permit guide (2026)' },
    { href: HILLS_SCREEN, label: 'Hillsborough County, screen enclosure permit checklist' },
    { href: S515_27, label: 'Florida Statutes section 515.27, pool safety features' },
    { href: S515_29, label: 'Florida Statutes section 515.29, pool barriers' },
    { href: S720, label: 'Florida Statutes section 720.3035, association design review' },
    { href: S713, label: 'Florida Statutes section 713.135, notice of commencement' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const poolCageCostPage = {
    path: '/guides/pool-cage-cost-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Pool Cage Cost in Tampa Bay & Sarasota',
    metaTitle: 'Pool Cage & Screen Enclosure Cost in Florida (2026)',
    metaDescription: 'A new pool cage in Sarasota and Manatee runs $12,000 to $25,000 in published prices. Compare a rescreen, a repaint and a full replacement.',
    serviceType: 'Pool enclosure',
    serviceName: 'Sunroom or lanai',
    defaultCity: 'Sarasota County',
    image: '/images/pool-deck.webp',
    imageAlt: 'Backyard pool with a paved deck and two red lounge chairs',
    photo: '/images/service-pools.webp',
    photoAlt: 'Swimming pool with a deck, an umbrella and a stone garden wall',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Pool cage cost' },
    ],
    hero: 'What a new pool cage costs, what a rescreen costs, and how to tell which one your enclosure needs.',
    byline,
    bylineNote,
    answerHeading: 'How much does a pool cage cost in Florida?',
    answer: 'A new pool cage in Sarasota, Manatee and Charlotte counties runs $12,000 to $25,000 in published prices, and a large one runs $25,000 to $35,000 or more. Statewide, installed cages are listed at $12 to $25 per square foot. New screen on a sound frame is $1,200 to $3,500. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$12,000–$25,000', label: 'Published range for a new pool cage, Sarasota area' },
        { num: '$12–$25 / sq ft', label: 'Published Florida range, installed' },
        { num: '$1,200–$3,500', label: 'Published range to rescreen a sound frame, Sarasota area' },
    ],
    sections: [
        poolCagePrices,
        {
            h2: 'Rescreen, restore or replace the cage',
            blocks: [
                { p: 'The frame decides which price applies. New screen on a failing frame is money spent twice, so have the frame checked before you compare quotes.' },
                {
                    table: {
                        caption: 'Which pool cage job fits the problem',
                        columns: ['What you see', 'Likely job', 'Published price'],
                        rows: [
                            ['One or two torn panels', 'Panel repair', '$150 to $650'],
                            ['Faded or brittle screen on a straight, tight frame', 'Full rescreen', '$1,200 to $3,500'],
                            ['Chalky paint and rusty screws on a sound frame', 'New fasteners and repaint', '$3,500 to $9,000'],
                            ['Bent beams, loose posts or corroded anchors', 'Structural repair or a new cage', '$12,000 and up for a new cage'],
                        ],
                    },
                },
                { p: 'Screws often rust long before the aluminum fails. Look at the base of each post and at the line where the cage meets the house. Rust streaks there are a reason to ask for an inspection before new screen goes on.' },
            ],
        },
        {
            h2: 'What makes a pool cage cost more',
            blocks: [
                { p: 'Size is only the start. Two cages over the same deck can be priced far apart because of these choices:' },
                {
                    table: {
                        caption: 'What raises the price of a pool cage',
                        columns: ['Item', 'Why it costs more'],
                        rows: [
                            ['Roof shape', 'A flat or simple sloped roof uses less aluminum than a gable or a dome'],
                            ['Height', 'A two-story cage needs taller posts, heavier beams and lift equipment'],
                            ['Clear views', 'Removing posts for a water view means larger beams to carry the span'],
                            ['Wind exposure', 'Open water and coastal lots call for a heavier frame than a sheltered inland yard'],
                            ['The deck', 'Posts need solid concrete under them. Thin or cracked edges are repaired first'],
                            ['Screen type', 'Fine no-see-um mesh and privacy panels cost more than standard screen'],
                        ],
                    },
                },
                { p: 'When a quote is given per square foot, ask what was measured. Some companies count the floor under the cage and others count the screen on the walls and roof. The same cage gives two very different numbers.' },
            ],
        },
        {
            h2: 'Permits, pool safety and HOA approval',
            blocks: [
                { p: ['A new cage is a permitted structure. ', { t: 'Tampa', href: TAMPA_SCREEN }, ' asks for a site plan and for building plans sealed by a Florida architect or engineer. ', { t: 'Hillsborough County', href: HILLS_SCREEN }, ' also wants sealed plans, the distance from the cage to each lot line, and every easement on the drawing. Ask who pays for the engineering, because some quotes leave it out.'] },
                { p: ['A cage does not count as the pool safety barrier just because it is there. ', { t: 'Florida law', href: S515_29 }, ' asks for a barrier at least 4 feet high, with no gap a young child could use and with gates that swing away from the pool, close and latch on their own. If a door of the house opens straight onto the pool, ', { t: 'section 515.27', href: S515_27 }, ' lists the other ways to comply, such as door alarms or a safety cover.'] },
                { p: ['In a community with an association, the frame color, height and roof shape may need approval first. ', { t: 'Section 720.3035', href: S720 }, ' covers that review, and it is separate from the permit.'] },
            ],
        },
        {
            h2: 'How to compare pool cage quotes',
            blocks: [
                { p: 'Ask every company to put the same items in writing: the frame size and color, the beam sizes, the screen by name, the screw and anchor material, the gutter at the house, the number of doors, the engineering, the permit, and removal of the old cage.' },
                { p: 'If you are also replacing the deck, plan both together. New pavers go around the cage footings, so cutting them in later costs more.' },
                { p: ['Brothers Remodelers coordinates the cage, the deck and the permit under one contract, with a two-year workmanship warranty. When that contract is more than $5,000, a notice of commencement is generally recorded under ', { t: 'section 713.135', href: S713 }, '. See ', { t: 'pool enclosures and screen rooms', to: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/' }, ' for how the work is planned.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a pool cage price for your deck',
    quoteText: 'Tell us the city and whether the cage is new, damaged or just needs screen. We check the frame and the deck, then send a line-item proposal.',
    cta: 'Request a pool cage estimate',
    faqs: [
        { q: 'How much does a pool cage cost in Sarasota?', a: 'A Sarasota screen company lists $12,000 to $25,000 for a new cage and $25,000 to $35,000 or more for a large or open-view cage, updated September 2026.' },
        { q: 'How much does a pool screen enclosure cost per square foot?', a: 'A Florida builder lists $12 to $25 per square foot, installed. Simple shapes in standard wind zones fall at $12 to $15. Coastal sites and complex roofs fall at $18 to $25.' },
        { q: 'How much does it cost to rescreen a pool cage?', a: 'Published prices in the Sarasota area run $1,200 to $3,500 for the whole cage and $150 to $650 for a single-panel repair.' },
        { q: 'Is it cheaper to rescreen or replace a pool cage?', a: 'Rescreening costs far less, but it only makes sense when the frame is straight, the anchors hold and the fasteners are sound.' },
        { q: 'Do I need a permit for a pool cage in Florida?', a: 'A new cage needs one. Tampa and Hillsborough County both ask for plans sealed by a Florida architect or engineer. For new screen on an existing frame, ask your building department.' },
        { q: 'Does a pool cage count as a safety fence?', a: 'Only if it meets the barrier rules in Florida Statutes section 515.29, including the height, the gaps and the self-closing, self-latching gate.' },
        { q: 'Does homeowners insurance cover a pool cage?', a: 'Policies differ, and some limit or leave out screen enclosures for hurricane damage. Read the declarations page or ask your agent before storm season.' },
        { q: 'Can I finance a pool cage?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Pool enclosures and screen rooms', to: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/' },
        { label: 'Sunroom addition cost', to: '/guides/sunroom-lanai-addition-cost-florida/' },
        { label: 'Inground pool cost', to: '/guides/inground-pool-cost-florida/' },
        { label: 'Paver patio cost', to: '/guides/paver-patio-cost-florida/' },
        { label: 'Pools', to: '/services/pools/' },
        { label: 'Remodeling costs in Tampa Bay', to: '/guides/remodeling-cost-tampa-bay/' },
    ],
};
