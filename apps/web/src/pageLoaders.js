import { lazy } from 'react';
import { topicRoutes } from '@/data/topicRoutes';

// Route chunks. The entry only downloads the page that matches the URL, so the
// homepage does not pay for every city essay. Prerender uses serverPages.js.
const loaders = {
    home: () => import('./pages/HomePage.jsx'),
    kitchen: () => import('./pages/KitchenRemodelingPage.jsx'),
    bathroom: () => import('./pages/BathroomRemodelingPage.jsx'),
    general: () => import('./pages/GeneralContractingPage.jsx'),
    additions: () => import('./pages/HomeAdditionsPage.jsx'),
    local: () => import('./pages/LocalServicePage.jsx'),
    tampa: () => import('./pages/TampaPage.jsx'),
    brandon: () => import('./pages/BrandonPage.jsx'),
    hillsborough: () => import('./pages/HillsboroughCityPage.jsx'),
    city: () => import('./pages/CityPage.jsx'),
    fema: () => import('./pages/Fema50PercentRuleGuidePage.jsx'),
    permits: () => import('./pages/RemodelingPermitsGuidePage.jsx'),
    cost: () => import('./pages/RemodelingCostGuidePage.jsx'),
    topic: () => import('./pages/TopicPage.jsx'),
    mockup: () => import('./pages/QuoteSectionMockups.jsx'),
    sitemap: () => import('./pages/SitemapPage.jsx'),
    notfound: () => import('./pages/NotFoundPage.jsx'),
    bundle: () => import('./pages/Pages.jsx'),
};

const direct = {
    HomePage: 'home',
    KitchenRemodelingPage: 'kitchen',
    BathroomRemodelingPage: 'bathroom',
    GeneralContractingPage: 'general',
    HomeAdditionsPage: 'additions',
    LocalServicePage: 'local',
    TampaPage: 'tampa',
    BrandonPage: 'brandon',
    HillsboroughCityPage: 'hillsborough',
    CityPage: 'city',
    Fema50PercentRuleGuidePage: 'fema',
    RemodelingPermitsGuidePage: 'permits',
    RemodelingCostGuidePage: 'cost',
    TopicPage: 'topic',
    QuoteSectionMockups: 'mockup',
    SitemapPage: 'sitemap',
    NotFoundPage: 'notfound',
};

const bundleNames = [
    'ServicesPage',
    'ServiceDetailPage',
    'AreasPage',
    'AreaDetailPage',
    'AboutPage',
    'ProcessPage',
    'ProjectsPage',
    'ReviewsPage',
    'SafetyPage',
    'FinancingPage',
    'CareersPage',
    'FaqPage',
    'ContactPage',
    'QuotePage',
    'PrivacyPage',
    'TermsPage',
];

const normalize = (pathname) => {
    const path = (pathname || '/').split('?')[0].split('#')[0];
    if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
    return path || '/';
};

export const pageKey = (pathname) => {
    const path = normalize(pathname);
    const parts = path.split('/').filter(Boolean);
    if (path === '/') return 'home';
    if (path === '/services/kitchen-remodeling') return 'kitchen';
    if (path === '/services/bathroom-remodeling') return 'bathroom';
    if (path === '/services/general-contracting') return 'general';
    if (path === '/services/home-additions') return 'additions';
    if (topicRoutes.includes(path)) return 'topic';
    if (parts[0] === 'services' && parts.length === 3) return 'local';
    if (parts[0] === 'services') return 'bundle';
    if (path === '/areas-we-serve/hillsborough/tampa') return 'tampa';
    if (path === '/areas-we-serve/hillsborough/brandon') return 'brandon';
    if (parts[0] === 'areas-we-serve' && parts[1] === 'hillsborough' && parts.length === 3) return 'hillsborough';
    if (parts[0] === 'areas-we-serve' && parts.length === 3) return 'city';
    if (parts[0] === 'areas-we-serve') return 'bundle';
    if (path === '/guides/fema-50-percent-rule') return 'fema';
    if (path === '/guides/remodeling-permits-tampa-bay-sarasota') return 'permits';
    if (path === '/guides/remodeling-cost-tampa-bay') return 'cost';
    if (path === '/sitemap') return 'sitemap';
    if (path === '/mockups/quote-section') return 'mockup';
    if (['/about', '/process', '/projects', '/reviews', '/safety', '/financing', '/careers', '/faq', '/contact', '/quote', '/privacy', '/terms'].includes(path)) return 'bundle';
    return 'notfound';
};

const resolve = (name, key, mod) => {
    const loaderKey = direct[name] || 'bundle';
    const exportName = loaderKey === 'bundle' ? name : 'default';
    if (mod && loaderKey === key) {
        return exportName === 'default' ? mod.default : mod[exportName];
    }
    return lazy(() => loaders[loaderKey]().then((loaded) => ({
        default: exportName === 'default' ? loaded.default : loaded[exportName],
    })));
};

export async function loadPages(pathname) {
    const key = pageKey(pathname);
    const mod = loaders[key] ? await loaders[key]() : null;
    const pages = {};
    for (const name of Object.keys(direct)) pages[name] = resolve(name, key, mod);
    for (const name of bundleNames) pages[name] = resolve(name, key, mod);
    return pages;
}
