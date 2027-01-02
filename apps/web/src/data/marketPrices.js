// Published market prices for the cost guides, each read at its source on 2026-12-24,
// 2026-12-26 and 2026-12-27 for the guides in batch10,
// 2026-12-28 for the guides in batch11, 2026-12-29 for AC, impact windows, fences, panels and solar,
// 2026-12-30 for wall removal, or 2026-12-31 for wind mitigation inspections.
// These are other publishers' figures, never Brothers Remodelers' own prices.
export const PRICES_CHECKED = '2026-12-24';

export const SRC = {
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
    rescreen2h: { href: 'https://2hrescreening.com/pool-cage-cost-guide-prices-by-size-style-materials/', label: '2H Rescreening, pool cage prices in Sarasota, Manatee and Charlotte counties (September 2026)' },
    screenFactory: { href: 'https://screen-factory-florida.com/blog/cost-of-screen-enclosures-in-florida-2026-market-analysis/', label: 'Screen Factory, cost of screen enclosures in Florida (July 31, 2026)' },
    oldHouseGarage: { href: 'https://www.thisoldhouse.com/garages/garage-conversion-cost', label: 'This Old House, garage conversion cost (national, June 12, 2026)' },
    angiAddBath: { href: 'https://www.angi.com/articles/how-much-does-it-cost-add-bathroom/fl/tampa', label: 'Angi, cost to add a bathroom in Tampa (August 3, 2026)' },
    latestPavers: { href: 'https://latestcost.com/paver-cost-per-square-foot-florida/', label: 'LatestCost, paver cost per square foot in Florida (September 25, 2026)' },
    angiPatio: { href: 'https://www.angi.com/articles/how-much-does-it-cost-install-patio/fl/tampa', label: 'Angi, patio installation cost in Tampa (March 18, 2026)' },
    homeGuideShower: { href: 'https://homeguide.com/costs/walk-in-shower-cost', label: 'HomeGuide, walk-in shower cost (national, article dated September 14, 2023)' },
    angiRefacing: { href: 'https://www.angi.com/articles/how-much-does-cabinet-refacing-cost/fl/tampa', label: 'Angi, cabinet resurfacing cost in Tampa (March 27, 2026)' },
    fixrRefacing: { href: 'https://www.fixr.com/costs/custom-cabinet-refacing', label: 'Fixr, cabinet refacing cost (national, January 26, 2026)' },
    homeGuidePergola: { href: 'https://homeguide.com/costs/pergola-cost', label: 'HomeGuide, pergola cost (national, article dated October 1, 2024)' },
    homeGuideLouvered: { href: 'https://www.homeguide.com/costs/louvered-pergola-cost', label: 'HomeGuide, louvered pergola cost (national, February 10, 2026)' },
    angiStucco: { href: 'https://match.angi.com/tloc/Tampa-FL/Traditional-Stucco-Repair-or-Partially-Replace', label: 'Angi, stucco repair cost in Tampa (undated, checked December 2026)' },
    homeGuideStucco: { href: 'https://homeguide.com/costs/stucco-repair-cost', label: 'HomeGuide, stucco repair cost (national, February 9, 2026)' },
    costBuildAdu: { href: 'https://www.costtobuildhouse.com/adu-cost-in-florida', label: 'Cost to Build House, ADU cost in Florida (labeled 2027 data)' },
    homeGuideAdu: { href: 'https://homeguide.com/costs/adu-cost', label: 'HomeGuide, ADU cost (national, article dated November 13, 2023)' },
    angiOutdoorKitchen: { href: 'https://www.angi.com/articles/how-much-does-outdoor-kitchen-cost.htm', label: 'Angi, outdoor kitchen cost (national, undated, checked December 2026)' },
    homeGuideOutdoorKitchen: { href: 'https://homeguide.com/costs/outdoor-kitchen-cost', label: 'HomeGuide, outdoor kitchen cost (national, December 31, 2025)' },
    fixrOutdoorKitchen: { href: 'https://www.fixr.com/costs/outdoor-kitchen', label: 'Fixr, outdoor kitchen cost (national, February 7, 2025)' },
    angiSecondStory: { href: 'https://www.angi.com/articles/cost-add-second-story.htm', label: 'Angi, second-story addition cost (national, September 21, 2026)' },
    homeGuideSecondStory: { href: 'https://homeguide.com/costs/cost-to-add-a-second-story', label: 'HomeGuide, cost to add a second story (national, article dated October 13, 2023)' },
    angiPoolRemodel: { href: 'https://www.angi.com/articles/pool-remodel-cost/fl/tampa', label: 'Angi, pool remodel cost in Tampa (undated, checked December 2026)' },
    angiResurface: { href: 'https://www.angi.com/articles/how-much-does-it-cost-resurface-swimming-pool.htm', label: 'Angi, pool resurfacing cost (national, October 23, 2026)' },
    homeGuideResurface: { href: 'https://homeguide.com/costs/pool-resurfacing-cost', label: 'HomeGuide, pool resurfacing cost (national, April 25, 2025)' },
    angiWall: { href: 'https://www.angi.com/articles/how-much-does-it-cost-remove-wall.htm', label: 'Angi, wall removal cost (national, titled 2025 data)' },
    homeGuideWall: { href: 'https://homeguide.com/costs/cost-to-remove-a-wall', label: 'HomeGuide, cost to remove a wall (national, October 3, 2023)' },
    angiWindInspection: { href: 'https://angi.com/articles/wind-mitigation-inspection-cost.htm', label: 'Angi, wind mitigation inspection cost (national, undated, checked December 2026)' },
    kinWindInspection: { href: 'https://www.kin.com/blog/florida-wind-mitigation-requirements/', label: 'Kin, Florida wind mitigation requirements (July 27, 2026)' },
    oldHouseStucco: { href: 'https://www.thisoldhouse.com/siding/stucco-repair-cost', label: 'This Old House, stucco repair cost (national, June 5, 2026)' },
    angiAc: { href: 'https://www.angi.com/articles/how-much-does-installing-new-ac-cost/fl/tampa', label: 'Angi, AC replacement cost in Tampa (undated, checked December 2026)' },
    homeGuideAc: { href: 'https://homeguide.com/costs/furnace-and-ac-replacement-cost-tampa', label: 'HomeGuide, furnace and AC replacement cost in Tampa (November 19, 2026)' },
    angiAcRepair: { href: 'https://match.angi.com/tloc/TAMPA-FL/Central-A-C-Service-or-Repair', label: 'Angi, central AC repair cost in Tampa (undated, checked December 2026)' },
    hvacCom: { href: 'https://www.hvac.com/expert-advice/air-conditioner-repair-cost-tampa', label: 'HVAC.com, AC repair cost in Tampa (July 31, 2023)' },
    angiWindows: { href: 'https://www.angi.com/articles/how-much-does-window-replacement-cost/fl/tampa', label: 'Angi, window replacement cost in Tampa (undated, checked December 2026)' },
    angiImpact: { href: 'https://www.angi.com/articles/impact-windows-cost.htm', label: 'Angi, impact window cost (national, October 19, 2026)' },
    angiGarageDoor: { href: 'https://www.angi.com/articles/garage-door-replacement-cost/fl/tampa', label: 'Angi, garage door replacement cost in Tampa (undated, checked December 2026)' },
    angiVinylFence: { href: 'https://www.angi.com/articles/vinyl-fence-cost/fl/tampa', label: 'Angi, vinyl fence cost in Tampa (undated, checked December 2026)' },
    homeGuideFence: { href: 'https://www.homeguide.com/costs/fence-installation-cost', label: 'HomeGuide, fence installation cost (national, February 3, 2026)' },
    angiPanel: { href: 'https://www.angi.com/articles/cost-replace-circuit-breaker-box/fl/tampa', label: 'Angi, electrical panel replacement cost in Tampa (undated, checked December 2026)' },
    energySage: { href: 'https://www.energysage.com/local-data/solar-panel-cost/fl/hillsborough-county/tampa', label: 'EnergySage, cost of solar panels in Tampa (December 18, 2026)' },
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

export const poolCagePrices = section({
    h2: 'Published pool cage prices in Florida',
    intro: 'The Sarasota figures come from a local screen company that publishes its price ranges. The Florida figures come from an enclosure builder that covers the state.',
    caption: 'Published pool cage and screen enclosure prices',
    columns: ['Job', 'Published price', 'Area'],
    rows: [
        ['New pool cage', '$12,000 to $25,000', 'Sarasota, Manatee, Charlotte'],
        ['Large or open-view cage', '$25,000 to $35,000 or more', 'Sarasota, Manatee, Charlotte'],
        ['New cage, per square foot installed', '$12 to $25', 'Florida'],
        ['New cage of about 1,500 square feet', 'About $23,000', 'Florida'],
        ['Rescreen the whole cage', '$1,200 to $3,500', 'Sarasota, Manatee, Charlotte'],
        ['Repair one panel', '$150 to $650', 'Sarasota, Manatee, Charlotte'],
        ['Screened lanai or screen room', '$8,000 to $20,000', 'Sarasota, Manatee, Charlotte'],
    ],
    note: 'You may see national averages of $3,000 to $7,000 for a pool cage. The Sarasota guide points out that those figures mix repairs with new cages and leave out Florida permit requirements.',
    sources: [SRC.rescreen2h, SRC.screenFactory],
});

export const garageConversionPrices = section({
    h2: 'Published garage conversion prices by room',
    intro: 'We found no dependable Tampa Bay average for garage conversions, so these figures are national. Use them to compare one kind of room with another.',
    caption: 'Published garage conversion prices',
    columns: ['Room', 'Published price', 'Area'],
    rows: [
        ['All conversions', '$9,659 to $51,659, average $30,659', 'National'],
        ['Home office', '$8,200 to $14,700', 'National'],
        ['Home gym', '$8,700 to $15,900', 'National'],
        ['Bedroom', '$10,400 to $17,800', 'National'],
        ['Living room', '$12,300 to $19,600', 'National'],
        ['Studio apartment or ADU', '$31,500 to $73,200', 'National'],
    ],
    note: 'The guide also itemizes a 280 square foot bedroom with a half bath in the Southeast at $20,729. Impact-rated openings, a raised floor or a long run to the drain would add to that here.',
    sources: [SRC.oldHouseGarage],
});

export const addBathroomPrices = section({
    h2: 'Published prices to add a bathroom in Tampa',
    intro: 'These figures come from Angi’s 2026 guide for Tampa, with one Sarasota project from the 2025 Cost vs. Value Report beside them.',
    caption: 'Published prices to add a bathroom',
    columns: ['Bathroom', 'Published price', 'Source guide'],
    rows: [
        ['Any new bathroom', '$5,045 to $75,675, average $35,315', 'Tampa'],
        ['In existing space, per square foot', '$250 to $340', 'Tampa'],
        ['As an addition, per square foot', '$475 to $725', 'Tampa'],
        ['Half bath', '$5,500 to $15,000', 'Tampa'],
        ['Three-quarter bath, with a shower', '$8,500 to $28,000', 'Tampa'],
        ['Full bath', '$13,000 to $58,000', 'Tampa'],
        ['Primary bath', '$28,000 to $105,000', 'Tampa'],
        ['Addition, midrange, 6 by 8 feet', '$59,424', 'Sarasota'],
    ],
    note: 'The ranges are wide because they cover both a small room beside existing pipes and a new room outside the house. Decide which of the two you are planning before you use a number.',
    sources: [SRC.angiAddBath, SRC.costVsValue],
});

export const paverPatioPrices = section({
    h2: 'Published paver patio prices in Tampa and Florida',
    intro: 'Two 2026 guides broadly agree, one for the whole state and one for Tampa.',
    caption: 'Published paver patio prices, installed',
    columns: ['Patio', 'Published price', 'Area'],
    rows: [
        ['Pavers, per square foot', '$10 to $25, average $16', 'Florida'],
        ['Most standard jobs, per square foot', '$13 to $20', 'Florida'],
        ['Concrete or brick pavers, per square foot', '$15 to $25', 'Tampa'],
        ['Poured concrete, for comparison, per square foot', '$10 to $18', 'Tampa'],
        ['300 square foot paver patio', '$3,000 to $7,500, average $4,800', 'Florida'],
    ],
    note: 'Angi’s average for a patio in Tampa is $3,344, but that includes gravel and plain concrete, so it is low for pavers.',
    sources: [SRC.latestPavers, SRC.angiPatio],
});

export const walkInShowerPrices = section({
    h2: 'Published walk-in shower prices in Tampa',
    intro: 'The Tampa figures come from Angi. The national figures from HomeGuide separate ready-made showers from custom tile.',
    caption: 'Published walk-in shower prices, installed',
    columns: ['Shower', 'Published price', 'Area'],
    rows: [
        ['All shower types', '$6,773 to $12,476, average $9,611', 'Tampa'],
        ['Walk-in shower', '$1,315 to $9,160', 'Tampa'],
        ['Tiled walk-in shower', '$2,400 to $20,040', 'Tampa'],
        ['Accessible shower', '$2,005 to $9,830', 'Tampa'],
        ['Prefab walk-in shower', '$1,000 to $8,000', 'National'],
        ['Custom tile walk-in shower', '$3,500 to $15,000', 'National'],
    ],
    note: 'The low end of each range is a small ready-made unit on an existing drain. It is not the price of a tiled primary shower, so match the type before you compare a quote.',
    sources: [SRC.angiShower, SRC.homeGuideShower, SRC.costVsValue],
});

export const cabinetRefacingPrices = section({
    h2: 'Published cabinet refacing prices',
    intro: 'Angi’s Tampa averages mix refacing with painting and refinishing, so its refacing row is the one to compare. Fixr’s figures are national and cover refacing alone.',
    caption: 'Published cabinet refacing prices',
    columns: ['Job', 'Published price', 'Source guide'],
    rows: [
        ['Refacing, new doors and veneer', '$4,250 to $14,300', 'Angi, Tampa'],
        ['All cabinet resurfacing', '$3,059 to $8,057, average $5,532', 'Angi, Tampa'],
        ['Resurfacing, per linear foot', '$160 to $475', 'Angi, Tampa'],
        ['Refacing', '$3,000 to $13,500, average $8,250', 'Fixr, national'],
        ['Refacing, per linear foot', '$100 to $450, average $275', 'Fixr, national'],
        ['Refacing, average per door', '$435', 'Fixr, national'],
    ],
    note: 'Countertops, plumbing and appliances are not part of these figures.',
    sources: [SRC.angiRefacing, SRC.fixrRefacing],
});

export const pergolaPrices = section({
    h2: 'Published pergola prices by type',
    intro: 'We found no dependable Tampa Bay average for pergolas, so these figures are national. The wood and kit prices are older, from 2024.',
    caption: 'Published pergola prices, installed',
    columns: ['Pergola', 'Published price', 'Area'],
    rows: [
        ['Prefab kit, per square foot', '$10 to $40', 'National'],
        ['Custom built, per square foot', '$30 to $65', 'National'],
        ['Louvered, manual, per square foot', '$45 to $110', 'National'],
        ['Louvered, motorized, per square foot', '$55 to $125', 'National'],
        ['Custom built, 12 by 12 feet', '$4,300 to $9,350', 'National'],
        ['Louvered pergola, average project', '$6,500 to $18,000', 'National'],
    ],
    note: 'Treat these as a starting point for Florida. Engineering, deeper footings and stronger connectors for wind are often not in a national price.',
    sources: [SRC.homeGuidePergola, SRC.homeGuideLouvered],
});

export const stuccoRepairPrices = section({
    h2: 'Published stucco repair prices',
    intro: 'Angi publishes one set of figures for Tampa. The prices by type of damage are national.',
    caption: 'Published stucco repair prices',
    columns: ['Repair', 'Published price', 'Area'],
    rows: [
        ['Typical repair', '$448 to $1,335, average $944', 'Tampa'],
        ['Lowest and highest reported', '$250 to $2,800', 'Tampa'],
        ['Typical repair', '$500 to $1,500, average $1,000', 'National'],
        ['Repair, per square foot', '$8 to $50', 'National'],
        ['Cracks on a 1,500 square foot house', '$400 to $1,500', 'National'],
        ['Water damage', '$1,000 to $4,000', 'National'],
        ['Extensive or water damage, per square foot', '$60 to $120', 'National'],
    ],
    note: 'This Old House also gives an average of $21,000, tied to a 1,500 square foot house. We left it out of the table because it is far above the other guides and does not describe a single damaged spot.',
    sources: [SRC.angiStucco, SRC.homeGuideStucco, SRC.oldHouseStucco],
});

export const aduPrices = section({
    h2: 'Published ADU prices in Sarasota and Tampa',
    intro: 'The Sarasota figure is the job cost of one defined project, so it is the most useful one here. The Tampa figures come from a cost guide that does not explain how it worked them out.',
    caption: 'Published accessory dwelling unit prices',
    columns: ['Unit', 'Published price', 'Area'],
    rows: [
        ['Detached, one bedroom, 660 square feet', '$160,428', 'Sarasota'],
        ['Detached, 600 square feet, basic', '$88,000', 'Tampa'],
        ['Detached, 600 square feet, mid-range', '$134,000', 'Tampa'],
        ['Detached, 600 square feet, high-end', '$210,000', 'Tampa'],
        ['Any type, 600 square feet', '$60,000 to $180,000', 'National'],
        ['Any type, 1,000 square feet', '$100,000 to $300,000', 'National'],
    ],
    note: 'The Sarasota project is a one-story cottage on a slab with a bedroom suite, a bath, a kitchen, a living room, a mini-split and a parking space. It does not include land or a long utility run.',
    sources: [SRC.costVsValue, SRC.costBuildAdu, SRC.homeGuideAdu],
});

export const outdoorKitchenPrices = section({
    h2: 'Published outdoor kitchen prices by size',
    intro: 'We found no independent average for Tampa Bay, so these figures are national.',
    caption: 'Published outdoor kitchen prices, installed',
    columns: ['Kitchen', 'Published price', 'Source guide'],
    rows: [
        ['Most projects', '$6,310 to $26,903, average $16,425', 'Angi'],
        ['Small grill island', '$4,000 to $10,000', 'Angi'],
        ['Medium, with prep space and one or two appliances', '$10,000 to $20,000', 'Angi'],
        ['Large, with a bar and several appliances', '$20,000 to $50,000 or more', 'Angi'],
        ['Prefab modular kit', '$7,000 to $16,000', 'HomeGuide'],
        ['Custom built', '$10,000 to $35,000', 'HomeGuide'],
        ['100 square feet', '$4,000 to $13,000, average $7,500', 'Fixr'],
    ],
    note: 'A patio, a roof and a long gas or water line are usually extra.',
    sources: [SRC.angiOutdoorKitchen, SRC.homeGuideOutdoorKitchen, SRC.fixrOutdoorKitchen],
});

export const secondStoryPrices = section({
    h2: 'Published second-story prices by size',
    intro: 'The Tampa rate comes from a 2026 renovation guide. The Tampa totals are our multiplication of that rate. The national figures are from HomeGuide and Angi.',
    caption: 'Published second-story addition prices',
    columns: ['Addition', 'Published price', 'Area'],
    rows: [
        ['Second story, per square foot', '$250 to $400 or more', 'Tampa'],
        ['500 square feet at that rate', '$125,000 to $200,000', 'Tampa'],
        ['1,000 square feet at that rate', '$250,000 to $400,000', 'Tampa'],
        ['Second story, per square foot', '$200 to $500', 'National'],
        ['1,000 square feet', '$200,000 to $500,000', 'National'],
        ['Average project', '$175,000, most $100,000 to $250,000', 'National'],
    ],
    note: 'The guides disagree. Angi lists $100 to $300 per square foot nationally, below both the Tampa rate and HomeGuide. For a house here, start from the Tampa figure.',
    sources: [SRC.blockAdditions, SRC.angiSecondStory, SRC.homeGuideSecondStory],
});

export const poolResurfacingPrices = section({
    h2: 'Published pool resurfacing prices',
    intro: 'Angi publishes a Tampa range as part of its local pool remodeling guide. The national figures are for resurfacing alone.',
    caption: 'Published pool resurfacing prices',
    columns: ['Job', 'Published price', 'Area'],
    rows: [
        ['Pool resurfacing', '$4,000 to $10,000', 'Tampa'],
        ['Concrete or plaster, per square foot', '$5 to $7', 'Tampa'],
        ['Retiling a pool', '$3,000 to $16,000', 'Tampa'],
        ['Pool remodel, all kinds', '$5,419 to $14,595, average $9,681', 'Tampa'],
        ['Pool resurfacing', '$6,000 to $15,000, average $11,000', 'National'],
    ],
    note: 'Repairs, new tile, lights, water and start-up chemicals can all sit outside these prices.',
    sources: [SRC.angiPoolRemodel, SRC.angiResurface, SRC.homeGuideResurface],
});

export const acPrices = section({
    h2: 'Published AC replacement prices in Tampa',
    intro: 'Two publishers price a Tampa replacement, and their ranges differ. Angi gives a city average. HomeGuide lists installed ranges by type of system.',
    caption: 'Published AC replacement prices in Tampa, installed',
    columns: ['System', 'Published price', 'Source'],
    rows: [
        ['AC replacement, all types', '$4,100 to $7,003, average $5,552', 'Angi'],
        ['Central split-system air conditioner', '$4,500 to $9,500', 'HomeGuide'],
        ['Air-source heat pump', '$5,000 to $12,500', 'HomeGuide'],
        ['Ductless mini-split', '$3,000 to $10,000', 'HomeGuide'],
        ['Packaged unit', '$5,500 to $11,000', 'HomeGuide'],
        ['Duct repair or partial replacement', '$1,500 to $5,000 extra', 'HomeGuide'],
    ],
    note: 'Ask whether a quote replaces the indoor and outdoor units together, and whether the permit, the pad, the drain pan and any duct work are included. Those are common reasons two quotes for the same house do not match.',
    sources: [SRC.angiAc, SRC.homeGuideAc],
});

export const impactWindowPrices = section({
    h2: 'Published impact window prices, next to standard windows',
    intro: 'We found no dependable Tampa Bay average for impact glass alone, so that row is national. The standard-window rows are for Tampa and are not impact-rated.',
    caption: 'Published window prices per window and per project',
    columns: ['Window', 'Published price', 'Area'],
    rows: [
        ['Impact window, per window', '$700 to $2,875', 'National'],
        ['Labor for an impact window, per window', '$100 to $300, up to $600 if hard to reach', 'National'],
        ['Standard replacement window, per window', '$900 average', 'Tampa'],
        ['Standard window replacement, whole project', '$4,720 to $13,960, average $9,330', 'Tampa'],
    ],
    note: 'The publisher is not clear on whether the impact range already includes labor, so allow for both lines. Large openings, a higher design pressure and stucco repair around the frame can add to these figures.',
    sources: [SRC.angiImpact, SRC.angiWindows],
});

export const wallRemovalPrices = section({
    h2: 'What it costs to remove a load-bearing wall',
    intro: 'We found no independent average for Tampa Bay, so these figures are national. The two guides disagree by a wide margin.',
    caption: 'Published wall removal prices',
    columns: ['Job', 'Angi', 'HomeGuide'],
    rows: [
        ['Load-bearing wall, one-story house', '$1,200 to $5,000', '$4,000 to $10,000'],
        ['Load-bearing wall, more than one story', '$3,000 to $10,000', '$9,000 to $15,000'],
        ['Partition that holds up nothing', '$300 to $1,000', '$500 to $2,000'],
        ['Structural engineer', '$200 to $1,400', '$300 to $1,000'],
        ['Steel beam', '$1,300 to $5,000', '$1,000 to $4,000, installed'],
    ],
    note: 'Ask what a price leaves out. Engineering, the permit, moving wires or pipes, and new flooring are common extras. HomeGuide puts a partition at $1,500 to $3,500 once wiring or pipes have to move.',
    sources: [SRC.angiWall, SRC.homeGuideWall],
});

export const windInspectionPrices = section({
    h2: 'What a wind mitigation inspection costs',
    intro: 'This is one of the cheaper inspections, and two publishers agree on the range.',
    caption: 'Published wind mitigation inspection prices',
    columns: ['Inspection', 'Published price', 'Area'],
    rows: [
        ['Wind mitigation alone', '$75 to $150', 'Florida'],
        ['Combined with another inspection', '$150 to $250 total', 'Florida'],
        ['Wind mitigation alone', '$75 to $150, average $100', 'National'],
        ['Combined with a four-point inspection', '$150 to $200 total', 'National'],
    ],
    note: 'A larger house can cost more, because it takes longer to go through.',
    sources: [SRC.kinWindInspection, SRC.angiWindInspection],
});

export const stormUpgradePrices = section({
    h2: 'What the openings cost to protect',
    intro: 'These are published prices for the openings, which is the part a remodeling contractor does. Roof work is priced by a roofer.',
    caption: 'Published prices for storm upgrades to openings',
    columns: ['Upgrade', 'Published price', 'Area'],
    rows: [
        ['Impact window, per window', '$700 to $2,875', 'National'],
        ['Labor for an impact window, per window', '$100 to $300, up to $600 if hard to reach', 'National'],
        ['Single garage door, 8 by 7 feet', '$900 to $2,600', 'Tampa'],
        ['Double garage door, 16 by 7 feet', '$1,500 to $3,900', 'Tampa'],
    ],
    note: 'The garage door prices are not for a wind-rated door. The rating your address needs can add to them.',
    sources: [SRC.angiImpact, SRC.angiGarageDoor],
});

export const sunroomTampaPrices = section({
    h2: 'What sunrooms cost in Tampa',
    intro: 'These are published Tampa ranges from one renovation guide. They are not a Brothers Remodelers quote.',
    caption: 'Published Tampa prices for sunrooms and screened lanais',
    columns: ['Project', 'Published Tampa price'],
    rows: [
        ['Screened lanai, about 200 square feet', '$15,000 to $40,000'],
        ['Three-season sunroom', '$40,000 to $80,000'],
        ['Fully enclosed Florida room', '$100 to $200 per square foot'],
    ],
    note: 'Our sunroom cost guide compares these with national figures and explains what moves the price.',
    sources: [SRC.blockAdditions],
});
