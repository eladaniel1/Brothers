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
    '/guides/inground-pool-cost-florida/': major,
    '/services/accessory-dwelling-units/in-law-suites/': major,
};

export const budgetForPath = (path) => {
    const key = path.endsWith('/') ? path : `${path}/`;
    return byPath[key] || null;
};
