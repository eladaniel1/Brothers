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
    '/guides/kitchen-remodel-cost',
    '/guides/bathroom-remodel-cost',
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
    { group: 'Services', label: 'Impact windows', to: '/services/windows/impact-windows/', blurb: 'Impact-rated glazing where the Florida Building Code requires opening protection.' },
    { group: 'Cities', label: 'Home additions in Tampa', to: '/services/home-additions/tampa/', blurb: 'Additions permitted through the City of Tampa or Hillsborough County, depending on the parcel.' },
    { group: 'Cities', label: 'Kitchen remodeling in Venice', to: '/services/kitchen-remodeling/venice/', blurb: 'Kitchens on Venice Island and in the inland communities, permitted with the city or Sarasota County.' },
    { group: 'Cities', label: 'Bathroom remodeling in Venice', to: '/services/bathroom-remodeling/venice/', blurb: 'Bathrooms in Venice, including tub-to-shower work, permitted with the city or Sarasota County.' },
    { group: 'Guides', label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/', blurb: 'National cost benchmarks for a kitchen remodel, and what changes the price in Tampa Bay.' },
    { group: 'Guides', label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/', blurb: 'National cost benchmarks for a bathroom remodel, and what changes the price in Tampa.' },
];

export const hubLinks = {
    kitchen: {
        heading: 'More kitchen pages',
        links: [
            link('Cabinet refacing', '/services/cabinet-refacing/'),
            link('Kitchen remodel cost', '/guides/kitchen-remodel-cost/'),
            link('Kitchen remodeling in Venice, FL', '/services/kitchen-remodeling/venice/'),
            link('Outdoor kitchens', '/services/outdoor-kitchens/'),
        ],
    },
    bathroom: {
        heading: 'Bathroom projects',
        links: [
            link('Tub to shower conversion', '/services/bathroom-remodeling/tub-to-shower-conversion/'),
            link('Walk-in showers', '/services/bathroom-remodeling/walk-in-showers/'),
            link('Walk-in tubs', '/services/bathroom-remodeling/walk-in-tubs/'),
            link('Bathroom remodel cost', '/guides/bathroom-remodel-cost/'),
            link('Bathroom remodeling in Venice, FL', '/services/bathroom-remodeling/venice/'),
        ],
    },
    additions: {
        heading: 'Addition pages',
        links: [
            link('Home additions in Tampa', '/services/home-additions/tampa/'),
            link('Sunrooms and lanais', '/services/sunrooms-lanais/'),
            link('Whole-home remodeling', '/services/whole-home-remodeling/'),
            link('Garage conversions', '/services/garage-conversions/'),
        ],
    },
    windows: {
        heading: 'Window pages',
        links: [
            link('Impact windows', '/services/windows/impact-windows/'),
            link('Window replacement', '/services/windows/'),
        ],
    },
    'accessory-dwelling-units': {
        heading: 'Related living space',
        links: [
            link('Garage conversions', '/services/garage-conversions/'),
            link('Home additions', '/services/home-additions/'),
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
