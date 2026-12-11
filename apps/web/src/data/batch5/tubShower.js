import { CVV, DATE, DBPR, FBC, NOTE, S553_79, TAMPA, byline } from './sources.js';
import { TAMPA_INSPECT } from '../batch4/sources.js';

const sources = [
    { href: CVV, label: '2025 Cost vs. Value Report, Sarasota, Florida, including the universal-design bath row' },
    { href: TAMPA_INSPECT, label: 'City of Tampa residential inspection list' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const tubShowerCostPage = {
    path: '/guides/tub-to-shower-conversion-cost-florida/',
    kind: 'guide',
    date: DATE,
    h1: 'Tub to Shower Conversion Cost in Tampa Bay & Sarasota',
    metaTitle: 'Tub to Shower Conversion Cost in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Tub to shower conversion cost in Tampa Bay and Sarasota, with the 2025 Sarasota universal-design bath figure labeled for what it includes.',
    serviceType: 'Tub to shower conversion',
    serviceName: 'Bathroom Remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/walk-in-shower.webp',
    imageAlt: 'A tiled walk-in shower with a curb and a glass panel',
    photo: '/images/project-bath.webp',
    photoAlt: 'A bathroom wet area with tile, the kind of finish that follows a tub-to-shower conversion',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Tub to shower conversion cost' },
    ],
    hero: '',
    byline,
    bylineNote: NOTE,
    answerHeading: 'How much does a tub to shower conversion cost?',
    answer: 'The 2025 Cost vs. Value Sarasota market prices a universal-design bath at $41,630. That project updates a small bath and includes a zero-threshold shower in place of a tub. It is not a conversion price by itself. The written on-site proposal sets the price for this house.',
    stats: [
        { num: '$41,630', label: 'Universal-design bath, Sarasota market, Cost vs. Value 2025' },
        { num: '$26,113', label: 'Midrange bath in the same table, which still includes a tub' },
        { num: 'Slab', label: 'Moving a drain under concrete is the local cost driver' },
        { num: '2 years', label: 'Workmanship warranty on the installation' },
    ],
    sections: [
        {
            h2: 'What the Sarasota bath rows actually price',
            blocks: [
                { p: ['The 2025 Sarasota market prices a universal-design bathroom remodel at $41,630 and a midrange bathroom remodel at $26,113. Both numbers are on the ', { t: '2025 Sarasota Cost vs. Value page', href: CVV }, '. The midrange project is a small bath that still includes a tub. The universal-design project is a wheelchair-accessible update of a 5-by-7-foot bath that includes a zero-threshold shower. It also includes the rest of that room, not a tub swap alone. Using $41,630 as the price of every alcove conversion in Clearwater or Bradenton would misread the row.'] },
                { p: ['The install page for the work, without the cost comparison, is ', { t: 'tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' }, '. A zero-threshold pan has its own page, ', { t: 'curbless and roll-in showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' }, '. Glass is ', { t: 'shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' }, '. Keeping a tub is ', { t: 'bathtub replacement', to: '/services/bathroom-remodeling/bathtub-replacement/' }, '.'] },
                { p: 'Brothers Remodelers coordinates the bathroom under CGC1542451. A licensed plumbing specialty trade partner sets the drain and the valve. The written proposal is the price after the alcove and the slab are seen.' },
            ],
        },
        {
            h2: 'Keeping the drain or moving it',
            blocks: [
                { p: 'The cheapest honest conversion uses the existing tub drain location when the new shower base can sit on it and the slope still works. Many acrylic and fiberglass bases are made for that alcove. The valve usually moves up from tub height to shower height. That is a plumbing change even when the drain stays.' },
                { p: 'A tiled shower with the drain in the center, or a linear drain at the entry, often means the trap moves. On a slab the trap is under the concrete. The work is a saw cut, a break-out, a new trap arm at the right slope, and a patch. A 1.5-inch tub trap that must become a 2-inch shower trap is a real change, not a trim item. The proposal says whether the underground pipe stays.' },
                { p: 'A flood test of the pan comes after the waterproofing and before the tile. The City of Tampa residential inspection list includes a tub or shower set inspection: the fixture in place, drains connected, filled to overflow, before the walls are covered. Other cities and counties write their own lists. We schedule the inspection the permit actually names.' },
                {
                    table: {
                        caption: 'Conversion scopes that should not share one price',
                        columns: ['Scope', 'Drain', 'Waterproofing', 'Closer to which published row'],
                        rows: [
                            ['Acrylic base on the old drain', 'Existing location if the base allows it', 'The base and the wall system named in the proposal', 'Neither row is this narrow'],
                            ['Tiled shower, curb remains', 'Often relocated', 'Membrane, slope, flood test, then tile', 'Still smaller than a full 5-by-7 bath remodel'],
                            ['Curbless tiled shower', 'Linear drain, slab recessed or room ramped', 'Full pan detail and a flood test', 'The universal-design row includes a zero-threshold shower plus the rest of the room'],
                            ['Whole small bath', 'As the plan draws', 'Part of a room remodel', 'Midrange $26,113 if a tub stays, or $41,630 for the accessible room'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Valve, membrane, and glass',
            blocks: [
                { p: 'A tub valve left at tub height is a common shortcut and a poor shower. The new valve is set at shower height, with stops that can be serviced, and with a pressure-balance or thermostatic cartridge. The plumbing partner sets it. The surround is not closed until the inspection that requires the test is done.' },
                { p: 'On a tiled shower the membrane is the shower. Cement board behind tile is not waterproofing by itself. The system named in the proposal, the corners, the niche, and the curb or the linear drain, are one assembly. A 24-hour flood test, when the system or the inspector calls for it, happens before tile. Glass is templated after the tile, not before.' },
                { p: 'A curb is simpler on a slab that cannot be recessed. A curbless entry needs either a recessed pan or a ramp in the bathroom. Those are different prices. The curbless page explains the structure. This page is the cost comparison and the drain question.' },
            ],
        },
        {
            h2: 'Permits and a fair comparison',
            blocks: [
                { p: ['Changing the valve and the drain is plumbing work and is permitted. The building department is the one that owns the parcel. The Tampa inspection reference is the ', { t: 'city residential inspection list', href: TAMPA_INSPECT }, '. Florida Statutes section 553.79 is the permit statute. The code edition is the one in force on the application date, through the ', { t: 'Florida Building Commission', href: FBC }, '.'] },
                { p: 'Ask every bid to say whether the trap moves, whether the pipe size changes, what membrane is used, whether a flood test is included, where the valve lands, and whether glass is in the number. A base on the old drain and a curbless tiled pan are not the same line. The $41,630 figure already includes a whole accessible bath, so it is a ceiling reference for a small room, not a unit price for a base.' },
                { p: 'Workmanship is warranted for two years. The valve, the membrane, and the glass follow their manufacturer warranties. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The license is CGC1542451.' },
                { sources },
            ],
        },
        {
            h2: 'Tile, niches, and the days the bathroom is closed',
            blocks: [
                { p: 'Once the pan passes, tile is set on the walls and the floor in the order the waterproofing system allows. A niche, a bench, and a curb are extra planes of membrane, not trim. Large-format tile on a wall wants a flat substrate. The old tub flange left a ridge that has to be flattened or furred before the first row is proud of its neighbors.' },
                { p: 'Grout and movement joints follow the tile size and the changes of plane. A glass panel is ordered after the tile, from a template, so the sweep meets the curb that was built. Ordering glass from the old tub width is how a panel arrives short. The shower door page is that scope. It can be in this contract or the next one. The proposal says which.' },
                { p: 'The bathroom is typically out of daily use from demolition of the tub through the cure of the grout or the base. A hall bath that is the only bath in the house needs a plan for that stretch. A primary bath with a second bath nearby is easier to phase. We write the outage in the schedule instead of promising the room is usable every night.' },
                { p: 'Ventilation matters as soon as the shower is used. A fan that was sized for a tub splash is often undersized for a daily shower in August humidity. If the fan is in the scope, the electrical partner provides the circuit and the housing lands before the ceiling closes. A fogged mirror every morning is a ventilation miss, not a tile miss.' },
                { p: 'Compare the $41,630 accessible bath with your alcove only after you list what you are actually buying. If your scope is a base, a valve, and a surround, you are below that whole-room figure. If your scope is a curbless pan, new tile on the whole floor, a new vanity, and a new toilet, you may be near it. The line items, not the headline number, are the comparison. If the alcove is out of square, the base or the curb is scribed, and that labor is in the number rather than treated as a free extra on tile day.' },
            ],
        },
    ],
    quoteHeading: 'Get a conversion price for this alcove',
    quoteText: 'Tell us the city and whether you need a curb or a roll-in. We look at the drain and the valve, then send a line-item proposal.',
    cta: 'Request a bathroom estimate',
    faqs: [
        { q: 'How much does a tub to shower conversion cost in Florida?', a: 'The 2025 Sarasota universal-design bath is $41,630 and includes a zero-threshold shower plus the rest of a small bath. A narrower conversion is the proposal after we see the alcove. The midrange bath that still has a tub is $26,113.' },
        { q: 'Is $41,630 the price to swap my tub?', a: 'No. It is the report price for a defined accessible bathroom. A base on the existing drain is a smaller scope. A curbless pan can be a larger one.' },
        { q: 'Do you have to move the drain?', a: 'Not always. If the new base can use the tub drain and the slope works, the trap can stay. A tiled center drain or a linear drain usually means cutting the slab.' },
        { q: 'Why would the pipe go from 1.5 inch to 2 inch?', a: 'A tub trap and a shower trap are not always the same size. If the code and the fixture require the larger trap, the underground pipe changes. The proposal says if that applies.' },
        { q: 'What is a flood test?', a: 'The finished pan is filled and watched before tile goes on, when the waterproofing system or the inspector requires it. It is how a leak is found while it can still be fixed.' },
        { q: 'Does Tampa inspect the shower before tile?', a: 'The city residential list includes a tub or shower set inspection before the walls are covered. Other jurisdictions use their own lists. We book the one on the permit.' },
        { q: 'Who sets the valve?', a: 'A licensed plumbing specialty trade partner. Brothers Remodelers coordinates the bathroom under CGC1542451.' },
        { q: 'When is the glass measured?', a: 'After the tile is finished, so the panel meets the curb or the linear drain that was actually built.' },
        { q: 'Is curbless included in every conversion?', a: 'No. Curbless needs a recess or a ramp. If the slab cannot do either, the honest shower has a curb. That choice is written in the proposal.' },
        { q: 'Can I keep a tub instead?', a: 'Yes. Bathtub replacement is a different page. The midrange Sarasota bath row still includes a tub, at $26,113 for that defined room.' },
        { q: 'Do I need a permit?', a: 'Yes when the valve or the drain changes. A same-location trim swap is confirmed with the building department rather than assumed.' },
        { q: 'How long is the bathroom down?', a: 'A base on the old drain is shorter than a slab cut, a pan, and tile. The schedule follows the scope.' },
        { q: 'What warranty applies?', a: 'Two years on workmanship, plus manufacturer warranties on the valve, the membrane or base, and the glass.' },
        { q: 'Can the conversion be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'Which page explains a roll-in shower?', a: 'The curbless and roll-in showers page. This page stays on cost and on the drain.' },
    ],
    related: [
        { label: 'Tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Curbless showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/' },
        { label: 'Shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/' },
        { label: 'Bathtub replacement', to: '/services/bathroom-remodeling/bathtub-replacement/' },
        { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
    ],
};
