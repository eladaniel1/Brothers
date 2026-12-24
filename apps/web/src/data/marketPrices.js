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
    angiSewer: { href: 'https://www.angi.com/articles/how-much-does-installing-sewer-line-cost/fl/tampa', label: 'Angi, sewer line installation cost in Tampa (checked December 2026)' },
    oldHouseSewer: { href: 'https://www.thisoldhouse.com/plumbing/sewer-line-replacement-cost', label: 'This Old House, sewer line replacement cost (national, March 30, 2026)' },
    blockAdditions: { href: 'https://www.blockrenovation.com/guides/tampa-home-additions-local', label: 'Block Renovation, home additions in Tampa (April 2026)' },
    homeGuideSunroom: { href: 'https://homeguide.com/costs/florida-room-cost', label: 'HomeGuide, Florida room and sunroom cost (August 22, 2025)' },
    costVsValue: { href: 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/', label: 'Journal of Light Construction, 2025 Cost vs. Value Report, Sarasota' },
    cmkShower: { href: 'https://www.cmkconstructioninc.com/tub-to-shower-conversion/', label: 'CMK Construction, tub-to-shower conversion prices in Tampa Bay (February 13, 2026)' },
    angiShower: { href: 'https://www.angi.com/articles/how-much-does-shower-installation-cost/fl/tampa', label: 'Angi, shower installation cost in Tampa (checked December 2026)' },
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

export const sewerPrices = section({
    h2: 'Published sewer line prices in Tampa',
    intro: 'Angi publishes a Tampa average. The prices by method are national, because we found no dependable local figure for them.',
    caption: 'Published sewer line prices',
    columns: ['Job', 'Published price', 'Area'],
    rows: [
        ['Sewer line installation', '$1,732 to $4,586, average $3,118', 'Tampa'],
        ['Sewer line replacement', '$1,390 to $5,320, average $3,320', 'National'],
        ['Dug trench, per foot', '$50 to $200', 'National'],
        ['Trenchless, per foot', '$60 to $250', 'National'],
    ],
    note: 'Length changes the total quickly. At the national per-foot prices, 60 feet works out to $3,000 to $12,000 dug and $3,600 to $15,000 trenchless. Cutting a slab, repairing a driveway or working in the street can add to that.',
    sources: [SRC.angiSewer, SRC.oldHouseSewer],
});

export const sunroomPrices = section({
    h2: 'Published sunroom and Florida room prices',
    intro: 'The Tampa figures come from one renovation guide. The HomeGuide figures cover sunrooms more broadly, and their low end is far lower.',
    caption: 'Published sunroom, Florida room and lanai prices',
    columns: ['Project', 'Tampa (Block Renovation)', 'HomeGuide'],
    rows: [
        ['Screened lanai, about 200 square feet', '$15,000 to $40,000', 'Not compared'],
        ['Three-season sunroom', '$40,000 to $80,000', '$8,000 to $50,000, or $80 to $230 per square foot'],
        ['Four-season room', 'Not published', '$20,000 to $80,000, or $200 to $400 per square foot'],
        ['Fully enclosed Florida room', '$100 to $200 per square foot', '$80 to $400 per square foot for all types'],
    ],
    note: 'The two guides disagree because they describe different rooms. Compare the foundation, the glass and the cooling before you compare the totals.',
    sources: [SRC.blockAdditions, SRC.homeGuideSunroom],
});

export const additionPrices = section({
    h2: 'Published home addition prices in Tampa and Sarasota',
    intro: 'The Tampa figures are ranges from a 2026 renovation guide. The Sarasota figures are job costs for three defined projects in the 2025 Cost vs. Value Report.',
    caption: 'Published home addition prices',
    columns: ['Project', 'Published price', 'Area'],
    rows: [
        ['Ground-floor addition, per square foot', '$120 to $250', 'Tampa'],
        ['Second-story addition, per square foot', '$250 to $400 or more', 'Tampa'],
        ['Primary suite with a bathroom', '$80,000 to $130,000', 'Tampa'],
        ['Primary suite, midrange, 24 by 16 feet', '$165,185', 'Sarasota'],
        ['Primary suite, upscale', '$339,565', 'Sarasota'],
        ['Bathroom addition, midrange, 6 by 8 feet', '$59,424', 'Sarasota'],
    ],
    note: 'At the Tampa rate, a 400 square foot ground-floor addition works out to $48,000 to $100,000. A bathroom, a new electrical panel or a raised floor in a flood zone can push it higher.',
    sources: [SRC.blockAdditions, SRC.costVsValue],
});

export const tubShowerPrices = section({
    h2: 'Published tub-to-shower conversion prices in Tampa Bay',
    intro: 'The tiers come from a Tampa Bay contractor that publishes its prices. The Angi range is a second Tampa figure to check them against.',
    caption: 'Published tub-to-shower conversion prices',
    columns: ['Conversion', 'Published price', 'Area'],
    rows: [
        ['Budget', '$3,500 to $6,000', 'Tampa Bay'],
        ['Mid-range', '$6,000 to $12,000', 'Tampa Bay'],
        ['Premium', '$12,000 to $18,000 or more', 'Tampa Bay'],
        ['All conversions, second source', '$1,375 to $9,160', 'Tampa'],
    ],
    note: 'Moving the drain, custom tile and a shower with no curb are the usual reasons a job lands in the higher tiers.',
    sources: [SRC.cmkShower, SRC.angiShower],
});
