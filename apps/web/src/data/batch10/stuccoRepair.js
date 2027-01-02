import { DBPR, byline } from '../batch5/sources.js';
import { stuccoRepairPrices } from '../marketPrices.js';
import { CHECKED_1227, HILLS_EXEMPT, STPETE_EXEMPT, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: STPETE_EXEMPT, label: 'City of St. Petersburg, list of exempted permits (revised January 2014)' },
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const stuccoRepairCostPage = {
    path: '/guides/stucco-repair-cost-florida/',
    kind: 'guide',
    date: CHECKED_1227,
    h1: 'Stucco Repair Cost in Tampa Bay & Sarasota',
    metaTitle: 'Stucco Repair Cost in Tampa & Florida (2026 Prices)',
    metaDescription: 'Stucco repair in Tampa averages $944 in published prices. See what cracks, holes and water damage cost, and when a crack needs more than a patch.',
    serviceType: 'Stucco repair',
    serviceName: 'Stucco',
    defaultCity: 'Hillsborough County',
    image: '/images/stucco-texture.webp',
    imageAlt: 'Close view of a textured stucco wall',
    photo: '/images/stucco-arch.webp',
    photoAlt: 'White stucco house with an arched window, a tile roof and palms',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Stucco repair cost' },
    ],
    hero: 'What a crack, a hole or a wet wall costs to fix, and how to tell a small repair from the start of a bigger one.',
    byline,
    bylineNote,
    answerHeading: 'How much does stucco repair cost in Tampa?',
    answer: 'Stucco repair in Tampa averages $944 in published prices, and most jobs run $448 to $1,335. Nationally, repairs are priced at $8 to $50 per square foot, and water damage costs $1,000 to $4,000. If the wood behind the stucco is wet, the repair is a different size of job. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$944', label: 'Published Tampa average for a stucco repair' },
        { num: '$8–$50 / sq ft', label: 'Published national range' },
        { num: '$1,000–$4,000', label: 'Published national range for water damage' },
    ],
    sections: [
        stuccoRepairPrices,
        {
            h2: 'What the crack is telling you',
            blocks: [
                { p: 'Most stucco cracks are cosmetic. A few are a sign that water is getting in or that the wall is moving. Look at the shape, the width and the place before you pay for a patch.' },
                {
                    table: {
                        caption: 'Common stucco problems and the usual next step',
                        columns: ['What you see', 'Common cause', 'Usual next step'],
                        rows: [
                            ['Thin lines like a spider web', 'The finish coat shrank as it dried', 'Elastomeric paint or a thin skim coat'],
                            ['One hairline crack', 'Normal movement', 'Fill, match the texture and paint'],
                            ['Diagonal crack from a window corner', 'Stress at the opening', 'Seal it, then watch the width'],
                            ['Stair-step crack on a block wall', 'Movement in the block or the footing', 'Find the cause before patching'],
                            ['Hollow sound, bulge or brown stain', 'Loose stucco or water behind it', 'Open the wall and look'],
                            ['White powder on the surface', 'Moisture moving through the wall', 'Stop the water first'],
                        ],
                    },
                },
                { p: ['To see whether a crack is growing, mark both ends with a pencil, write the date and check it each month. If it widens, or if doors start to stick, read our ', { t: 'foundation repair cost guide', to: '/guides/foundation-repair-cost-florida/' }, ' before you spend money on stucco. Our guide to ', { t: 'stucco cracks', to: '/guides/stucco-cracks-florida/' }, ' gives the repair for each width.'] },
            ],
        },
        {
            h2: 'Block walls and wood-framed walls are different repairs',
            blocks: [
                { p: 'Many Tampa Bay houses have a block first floor and a wood-framed second floor, with stucco over both. On block, stucco bonds straight to the wall. Damp block can dry out, so repairs there tend to be simpler.' },
                { p: 'On wood framing, the stucco hangs on metal lath over a water barrier. When that barrier is missing, torn or badly lapped at a window, rain reaches the wood sheathing and stays there. The outside can look fine for years. That is how a small stain turns into a new section of wall.' },
                { p: 'If the stain or the crack is on a framed wall, ask for a moisture reading before a patch. A stucco inspection costs $500 to $1,000 in HomeGuide’s national guide and $100 to $500 in This Old House’s. It is money well spent before a large repair or before you buy a house.' },
            ],
        },
        {
            h2: 'Why a patch often shows',
            blocks: [
                { p: 'Matching the texture is handwork, and matching old paint is close to impossible after years of Florida sun. A good patch can still show if only the patch is painted. Painting the whole wall from corner to corner hides it far better. HomeGuide lists stucco painting at $1 to $5.50 per square foot.' },
                { p: 'New stucco also has to cure before it is painted, and the wait depends on the product. Ask for the wait in writing. Paint that goes on too early can blister and peel.' },
            ],
        },
        {
            h2: 'Permits and how to compare quotes',
            blocks: [
                { p: ['Rules depend on the city and on the wall. ', { t: 'St. Petersburg’s list', href: STPETE_EXEMPT }, ' exempts stucco applied straight onto concrete block and requires a permit for other kinds, such as stucco over wood or metal lath. In ', { t: 'Hillsborough County', href: HILLS_EXEMPT }, ', work that is not on the exempt list most likely needs a permit. Ask before the wall is opened.'] },
                { p: 'A useful quote says how far back the loose stucco will be removed, what goes on behind it, how many coats are included, how the texture will be matched, and who paints. For a wet wall, it should also give a price per sheet for replacing rotten sheathing, because nobody can count it until the wall is open.' },
                { p: ['Brothers Remodelers finds the source of the water first, then repairs the wall, the stucco and the paint under one contract, with a two-year workmanship warranty. See ', { t: 'stucco', to: '/services/stucco/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a stucco repair price',
    quoteText: 'Tell us the city, where the damage is, and whether that wall is block or framed. Photos help. We check for moisture, then send a line-item proposal.',
    cta: 'Request a stucco estimate',
    faqs: [
        { q: 'How much does it cost to repair stucco cracks?', a: 'HomeGuide lists $400 to $1,500 for the cracks on a 1,500 square foot house. This Old House lists $8 to $20 per square foot for a professional.' },
        { q: 'How much does stucco repair cost per square foot?', a: 'Published national prices run $8 to $50 per square foot. Extensive damage or a wet wall can run $60 to $120.' },
        { q: 'How much does stucco water damage repair cost?', a: 'HomeGuide lists $1,000 to $4,000. The final cost depends on how much wood behind the stucco has to be replaced.' },
        { q: 'Can I repair a hairline crack myself?', a: 'Yes, a thin crack can be filled with a patching product and painted. Get help if it is wide, growing, stained or near a window that leaks.' },
        { q: 'Why does stucco crack in Florida?', a: 'Drying, heat, normal settling and movement at window corners cause most cracks. Water behind the wall and movement in the footing cause the serious ones.' },
        { q: 'Will insurance pay for stucco repair?', a: 'It depends on the cause and the policy. Sudden damage is treated differently from wear or a slow leak. Take photos and ask your insurer before repairs begin.' },
        { q: 'Should I repair or replace the stucco?', a: 'Repair it when the damage is in one place and the wall behind it is dry. Think about replacing a whole wall when it sounds hollow in many spots or the wood is wet across it.' },
        { q: 'Can I finance stucco work?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Stucco cracks: when to worry', to: '/guides/stucco-cracks-florida/' },
        { label: 'Stucco', to: '/services/stucco/' },
        { label: 'Stucco in Tampa', to: '/services/stucco/tampa/' },
        { label: 'Stucco repair in Sarasota', to: '/services/stucco/sarasota/' },
        { label: 'Stucco repair in Bradenton', to: '/services/stucco/bradenton/' },
        { label: 'Painting', to: '/services/painting/' },
        { label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/' },
    ],
};
