const small = ['Under $2,500', '$2,500 – $5,000', '$5,000 – $10,000', '$10,000+'];
const mid = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $30,000', '$30,000+'];
const major = ['Under $25,000', '$25,000 – $50,000', '$50,000 – $100,000', '$100,000+'];

const byPath = {
    '/services/bathroom-remodeling/shower-door-installation/': small,
    '/guides/water-heater-replacement-cost-florida/': small,
    '/guides/tankless-water-heater-cost-florida/': small,
    '/guides/garage-door-replacement-cost-florida/': small,
    '/services/bathroom-remodeling/bathtub-replacement/': small,
    '/guides/epoxy-garage-floor-cost-florida/': small,
    '/services/flooring/luxury-vinyl-plank/': mid,
    '/services/flooring/tile-installation/': mid,
    '/services/driveways/paver-patios/': mid,
    '/services/kitchen-remodeling/countertop-installation/': mid,
    '/guides/window-replacement-cost-florida/': mid,
    '/services/windows/hurricane-shutters-vs-impact-windows/': mid,
    '/services/bathroom-remodeling/curbless-roll-in-showers/': mid,
    '/guides/driveway-cost-florida/': mid,
    '/guides/ac-replacement-cost-florida/': mid,
    '/guides/walk-in-tub-cost-florida/': mid,
    '/guides/whole-house-generator-cost-florida/': mid,
    '/guides/foundation-repair-cost-florida/': mid,
    '/guides/florida-room-vs-sunroom-vs-lanai/': mid,
    '/guides/sewer-line-replacement-cost-florida/': mid,
    '/guides/sunroom-lanai-addition-cost-florida/': major,
    '/guides/home-addition-cost-florida/': major,
    '/guides/tub-to-shower-conversion-cost-florida/': mid,
    '/guides/pool-cage-cost-florida/': mid,
    '/guides/garage-conversion-cost-florida/': major,
    '/guides/cost-to-add-a-bathroom-florida/': major,
    '/guides/paver-patio-cost-florida/': small,
    '/guides/inground-pool-cost-florida/': major,
    '/services/accessory-dwelling-units/in-law-suites/': major,
    '/services/kitchen-remodeling/cabinet-installation/': mid,
    '/services/sunrooms-lanais/pool-enclosures-screen-rooms/': mid,
    '/services/painting/sarasota/': small,
    '/services/doors/impact-sliding-glass-doors/': mid,
    '/services/whole-home-remodeling/tampa/': major,
    '/services/drywall/tampa/': small,
    '/services/cabinet-refacing/sarasota/': mid,
    '/services/general-contracting/tampa/': major,
    '/services/concrete-foundations/tampa/': mid,
    '/services/concrete-foundations/sarasota/': mid,
    '/services/drywall/brandon/': small,
    '/services/stucco/bradenton/': small,
    '/services/stucco/sarasota/': small,
    '/services/whole-home-remodeling/lakewood-ranch/': major,
    '/services/whole-home-remodeling/clearwater/': major,
    '/services/doors/sarasota/': mid,
};

export const budgetForPath = (path) => {
    const key = path.endsWith('/') ? path : `${path}/`;
    return byPath[key] || null;
};
