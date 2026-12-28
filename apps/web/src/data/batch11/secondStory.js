import { bylineNote, notOurPrice } from '../batch10/sources.js';
import { DBPR, FEMA_MSC, S553_79, byline } from '../batch5/sources.js';
import { secondStoryPrices } from '../marketPrices.js';
import { CHECKED, HILLS_ADDITION, TAMPA_ADDITION } from './sources.js';

const sources = [
    { href: TAMPA_ADDITION, label: 'City of Tampa, permit application guide for residential additions (2026)' },
    { href: HILLS_ADDITION, label: 'Hillsborough County, plan review for single-family additions' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const secondStoryCostPage = {
    path: '/guides/second-story-addition-cost-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Second-Story Addition Cost in Tampa Bay & Sarasota',
    metaTitle: 'Second-Story Addition Cost in Tampa & Florida (2026)',
    metaDescription: 'A second story in Tampa runs $250 to $400 or more per square foot in published prices. See totals by size, and what to check on the house first.',
    serviceType: 'Second-story addition',
    serviceName: 'Second-story addition',
    defaultCity: 'Hillsborough County',
    image: '/images/odessa-house.webp',
    imageAlt: 'Two-story stucco and stone house in Florida with a palm in front',
    photo: '/images/plans-table.webp',
    photoAlt: 'Hands drawing on a set of building plans',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Second-story addition cost' },
    ],
    hero: 'What it costs to build up instead of out, and the checks that tell you whether your house can carry it.',
    byline,
    bylineNote,
    answerHeading: 'How much does a second-story addition cost in Tampa?',
    answer: 'A second-story addition in Tampa runs $250 to $400 or more per square foot in published prices. At that rate, 500 square feet is $125,000 to $200,000 and 1,000 square feet is $250,000 to $400,000. The published national average project is $175,000. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$250–$400+ / sq ft', label: 'Published Tampa range, April 2026' },
        { num: '$175,000', label: 'Published national average project' },
        { num: '6–12 months', label: 'Published time out of the house, full second story' },
    ],
    sections: [
        secondStoryPrices,
        {
            h2: 'Full floor, partial floor or over the garage',
            blocks: [
                { p: 'You do not have to cover the whole house. A smaller second floor costs less in total, but often more per square foot, because the stairs, the engineering and the roof work are spread over less space.' },
                {
                    table: {
                        caption: 'Types of second-story addition, with published national prices',
                        columns: ['Type', 'Published price', 'What it involves'],
                        rows: [
                            ['Full second story, 1,000 to 1,500 square feet', '$200,000 to $750,000', 'The whole roof comes off and every wall below is checked'],
                            ['Partial second story, 300 to 700 square feet', '$60,000 to $350,000', 'Part of the roof stays, and the new roof ties into it'],
                            ['Room over the garage', '$60,000 to $200,000 or more', 'The garage walls and footings have to carry a floor'],
                            ['Dormer', '$19,600 to $54,900', 'More headroom in an attic you already have'],
                        ],
                    },
                },
                { p: 'These come from HomeGuide. Dormers rarely suit Florida ranch houses, because their roofs are low and built from trusses. Trusses cannot be cut to make a room without an engineer’s design.' },
            ],
        },
        {
            h2: 'Can your house carry a second floor?',
            blocks: [
                { p: 'This is the question to answer first, and it costs far less to answer than a set of plans. A structural engineer looks at what is there and says what has to be added.' },
                {
                    table: {
                        caption: 'What an engineer checks before a second story',
                        columns: ['Check', 'Why it matters', 'If it falls short'],
                        rows: [
                            ['Footings', 'They were sized for one floor and a roof', 'New footings beside or under the old ones'],
                            ['Soil', 'Loose sand or clay can settle under more weight', 'A soil test, and sometimes piers'],
                            ['Block walls', 'Older walls may have little steel or grout inside', 'Cells are opened, reinforced and filled'],
                            ['Inside bearing walls', 'New floor beams need something to sit on', 'New posts, beams and footings through the first floor'],
                            ['Roof tie-downs', 'Wind has to be carried from the new roof to the ground', 'New straps and anchors the full height of the house'],
                        ],
                    },
                },
                { p: ['Existing cracks matter too. If a wall already shows movement, read the ', { t: 'foundation repair cost guide', to: '/guides/foundation-repair-cost-florida/' }, ' first. Adding weight to a house that is still settling makes it worse.'] },
            ],
        },
        {
            h2: 'Costs that are not in the square-foot price',
            blocks: [
                { p: 'Stairs take space from the floor you have. Plan on losing roughly a small bedroom’s worth of room between the staircase and the hall that reaches it. Angi lists $2,400 to $4,000 for a main staircase, up to $6,000 for a high-end one.' },
                { p: 'The first floor will not come through untouched. Ceilings are opened for beams, pipes and ducts. Budget for drywall, paint and some flooring downstairs.' },
                { p: 'You will probably have to move out for part of it. Angi puts that at three to six months for a partial second story and six to 12 months for a full one. Rent and storage belong in your budget from the start.' },
                { p: 'Then there is the roof. Once it is off, the house depends on temporary cover through Florida’s rainy season. Ask how the contractor will protect the first floor, and who pays if water gets in.' },
            ],
        },
        {
            h2: 'Build up or build out?',
            blocks: [
                { p: ['If the lot has room, building out is usually cheaper. The same Tampa guide puts most additions at $120 to $250 per square foot. Going up makes sense when setbacks or lot coverage rule out a bigger footprint, or when you want to keep the yard. The ', { t: 'home addition cost guide', to: '/guides/home-addition-cost-florida/' }, ' covers the ground-floor choices.'] },
                { p: ['Flood zones can settle it. A large addition may count as a substantial improvement, and then the first floor has to meet today’s flood rules as well. ', { t: 'Tampa’s guide for additions', href: TAMPA_ADDITION }, ' requires a FEMA substantial improvement determination for a house in a special flood hazard area. Look up the address on the ', { t: 'FEMA flood map', href: FEMA_MSC }, ' and read about the ', { t: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' }, '.'] },
            ],
        },
        {
            h2: 'Permits and quotes',
            blocks: [
                { p: ['Every second story needs a building permit. Tampa asks for plans signed and sealed by a Florida architect or engineer, with floor and roof framing and the design wind loads. A topographic survey is needed when the addition is 1,000 square feet or more. ', { t: 'Hillsborough County', href: HILLS_ADDITION }, ' also asks for sealed plans, energy forms and a cooling load calculation.'] },
                { p: 'Zoning limits height, and an association can limit it further. Ask both before you pay for drawings.' },
                { p: ['When you compare quotes, look for engineering, footing work, temporary roof cover, stairs, first-floor repairs and cooling as separate lines. Brothers Remodelers manages the engineer, the permit and the licensed trades under one contract, with a two-year workmanship warranty. See ', { t: 'home additions', to: '/services/home-additions/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Find out if your house can go up',
    quoteText: 'Tell us the city, the age of the house, and how much space you need. We look at the structure, zoning and flood map, then send a line-item proposal.',
    cta: 'Request a second-story estimate',
    faqs: [
        { q: 'How much does it cost to add a second story to a 1,000 square foot house?', a: 'At the published Tampa rate, a full 1,000 square foot second floor is $250,000 to $400,000. HomeGuide’s national range for that size is $200,000 to $500,000.' },
        { q: 'Is it cheaper to build up or build out?', a: 'Building out usually costs less per square foot. Building up can win when the lot is full or when you would lose the yard or the pool.' },
        { q: 'How much does it cost to add a room over a garage?', a: 'HomeGuide lists $60,000 to $200,000 or more nationally. Angi lists $60,000 to $120,000. The garage footings and walls decide where you land.' },
        { q: 'Can you add a second story to a concrete block house?', a: 'Often, yes. An engineer has to confirm that the footings and the block can carry it, and older walls may need steel and grout added.' },
        { q: 'Can you live in the house during the work?', a: 'Usually not the whole time. Plan to be out while the roof is off and the new floor goes in.' },
        { q: 'How long does a second-story addition take?', a: 'HomeGuide says three months to a year or more. Drawings, engineering and permit review come before that.' },
        { q: 'Does a second story need a new air conditioner?', a: 'Often. A second system for the new floor is common, because heat rises and one thermostat rarely suits both levels.' },
        { q: 'Can I finance a second-story addition?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Home additions', to: '/services/home-additions/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
        { label: 'ADU cost', to: '/guides/adu-cost-florida/' },
        { label: 'Cost to add a bathroom', to: '/guides/cost-to-add-a-bathroom-florida/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/' },
    ],
};
