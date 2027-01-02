import { DBPR, HILLS, PINELLAS, S553_79, SARASOTA_CO, TAMPA, byline } from './sources.js';
import { PRICES_CHECKED, sewerPrices } from '../marketPrices.js';

const sources = [
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: PINELLAS, label: 'Pinellas County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const sewerPage = {
    path: '/guides/sewer-line-replacement-cost-florida/',
    kind: 'guide',
    date: PRICES_CHECKED,
    h1: 'Sewer Line Replacement Cost in Tampa Bay & Sarasota',
    metaTitle: 'Sewer Line Replacement Cost in Tampa, FL | Brothers Remodelers',
    metaDescription: 'A sewer line in Tampa averages $3,118 in published prices. See what a trench, a liner and pipe bursting cost, and what a slab changes.',
    serviceType: 'Sewer line replacement',
    serviceName: 'Plumbing',
    defaultCity: 'Hillsborough County',
    image: '/images/plumbing-valve.webp',
    imageAlt: 'Hands on a brass plumbing valve beside supply piping',
    photo: '/images/concrete-footing.webp',
    photoAlt: 'Concrete placed in an open footing trench',
    crumbs: [
        { label: 'Plumbing', to: '/services/plumbing' },
        { label: 'Sewer line replacement cost' },
    ],
    hero: 'What homeowners pay to replace the pipe between the house and the street, how the three methods differ, and what to ask before anyone digs.',
    byline,
    bylineNote: 'The prices on this page are published market figures, with the source, area and date beside each one. They are not a Brothers Remodelers quote.',
    answerHeading: 'How much does sewer line replacement cost in Tampa?',
    answer: 'A sewer line in Tampa averages $3,118 in published prices, and most homeowners pay $1,732 to $4,586. Nationally, a dug trench runs $50 to $200 per foot and trenchless work $60 to $250 per foot. Pipe under a slab, a driveway or the street costs more. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$3,118', label: 'Published Tampa average for a sewer line' },
        { num: '$50–$200 / ft', label: 'Published national price for a dug trench' },
        { num: '$60–$250 / ft', label: 'Published national price for trenchless work' },
    ],
    sections: [
        sewerPrices,
        {
            h2: 'Liner, pipe bursting or open trench',
            blocks: [
                { p: 'A liner is a resin-soaked sleeve that cures inside the old pipe. The old pipe has to be sound enough to hold it, and every branch from a bathroom or kitchen has to be reopened afterward.' },
                { p: 'Pipe bursting pulls a new pipe through the old one and breaks the old pipe outward. It needs a pit at each end and a path clear of other utilities. An open trench is still the right choice when the pipe has collapsed or its slope has to be rebuilt.' },
                {
                    table: {
                        caption: 'Sewer replacement methods compared',
                        columns: ['Method', 'When it fits', 'What happens to the yard', 'What to ask'],
                        rows: [
                            ['Liner', 'The old pipe still holds its shape', 'One or two access points', 'How will each branch be reopened?'],
                            ['Pipe bursting', 'The path is clear of other utilities', 'A pit at each end', 'What else is buried nearby?'],
                            ['Open trench', 'The pipe has collapsed or lost its slope', 'A trench along the whole run', 'Who repairs the grass, pavers and driveway?'],
                            ['Spot repair', 'One bad joint, sound pipe on both sides', 'One small opening', 'What did the camera show on each side?'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Why a camera inspection comes first',
            blocks: [
                { p: 'Many houses built here from the 1950s to the early 1970s have cast-iron drains under the slab, and some have clay pipe in the yard. Old cast iron thins and cracks. Clay joints shift and let roots in. The year the house was built is only a hint, and the camera shows what is really there.' },
                { p: 'The video also locates the damage. A break in the yard is a smaller job than one under the living room. Ask for a copy of the video, because it lets a second company price the same repair.' },
            ],
        },
        {
            h2: 'When the pipe runs under the house',
            blocks: [
                { p: 'There are two ways to reach a pipe under a slab. A crew can cut the floor, make the repair and patch the concrete, or tunnel in from outside. Cutting is more direct. Tunneling saves the floor finish but takes more digging.' },
                { p: 'Ask whether the price includes the concrete patch and the new flooring over it. Those are often separate lines. If the only access today is through a removed toilet, ask for a cleanout while the pipe is open.' },
            ],
        },
        {
            h2: 'Permits and who does the work',
            blocks: [
                { p: ['Replacing a sewer line needs a plumbing permit from the city or county where the house sits. That is not always the city in the mailing address. Work in the sidewalk or the street can need a second permit. Start with ', { t: 'Tampa', href: TAMPA }, ', ', { t: 'Hillsborough County', href: HILLS }, ', ', { t: 'Pinellas County', href: PINELLAS }, ' or ', { t: 'Sarasota County', href: SARASOTA_CO }, '.'] },
                { p: ['A licensed plumbing contractor does the pipe work. Brothers Remodelers coordinates the project, the permit and the repairs around it under one contract. Our workmanship warranty is two years. See ', { t: 'plumbing', to: '/services/plumbing/' }, ' for the rest of what we handle.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a sewer line price for your house',
    quoteText: 'Tell us the city and whether one drain backs up or all of them. A licensed plumber runs the camera, then you get a written, line-item proposal.',
    cta: 'Request a plumbing estimate',
    faqs: [
        { q: 'How much does it cost to replace a sewer line in Tampa?', a: 'Published prices average $3,118, with most homeowners paying $1,732 to $4,586. A long run or a pipe under the slab can cost much more.' },
        { q: 'What does sewer line replacement cost per foot?', a: 'National published prices are $50 to $200 per foot for a dug trench and $60 to $250 per foot for trenchless work.' },
        { q: 'Is trenchless cheaper than digging?', a: 'Usually not per foot. It can still cost less overall when it saves a driveway, a patio or mature landscaping.' },
        { q: 'How do I know if I need a repair or a full replacement?', a: 'The camera decides. One bad joint with sound pipe on both sides can be a spot repair. Pipe that is thin or cracked along the run usually needs replacing.' },
        { q: 'Who owns the sewer line at the street?', a: 'The homeowner is generally responsible for the pipe from the house to the connection the utility defines. The main belongs to the utility. Ask your utility where the line is.' },
        { q: 'Do I need a permit to replace a sewer line?', a: 'Yes. It is plumbing work and needs a permit. Work in the sidewalk or street can need a separate one.' },
        { q: 'Can a sewer line be fixed without breaking the floor?', a: 'Sometimes. A liner or a tunnel from outside can avoid it. A collapsed pipe under the slab often means cutting the concrete.' },
        { q: 'Does homeowners insurance cover it?', a: 'It depends on the policy and the cause. Many policies leave out worn-out pipe unless you added coverage, so ask your insurer before work starts.' },
        { q: 'Are these Brothers Remodelers prices?', a: 'No. They are published market prices with the source beside each one. Your price is the written proposal after the camera inspection.' },
    ],
    related: [
        { label: 'Plumbing', to: '/services/plumbing/' },
        { label: 'Plumbing in Tampa', to: '/services/plumbing/tampa/' },
        { label: 'Water heater replacement cost', to: '/guides/water-heater-replacement-cost-florida/' },
        { label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Remodeling permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
    ],
};
