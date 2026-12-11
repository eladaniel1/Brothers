// Shared JSON-LD. Facts come from site.js (the same phone, office, license,
// hours and coordinates the pages already publish). No ratings, reviews,
// social profiles or hours beyond what that file records.
import { company, logoUrl } from './site.js';

export const SITE = 'https://brothersremodelers.com';
export const CONTRACTOR_ID = `${SITE}/#contractor`;
export const ORGANIZATION_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;

export const reviewerPerson = {
    '@type': 'Person',
    name: 'Daniel Alejandro Cardenas Romero',
    jobTitle: 'Certified General Contractor (CGC1542451)',
    worksFor: { '@id': ORGANIZATION_ID },
};

export const LOGO_URL = `${SITE}${logoUrl}`;
export const BUSINESS_IMAGE = `${SITE}/images/hero-great-room.webp`;

const COUNTIES = ['Hillsborough County', 'Pinellas County', 'Pasco County', 'Sarasota County', 'Manatee County'];

const address = {
    '@type': 'PostalAddress',
    streetAddress: company.streetAddress,
    addressLocality: company.addressLocality,
    addressRegion: company.addressRegion,
    postalCode: company.postalCode,
    addressCountry: 'US',
};

// Matches the hours published in the header and footer: Mon–Sat, 7:00am–6:00pm.
const openingHoursSpecification = {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '07:00',
    closes: '18:00',
};

const identifier = {
    '@type': 'PropertyValue',
    propertyID: 'Florida DBPR CGC',
    value: company.licenseNumber,
    description: 'Held by Daniel Alejandro Cardenas Romero d/b/a Brothers Remodelers, qualifier for Republic Renovations Inc d/b/a Brothers Remodelers. The Tampa street address is the business office, not the license address.',
};

export const organizationNode = {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: company.name,
    legalName: 'Republic Renovations Inc',
    url: `${SITE}/`,
    logo: LOGO_URL,
    image: BUSINESS_IMAGE,
    telephone: company.telephone,
    email: company.email,
    address,
    identifier,
};

export const websiteNode = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: company.name,
    url: `${SITE}/`,
    publisher: { '@id': ORGANIZATION_ID },
};

export const contractorNode = {
    '@type': ['GeneralContractor', 'LocalBusiness'],
    '@id': CONTRACTOR_ID,
    name: company.name,
    legalName: 'Republic Renovations Inc',
    url: `${SITE}/`,
    telephone: company.telephone,
    email: company.email,
    image: BUSINESS_IMAGE,
    logo: LOGO_URL,
    parentOrganization: { '@id': ORGANIZATION_ID },
    address,
    geo: {
        '@type': 'GeoCoordinates',
        latitude: company.latitude,
        longitude: company.longitude,
    },
    openingHours: ['Mo-Sa 07:00-18:00'],
    openingHoursSpecification,
    identifier,
    areaServed: COUNTIES.map((name) => ({ '@type': 'AdministrativeArea', name })),
};

const graph = (...nodes) => ({
    '@context': 'https://schema.org',
    '@graph': nodes.filter(Boolean),
});

export const breadcrumbNode = (id, items) => ({
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.item,
    })),
});

const questionNodes = (pairs) => pairs.map((entry) => {
    const name = Array.isArray(entry) ? entry[0] : entry.q;
    const text = Array.isArray(entry) ? entry[1] : entry.a;
    return {
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
    };
});

export const faqNode = (id, pairs) => ({
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: questionNodes(pairs),
});

const identity = () => [organizationNode, websiteNode, contractorNode];

export const homeGraph = () => graph(organizationNode, websiteNode, contractorNode);

export const pageGraph = ({ type = 'WebPage', url, name, description, crumbs }) => {
    const breadcrumbId = `${url}#breadcrumb`;
    return graph(
        ...identity(),
        {
            '@type': type,
            '@id': `${url}#webpage`,
            url,
            name,
            description,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': CONTRACTOR_ID },
            breadcrumb: { '@id': breadcrumbId },
        },
        breadcrumbNode(breadcrumbId, crumbs),
    );
};

export const faqPageGraph = ({ url, name, description, crumbs, faqs }) => {
    const breadcrumbId = `${url}#breadcrumb`;
    return graph(
        ...identity(),
        {
            '@type': 'FAQPage',
            '@id': `${url}#webpage`,
            url,
            name,
            description,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': CONTRACTOR_ID },
            breadcrumb: { '@id': breadcrumbId },
            mainEntity: questionNodes(faqs),
        },
        breadcrumbNode(breadcrumbId, crumbs),
    );
};

export const serviceHubGraph = ({ slug, serviceType, name, description, summary, brand, faqs }) => {
    const url = `${SITE}/services/${slug}/`;
    const breadcrumbId = `${url}#breadcrumb`;
    const serviceId = `${url}#service`;
    const pageId = `${url}#webpage`;
    const brandList = Array.isArray(brand) && brand.length ? brand : null;
    return graph(
        ...identity(),
        {
            '@type': 'WebPage',
            '@id': pageId,
            url,
            name,
            description,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': serviceId },
            breadcrumb: { '@id': breadcrumbId },
            publisher: { '@id': ORGANIZATION_ID },
        },
        {
            '@type': 'Service',
            '@id': serviceId,
            name: serviceType,
            serviceType,
            url,
            description: summary,
            provider: { '@id': CONTRACTOR_ID },
            areaServed: 'Tampa Bay and Sarasota region, Florida',
            ...(brandList ? { brand: brandList } : {}),
        },
        breadcrumbNode(breadcrumbId, [
            { name: 'Home', item: `${SITE}/` },
            { name: 'Services', item: `${SITE}/services/` },
            { name: serviceType, item: url },
        ]),
        faqs?.length ? faqNode(`${url}#faq`, faqs) : null,
    );
};

export const areaGraph = ({ url, name, description, serviceName, placeName, placeType = 'City', containedIn, crumbs, faqs }) => {
    const breadcrumbId = `${url}#breadcrumb`;
    const serviceId = `${url}#service`;
    return graph(
        ...identity(),
        {
            '@type': 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name,
            description,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': CONTRACTOR_ID },
            mainEntity: { '@id': serviceId },
            breadcrumb: { '@id': breadcrumbId },
        },
        {
            '@type': 'Service',
            '@id': serviceId,
            name: serviceName,
            serviceType: 'Home remodeling',
            url,
            provider: { '@id': CONTRACTOR_ID },
            areaServed: {
                '@type': placeType,
                name: placeName,
                ...(containedIn ? { containedInPlace: { '@type': 'AdministrativeArea', name: containedIn } } : {}),
            },
        },
        breadcrumbNode(breadcrumbId, crumbs),
        faqs?.length ? faqNode(`${url}#faq`, faqs) : null,
    );
};
