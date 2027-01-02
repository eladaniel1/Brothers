import { CVV_BATH_ADD, DBPR, S553_79, byline } from '../batch5/sources.js';
import { addBathroomPrices } from '../marketPrices.js';
import { CHECKED, HILLS_ALTERATIONS, HILLS_EXEMPT, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: CVV_BATH_ADD, label: 'Cost vs. Value, midrange bathroom addition, project description' },
    { href: HILLS_ALTERATIONS, label: 'Hillsborough County, residential alterations checklist' },
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const addBathroomCostPage = {
    path: '/guides/cost-to-add-a-bathroom-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Cost to Add a Bathroom in Tampa Bay & Sarasota',
    metaTitle: 'Cost to Add a Bathroom in Tampa & Sarasota (2026)',
    metaDescription: 'Adding a bathroom in Tampa averages $35,315 in published prices. Compare a half bath, a full bath, a closet conversion and a new addition.',
    serviceType: 'Bathroom addition',
    serviceName: 'Bathroom Remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/bathroom.webp',
    imageAlt: 'Finished bathroom with a double vanity, a toilet and a glass shower',
    photo: '/images/plumbing-valve.webp',
    photoAlt: 'Plumber fitting a brass valve in a bathroom wall',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Cost to add a bathroom' },
    ],
    hero: 'What a new half bath or full bath costs inside the house you have, what it costs as an addition, and why the drain decides most of it.',
    byline,
    bylineNote,
    answerHeading: 'How much does it cost to add a bathroom in Tampa?',
    answer: 'Adding a bathroom in Tampa averages $35,315 in published prices, with a full range of $5,045 to $75,675. Using space you already have runs $250 to $340 per square foot. Building an addition runs $475 to $725 per square foot. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$35,315', label: 'Published Tampa average, August 2026' },
        { num: '$250–$340 / sq ft', label: 'Published Tampa range inside existing space' },
        { num: '$475–$725 / sq ft', label: 'Published Tampa range as an addition' },
    ],
    sections: [
        addBathroomPrices,
        {
            h2: 'Where to put a new bathroom',
            blocks: [
                { p: 'The cheapest place is usually next to plumbing you already have. A closet that shares a wall with a bathroom, a laundry room or a kitchen can connect to nearby pipes.' },
                {
                    table: {
                        caption: 'Places to add a bathroom, with published prices',
                        columns: ['Place', 'Published range', 'What to check'],
                        rows: [
                            ['Closet', '$4,500 to $10,000', 'Whether a toilet and sink fit with legal clearances'],
                            ['Laundry room', '$5,000 to $18,000', 'Where the washer and dryer go'],
                            ['Garage', '$7,000 to $24,000', 'Flood level, and the distance to the drain'],
                            ['Upstairs', '$7,000 to $30,000', 'Floor framing, and pipes above finished ceilings'],
                            ['Part of a large bathroom', '$10,000 to $30,000', 'Whether two smaller rooms both still work'],
                            ['Part of a bedroom', '$15,000 to $52,000', 'What is left of the bedroom, and its closet and window'],
                        ],
                    },
                },
                { p: 'These ranges come from the same Angi guide for Tampa. Expect the low end only when water and drain lines are close by.' },
            ],
        },
        {
            h2: 'Why the slab matters in Florida',
            blocks: [
                { p: 'Most houses here sit on a concrete slab, with the drain pipes under it. A new toilet or shower means cutting the concrete, digging a trench to the main drain, laying pipe at the right slope, and patching the floor. The longer that trench, the more the bathroom costs before a single tile goes in.' },
                { p: 'Before anyone cuts, find out whether the slab has post-tension cables. Those cables carry load, and cutting one is dangerous and expensive. They can be located by scanning the floor.' },
                { p: 'In an older house, ask for a camera inspection of the drain as well. Tying a new bathroom into a failing cast-iron pipe only moves the problem. If the house is on a septic tank, ask whether the system was sized for another bathroom or bedroom.' },
                { p: 'If the drain is too far or too high, an upflush toilet with a pump is another option. It avoids most of the trench, but it needs power and the pump needs upkeep.' },
            ],
        },
        {
            h2: 'Half bath, three-quarter bath or full bath',
            blocks: [
                { p: 'A half bath has a toilet and a sink. It is the lowest-cost way to stop guests from walking through a bedroom. A three-quarter bath adds a shower, which suits a guest room or a parent moving in. A full bath adds a tub.' },
                { p: ['The 2025 Cost vs. Value Report prices one defined project in Sarasota: a new 6 by 8 foot bathroom addition at $59,424. The ', { t: 'project description', href: CVV_BATH_ADD }, ' puts it over a crawlspace, so a slab house will be priced differently.'] },
                { p: ['If the bathroom is part of a larger bedroom project, compare it with our ', { t: 'home addition cost guide', to: '/guides/home-addition-cost-florida/' }, '. If you are redoing a bathroom you already have, use the ', { t: 'bathroom remodel cost guide', to: '/guides/bathroom-remodel-cost/' }, ' instead.'] },
            ],
        },
        {
            h2: 'Permits and quotes',
            blocks: [
                { p: ['A new bathroom needs a permit, because it adds pipes, wiring and an exhaust fan. Small plumbing repairs can be exempt in ', { t: 'Hillsborough County', href: HILLS_EXEMPT }, ', but not work that replaces or rearranges pipes and fixtures. For alterations, the county asks for a ', { t: 'scaled floor plan', href: HILLS_ALTERATIONS }, ' with room sizes, ceiling heights and fixture locations. The Angi guide lists Tampa permits at $1,300 to $6,000 for this kind of project.'] },
                { p: 'Ask each contractor to price the concrete cutting, the drain, the waterproofing, the fan ducted outside, the tile and the fixtures on separate lines. A quote that says only "plumbing" may not include the trench.' },
                { p: ['Brothers Remodelers manages the drawings, the permit and the licensed trades under one contract, with a two-year workmanship warranty. See ', { t: 'bathroom remodeling', to: '/services/bathroom-remodeling/' }, ' and ', { t: 'home additions', to: '/services/home-additions/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a price for your new bathroom',
    quoteText: 'Tell us the city, where you want it, and where the nearest bathroom is. We check the drain and the slab, then send a line-item proposal.',
    cta: 'Request a bathroom estimate',
    faqs: [
        { q: 'How much does it cost to add a half bath?', a: 'Angi’s Tampa guide lists $5,500 to $15,000 for a half bath, and as little as $4,000 for a basic one in existing space.' },
        { q: 'How much does it cost to add a full bathroom?', a: 'Angi’s Tampa guide lists $13,000 to $58,000 for a full bath. In existing space, a 40 to 50 square foot one is listed at $8,500 to $14,000. As an addition it is $16,000 to $26,000.' },
        { q: 'What is the cheapest way to add a bathroom?', a: 'Put a half bath in space you already have, on a wall that shares plumbing with a bathroom, kitchen or laundry.' },
        { q: 'Can you add a bathroom on a concrete slab?', a: 'Yes. The slab is cut, the drain is laid in a trench and the concrete is patched. A slab with post-tension cables has to be scanned first.' },
        { q: 'How small can a bathroom be?', a: 'Angi’s guide starts half baths at 15 to 20 square feet. The building code sets the clear space around the toilet, sink and shower, and the plan has to show it.' },
        { q: 'Do I need a permit to add a bathroom in Florida?', a: 'Yes. New plumbing, electrical and ventilation work is permitted by the city or county where the house sits.' },
        { q: 'Does adding a bathroom raise my home value?', a: 'It can, most of all in a house with only one. It rarely returns the full cost, so weigh how you will use it too.' },
        { q: 'Can I finance a new bathroom?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
        { label: 'Garage conversion cost', to: '/guides/garage-conversion-cost-florida/' },
        { label: 'Sewer line replacement cost', to: '/guides/sewer-line-replacement-cost-florida/' },
        { label: 'Tub to shower conversion cost', to: '/guides/tub-to-shower-conversion-cost-florida/' },
    ],
};
