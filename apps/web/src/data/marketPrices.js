// Published market prices for the cost guides, each read at its source on 2026-12-24.
// These are other publishers' figures, never Brothers Remodelers' own prices.
export const PRICES_CHECKED = '2026-12-24';

const SRC = {
    bobVila: { href: 'https://bobvila.com/articles/tankless-water-heater-cost', label: 'Bob Vila, tankless water heater cost (national, modified October 31, 2023)' },
    homeServe: { href: 'https://www.homeserve.com/blog/cost-guide/florida-water-heater-costs', label: 'HomeServe, Florida water heater costs (September 1, 2025)' },
    modernize: { href: 'https://modernize.com/foundations/repair-cost/florida', label: 'Modernize, foundation repair cost in Florida (August 26, 2026)' },
    angiPool: { href: 'https://www.angi.com/articles/how-much-does-it-cost-install-pool/fl/tampa', label: 'Angi, inground pool cost in Tampa (April 5, 2026)' },
    homeGuidePool: { href: 'https://homeguide.com/costs/cost-to-build-a-pool-in-florida', label: 'HomeGuide, cost to build a pool in Florida (August 14, 2025)' },
    powerOutage: { href: 'https://poweroutage.us/generators/whole-house-generator-cost-installed', label: 'PowerOutage.us, installed whole-house generator cost (national, July 14, 2025)' },
    handoff: { href: 'https://www.handoff.ai/construction-costs/install-a-concrete-driveway/tampa-fl', label: 'Handoff, concrete driveway cost in Tampa (2026)' },
    flooringClarity: { href: 'https://www.flooringclarity.com/?p=55637', label: 'Flooring Clarity, paver driveway cost in Florida (November 27, 2026)' },
    oldHouseEpoxy: { href: 'https://www.thisoldhouse.com/flooring/epoxy-floor-cost', label: 'This Old House, epoxy floor cost (national, March 13, 2026)' },
    blockGarage: { href: 'https://www.blockrenovation.com/guides/garage-renovation-in-tampa-fl-costs-tips-local-styles', label: 'Block Renovation, garage renovation in Tampa (April 2026)' },
};

const section = ({ h2, intro, caption, columns, rows, note, sources }) => ({
    h2,
    blocks: [
        { p: intro },
        { table: { caption, columns, rows } },
        { p: note },
        { p: 'These are published market prices, checked in December 2026. They are not a Brothers Remodelers quote. Your price is the written proposal after we see the house.' },
        { sources },
    ],
});

export const tanklessPrices = section({
    h2: 'Published tankless water heater prices',
    intro: 'We found no dependable Tampa Bay average for tankless units, so these figures are national, with one Florida comparison.',
    caption: 'Published tankless water heater prices, installed',
    columns: ['Project', 'Published price', 'Area'],
    rows: [
        ['Tankless water heater, installed', '$1,333 to $3,721, average $2,527', 'National'],
        ['Standard tank replacement, for comparison', '$1,216 average', 'Florida'],
        ['Tankless compared with a tank', 'Roughly twice as much', 'Florida guide'],
    ],
    note: 'The national figure was last updated in 2023, so treat it as a starting point. A larger gas line, a panel upgrade or a new vent can add to it.',
    sources: [SRC.bobVila, SRC.homeServe],
});

export const waterHeaterPrices = section({
    h2: 'Published water heater replacement prices',
    intro: 'This is what one home repair company reports for tank water heaters in Florida, next to its national averages.',
    caption: 'Published water heater prices in Florida and nationally',
    columns: ['Job', 'Florida average', 'National average'],
    rows: [
        ['Replace a tank water heater', '$1,216', '$1,396'],
        ['Repair', '$506', '$359'],
        ['Diagnosis', '$112', '$101'],
    ],
    note: 'The same guide says tankless models cost roughly twice as much as tank models. A heat-pump tank, a new circuit or code updates around the heater can also raise the price.',
    sources: [SRC.homeServe],
});

export const foundationPrices = section({
    h2: 'Published foundation repair prices in Florida and Tampa',
    intro: 'The range is wide because a sealed crack and a row of piers are different jobs. The Tampa rows group the work by how serious the damage is.',
    caption: 'Published foundation repair prices',
    columns: ['Repair', 'Published price', 'Area'],
    rows: [
        ['All foundation repairs', '$4,000 to $13,500, average $8,500', 'Florida'],
        ['Minor repair', '$1,900 to $5,200', 'Tampa'],
        ['Moderate repair', '$6,000 to $14,000', 'Tampa'],
        ['Major repair', '$15,000 to $29,000 or more', 'Tampa'],
        ['Crack repair', '$600 to $3,200', 'Florida guide'],
        ['Slab jacking', '$700 to $2,500', 'Florida guide'],
        ['Piering or underpinning', '$6,500 to $28,000 or more', 'Florida guide'],
    ],
    note: 'Ask whether a quote includes the engineer, the permit and the finish repairs inside the house.',
    sources: [SRC.modernize],
});

export const poolPrices = section({
    h2: 'Published inground pool prices in Tampa and Florida',
    intro: 'Angi publishes a Tampa average, and HomeGuide publishes a Florida range. Both separate the price by the type of shell.',
    caption: 'Published inground pool prices, installed',
    columns: ['Pool type', 'Tampa (Angi)', 'Florida (HomeGuide)'],
    rows: [
        ['All inground pools', '$47,736 to $91,805, average $69,451', '$35,000 to $120,000'],
        ['Vinyl liner', '$40,000 to $75,000', '$35,000 to $80,000'],
        ['Fiberglass', '$55,000 to $100,000', '$45,000 to $100,000'],
        ['Concrete', '$65,000 to $120,000', '$50,000 to $120,000'],
    ],
    note: 'Dewatering, engineering, a larger deck and a screen enclosure can each add to these figures. Ask which of them a quote includes.',
    sources: [SRC.angiPool, SRC.homeGuidePool],
});

export const generatorPrices = section({
    h2: 'Published whole-house generator prices',
    intro: 'We found no dependable Tampa Bay average, so these are national installed prices. The size rows come from specific models in the same guide.',
    caption: 'Published whole-house generator prices, installed',
    columns: ['Generator', 'Published price', 'Area'],
    rows: [
        ['Whole-house generator, all sizes', '$7,000 to $15,000', 'National'],
        ['14 kW models', '$7,000 to $12,000', 'National'],
        ['20 kW models', '$9,000 to $16,000', 'National'],
        ['22 kW models', '$10,000 to $14,000', 'National'],
    ],
    note: 'A raised platform in a flood zone, a long gas line, a buried propane tank or a panel change can add to these figures.',
    sources: [SRC.powerOutage],
});

export const drivewayPrices = section({
    h2: 'Published driveway prices in Tampa and Florida',
    intro: 'The concrete figures are for Tampa. The paver figures are for Florida as a whole.',
    caption: 'Published driveway prices, installed',
    columns: ['Surface', 'Price per square foot', '500 square foot driveway'],
    rows: [
        ['Concrete, Tampa', '$9.78 to $19.24, average $16.30', '$8,148 average'],
        ['Concrete pavers, Florida', '$12 to $25', 'About $6,000 to $12,500'],
        ['Natural stone or complex pavers, Florida', '$25 to $40 or more', 'Not published'],
    ],
    note: 'The paver source says its prices may leave out demolition, drainage work, retaining walls and permit fees. Ask whether the apron at the street is included too.',
    sources: [SRC.handoff, SRC.flooringClarity],
});

export const epoxyPrices = section({
    h2: 'Published garage floor coating prices',
    intro: 'The square-foot price for epoxy is national. The two-car garage price is for a polyaspartic coating in Tampa.',
    caption: 'Published garage floor coating prices, professionally installed',
    columns: ['Job', 'Published price', 'Area'],
    rows: [
        ['Epoxy floor, per square foot', '$3 to $12, materials and labor', 'National'],
        ['Polyaspartic coating, two-car garage', '$1,500 to $4,000', 'Tampa'],
        ['Surface grinding and crack repair', '$400 to $900 extra', 'Tampa'],
    ],
    note: 'Slab moisture and old coatings are the usual reasons a price lands at the high end.',
    sources: [SRC.oldHouseEpoxy, SRC.blockGarage],
});
