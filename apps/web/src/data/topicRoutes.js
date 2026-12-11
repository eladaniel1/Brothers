// Paths for the hand-written topic pages. Kept separate from the page copy so
// the client entry can route them without downloading every paragraph.

export const topicRoutes = [
    '/services/cabinet-refacing',
    '/services/outdoor-kitchens',
    '/services/bathroom-remodeling/tub-to-shower-conversion',
    '/services/bathroom-remodeling/walk-in-showers',
    '/services/bathroom-remodeling/walk-in-tubs',
    '/services/sunrooms-lanais',
    '/services/garage-conversions',
    '/services/whole-home-remodeling',
    '/services/windows/impact-windows',
    '/services/home-additions/tampa',
    '/services/kitchen-remodeling/venice',
    '/services/bathroom-remodeling/venice',
    '/services/cabinet-refacing/tampa',
    '/services/accessory-dwelling-units/tampa',
    '/services/outdoor-kitchens/sarasota',
    '/services/kitchen-remodeling/palm-harbor',
    '/services/home-additions/st-petersburg',
    '/services/stucco/tampa',
    '/services/flooring/tampa',
    '/services/painting/tampa',
    '/guides/kitchen-remodel-cost',
    '/guides/bathroom-remodel-cost',
    '/services/flooring/luxury-vinyl-plank',
    '/services/driveways/paver-patios',
    '/services/windows/hurricane-shutters-vs-impact-windows',
    '/guides/tankless-water-heater-cost-florida',
    '/guides/water-heater-replacement-cost-florida',
    '/services/flooring/tile-installation',
    '/services/bathroom-remodeling/curbless-roll-in-showers',
    '/guides/window-replacement-cost-florida',
    '/guides/garage-door-replacement-cost-florida',
    '/guides/foundation-repair-cost-florida',
    '/services/bathroom-remodeling/shower-door-installation',
    '/services/kitchen-remodeling/countertop-installation',
    '/services/accessory-dwelling-units/in-law-suites',
    '/guides/inground-pool-cost-florida',
    '/guides/whole-house-generator-cost-florida',
];

const link = (label, to) => ({ label, to });

export const topicIndex = [
    { group: 'Services', label: 'Cabinet refacing', to: '/services/cabinet-refacing/', blurb: 'New doors and drawer fronts on cabinet boxes that are still sound.' },
    { group: 'Services', label: 'Outdoor kitchens', to: '/services/outdoor-kitchens/', blurb: 'Covered cooking, sinks and power for Tampa and Sarasota yards.' },
    { group: 'Services', label: 'Tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/', blurb: 'Replace a tub with a waterproofed shower, including a low step when the floor allows.' },
    { group: 'Services', label: 'Walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/', blurb: 'Walk-in, curbless and zero-entry showers with the pan waterproofed before tile.' },
    { group: 'Services', label: 'Walk-in tubs', to: '/services/bathroom-remodeling/walk-in-tubs/', blurb: 'A door and a low step for bathing in place, planned with the rest of the bathroom.' },
    { group: 'Services', label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/', blurb: 'Florida rooms, sunroom additions, screen enclosures and lanai enclosures.' },
    { group: 'Services', label: 'Garage conversions', to: '/services/garage-conversions/', blurb: 'Turn a garage into living space, or into an accessory dwelling when zoning allows.' },
    { group: 'Services', label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/', blurb: 'A whole house remodel sequenced as one permitted project.' },
    { group: 'Services', label: 'Hurricane impact window installation', to: '/services/windows/impact-windows/', blurb: 'Impact-rated glazing where the Florida Building Code requires opening protection.' },
    { group: 'Cities', label: 'Home additions in Tampa', to: '/services/home-additions/tampa/', blurb: 'Additions permitted through the City of Tampa or Hillsborough County, depending on the parcel.' },
    { group: 'Cities', label: 'Kitchen remodeling in Venice', to: '/services/kitchen-remodeling/venice/', blurb: 'Kitchens on Venice Island and in the inland communities, permitted with the city or Sarasota County.' },
    { group: 'Cities', label: 'Bathroom remodeling in Venice', to: '/services/bathroom-remodeling/venice/', blurb: 'Bathrooms in Venice, including tub-to-shower work, permitted with the city or Sarasota County.' },
    { group: 'Cities', label: 'Cabinet refacing in Tampa', to: '/services/cabinet-refacing/tampa/', blurb: 'New cabinet doors on Tampa houses, permitted with the city or Hillsborough County when the kitchen changes more than the faces.' },
    { group: 'Cities', label: 'ADUs in Tampa', to: '/services/accessory-dwelling-units/tampa/', blurb: 'Accessory dwelling units inside the City of Tampa, checked against the city ADU map before a unit is drawn.' },
    { group: 'Cities', label: 'Outdoor kitchens in Sarasota', to: '/services/outdoor-kitchens/sarasota/', blurb: 'Built-in outdoor kitchens in the City of Sarasota or unincorporated Sarasota County, with gas and power planned for the coast.' },
    { group: 'Cities', label: 'Kitchen remodeling in Palm Harbor', to: '/services/kitchen-remodeling/palm-harbor/', blurb: 'Kitchens in unincorporated Palm Harbor, permitted by Pinellas County.' },
    { group: 'Cities', label: 'Home additions in St. Petersburg', to: '/services/home-additions/st-petersburg/', blurb: 'Additions permitted by the City of St. Petersburg, including low-lying neighborhoods where flood rules apply.' },
    { group: 'Cities', label: 'Stucco in Tampa', to: '/services/stucco/tampa/', blurb: 'Stucco repair and new stucco on Tampa houses, detailed for wind-driven rain.' },
    { group: 'Cities', label: 'Flooring in Tampa', to: '/services/flooring/tampa/', blurb: 'Tile and plank floors on Tampa slabs, with moisture checked before the floor goes down.' },
    { group: 'Cities', label: 'Painting in Tampa', to: '/services/painting/tampa/', blurb: 'Interior and exterior paint on Tampa houses, with prep matched to stucco, humidity, and sun.' },
    { group: 'Guides', label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/', blurb: 'National cost benchmarks for a kitchen remodel, and what changes the price in Tampa Bay.' },
    { group: 'Guides', label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/', blurb: 'National cost benchmarks for a bathroom remodel, and what changes the price in Tampa.' },
    { group: 'Services', label: 'Luxury vinyl plank', to: '/services/flooring/luxury-vinyl-plank/', blurb: 'Wood-look plank on Tampa Bay and Sarasota slabs, after a moisture test.' },
    { group: 'Services', label: 'Paver patios', to: '/services/driveways/paver-patios/', blurb: 'Paver patios and pool decks on a compacted base, with drainage planned first.' },
    { group: 'Services', label: 'Shutters vs impact windows', to: '/services/windows/hurricane-shutters-vs-impact-windows/', blurb: 'A comparison of hurricane shutters and impact windows. We install the impact glass.' },
    { group: 'Guides', label: 'Tankless water heater cost', to: '/guides/tankless-water-heater-cost-florida/', blurb: 'Gas versus electric tankless heaters, warm inlet water, and what changes the installed price.' },
    { group: 'Guides', label: 'Water heater replacement cost', to: '/guides/water-heater-replacement-cost-florida/', blurb: 'Tank, heat-pump, and tankless replacement, plus pan, relief valve, and garage rules.' },
    { group: 'Services', label: 'Tile floor installation', to: '/services/flooring/tile-installation/', blurb: 'Porcelain and ceramic tile on Tampa Bay and Sarasota slabs, after flatness and crack isolation are settled.' },
    { group: 'Services', label: 'Curbless and roll-in showers', to: '/services/bathroom-remodeling/curbless-roll-in-showers/', blurb: 'Zero-threshold showers on a slab: recess or ramp, linear drain, and grab-bar blocking.' },
    { group: 'Guides', label: 'Window replacement cost', to: '/guides/window-replacement-cost-florida/', blurb: 'Why a Sarasota vinyl benchmark is not an impact-window price in Tampa Bay.' },
    { group: 'Guides', label: 'Garage door replacement cost', to: '/guides/garage-door-replacement-cost-florida/', blurb: 'Why an insulated-door benchmark is not a wind-rated Florida garage door price.' },
    { group: 'Guides', label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/', blurb: 'Sandy soil, karst, sinkhole testing, and engineer-sealed repair pricing.' },
    { group: 'Services', label: 'Shower door installation', to: '/services/bathroom-remodeling/shower-door-installation/', blurb: 'Frameless, semi-frameless, and bypass doors in tempered safety glass, templated after the tile.' },
    { group: 'Services', label: 'Countertop installation', to: '/services/kitchen-remodeling/countertop-installation/', blurb: 'Quartz, granite, quartzite, and porcelain, templated after the cabinets are level.' },
    { group: 'Services', label: 'In-law suites', to: '/services/accessory-dwelling-units/in-law-suites/', blurb: 'A family suite, attached or detached, drawn only after the kitchen rules for that parcel are read.' },
    { group: 'Guides', label: 'Inground pool cost', to: '/guides/inground-pool-cost-florida/', blurb: 'Shell, water table, barrier rules, and deck. The written proposal is the local price.' },
    { group: 'Guides', label: 'Whole-house generator cost', to: '/guides/whole-house-generator-cost-florida/', blurb: 'Fuel, transfer switch, flood elevation, and permits. The written proposal is the local price.' },
];

export const hubLinks = {
    kitchen: {
        heading: 'More kitchen pages',
        links: [
            link('Cabinet refacing', '/services/cabinet-refacing/'),
            link('Kitchen remodel cost', '/guides/kitchen-remodel-cost/'),
            link('Kitchen remodeling in Venice, FL', '/services/kitchen-remodeling/venice/'),
            link('Kitchen remodeling in Palm Harbor', '/services/kitchen-remodeling/palm-harbor/'),
            link('Outdoor kitchens', '/services/outdoor-kitchens/'),
            link('Outdoor kitchens in Sarasota', '/services/outdoor-kitchens/sarasota/'),
            link('Cabinet refacing in Tampa', '/services/cabinet-refacing/tampa/'),
            link('Countertop installation', '/services/kitchen-remodeling/countertop-installation/'),
        ],
    },
    bathroom: {
        heading: 'Bathroom projects',
        links: [
            link('Tub to shower conversion', '/services/bathroom-remodeling/tub-to-shower-conversion/'),
            link('Walk-in showers', '/services/bathroom-remodeling/walk-in-showers/'),
            link('Curbless and roll-in showers', '/services/bathroom-remodeling/curbless-roll-in-showers/'),
            link('Shower door installation', '/services/bathroom-remodeling/shower-door-installation/'),
            link('Walk-in tubs', '/services/bathroom-remodeling/walk-in-tubs/'),
            link('Bathroom remodel cost', '/guides/bathroom-remodel-cost/'),
            link('Bathroom remodeling in Venice, FL', '/services/bathroom-remodeling/venice/'),
        ],
    },
    additions: {
        heading: 'Addition pages',
        links: [
            link('Home additions in Tampa', '/services/home-additions/tampa/'),
            link('Home additions in St. Petersburg', '/services/home-additions/st-petersburg/'),
            link('Sunrooms and lanais', '/services/sunrooms-lanais/'),
            link('Whole-home remodeling', '/services/whole-home-remodeling/'),
            link('Garage conversions', '/services/garage-conversions/'),
        ],
    },
    windows: {
        heading: 'Window pages',
        links: [
            link('Hurricane impact window installation', '/services/windows/impact-windows/'),
            link('Hurricane shutters vs impact windows', '/services/windows/hurricane-shutters-vs-impact-windows/'),
            link('Window replacement cost', '/guides/window-replacement-cost-florida/'),
            link('Window replacement', '/services/windows/'),
        ],
    },
    'accessory-dwelling-units': {
        heading: 'Related living space',
        links: [
            link('Garage conversions', '/services/garage-conversions/'),
            link('Home additions', '/services/home-additions/'),
            link('ADUs in Tampa', '/services/accessory-dwelling-units/tampa/'),
            link('In-law suites', '/services/accessory-dwelling-units/in-law-suites/'),
        ],
    },
    pools: {
        heading: 'Pool pages',
        links: [
            link('Inground pool cost', '/guides/inground-pool-cost-florida/'),
            link('Paver patios and pool decks', '/services/driveways/paver-patios/'),
            link('Sunrooms and lanais', '/services/sunrooms-lanais/'),
            link('Fencing', '/services/fencing/'),
        ],
    },
    electrical: {
        heading: 'Electrical pages',
        links: [
            link('Whole-house generator cost', '/guides/whole-house-generator-cost-florida/'),
            link('HVAC', '/services/hvac/'),
            link('Plumbing', '/services/plumbing/'),
        ],
    },
    painting: {
        heading: 'Painting pages',
        links: [
            link('Painting in Tampa', '/services/painting/tampa/'),
            link('Stucco in Tampa', '/services/stucco/tampa/'),
        ],
    },
    stucco: {
        heading: 'Stucco pages',
        links: [
            link('Stucco in Tampa', '/services/stucco/tampa/'),
            link('Painting in Tampa', '/services/painting/tampa/'),
            link('Home additions in Tampa', '/services/home-additions/tampa/'),
        ],
    },
    flooring: {
        heading: 'Flooring pages',
        links: [
            link('Luxury vinyl plank', '/services/flooring/luxury-vinyl-plank/'),
            link('Tile floor installation', '/services/flooring/tile-installation/'),
            link('Flooring in Tampa', '/services/flooring/tampa/'),
            link('Kitchen remodeling', '/services/kitchen-remodeling/'),
            link('Bathroom remodeling', '/services/bathroom-remodeling/'),
        ],
    },
    plumbing: {
        heading: 'Plumbing pages',
        links: [
            link('Tankless water heater cost', '/guides/tankless-water-heater-cost-florida/'),
            link('Water heater replacement cost', '/guides/water-heater-replacement-cost-florida/'),
            link('Bathroom remodeling', '/services/bathroom-remodeling/'),
            link('Kitchen remodeling', '/services/kitchen-remodeling/'),
        ],
    },
    'garage-doors': {
        heading: 'Garage door pages',
        links: [
            link('Garage door replacement cost', '/guides/garage-door-replacement-cost-florida/'),
            link('Window replacement cost', '/guides/window-replacement-cost-florida/'),
            link('Epoxy garage floors', '/services/epoxy-flooring/'),
        ],
    },
    'concrete-foundations': {
        heading: 'Concrete pages',
        links: [
            link('Foundation repair cost', '/guides/foundation-repair-cost-florida/'),
            link('FEMA 50 percent rule', '/guides/fema-50-percent-rule/'),
            link('Driveways', '/services/driveways/'),
        ],
    },
    driveways: {
        heading: 'Driveway and patio pages',
        links: [
            link('Paver patios and pool decks', '/services/driveways/paver-patios/'),
            link('Pools', '/services/pools/'),
            link('Sunrooms and lanais', '/services/sunrooms-lanais/'),
            link('Concrete and foundations', '/services/concrete-foundations/'),
        ],
    },
    'general-contracting': {
        heading: 'Whole-home pages',
        links: [
            link('Whole-home remodeling', '/services/whole-home-remodeling/'),
            link('Remodeling costs in Tampa Bay', '/guides/remodeling-cost-tampa-bay/'),
            link('Kitchen remodel cost', '/guides/kitchen-remodel-cost/'),
            link('Bathroom remodel cost', '/guides/bathroom-remodel-cost/'),
        ],
    },
};

export const cityHubLinks = {
    tampa: [
        link('Cabinet refacing in Tampa', '/services/cabinet-refacing/tampa/'),
        link('ADUs in Tampa', '/services/accessory-dwelling-units/tampa/'),
        link('Stucco in Tampa', '/services/stucco/tampa/'),
        link('Flooring in Tampa', '/services/flooring/tampa/'),
        link('Painting in Tampa', '/services/painting/tampa/'),
        link('Home additions in Tampa', '/services/home-additions/tampa/'),
    ],
    'st-petersburg': [
        link('Home additions in St. Petersburg', '/services/home-additions/st-petersburg/'),
    ],
    sarasota: [
        link('Outdoor kitchens in Sarasota', '/services/outdoor-kitchens/sarasota/'),
    ],
    'palm-harbor': [
        link('Kitchen remodeling in Palm Harbor', '/services/kitchen-remodeling/palm-harbor/'),
    ],
};
