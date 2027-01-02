import { DBPR, S553_79, S720, byline } from '../batch5/sources.js';
import { pergolaPrices } from '../marketPrices.js';
import { CHECKED_1227, HILLS_ACCESSORY, STPETE_EXEMPT, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: HILLS_ACCESSORY, label: 'Hillsborough County, residential accessory structure checklist' },
    { href: STPETE_EXEMPT, label: 'City of St. Petersburg, list of exempted permits (revised January 2014)' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: S720, label: 'Florida Statutes section 720.3035, association design review' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const pergolaCostPage = {
    path: '/guides/pergola-cost-florida/',
    kind: 'guide',
    date: CHECKED_1227,
    h1: 'Pergola Cost in Tampa Bay & Sarasota',
    metaTitle: 'Pergola Cost in Florida: Wood, Aluminum & Louvered (2026)',
    metaDescription: 'A custom 12 by 12 foot pergola runs $4,300 to $9,350 in published prices, and a louvered one $6,500 to $18,000. See costs by size and type.',
    serviceType: 'Pergola construction',
    serviceName: 'Pergola',
    defaultCity: 'Sarasota County',
    image: '/images/pergola-shade.webp',
    imageAlt: 'Wooden pergola with open rafters, climbing vines and benches',
    photo: '/images/service-outdoor-living.webp',
    photoAlt: 'Pool and covered outdoor living area lit up in the evening',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Pergola cost' },
    ],
    hero: 'What a kit, a custom wood pergola and a louvered roof cost by size, and what Florida wind adds to a national price.',
    byline,
    bylineNote,
    answerHeading: 'How much does a pergola cost?',
    answer: 'A custom-built 12 by 12 foot wood pergola runs $4,300 to $9,350 in published national prices, or $30 to $65 per square foot. A prefab kit the same size runs $1,450 to $5,750 installed. A louvered pergola averages $6,500 to $18,000. We found no dependable Tampa Bay average. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$4,300–$9,350', label: 'Custom wood, 12 by 12 feet, national' },
        { num: '$1,450–$5,750', label: 'Prefab kit installed, 12 by 12 feet, national' },
        { num: '$6,500–$18,000', label: 'Louvered pergola, installed, national' },
    ],
    sections: [
        pergolaPrices,
        {
            h2: 'Pergola cost by size',
            blocks: [
                { p: 'HomeGuide lists these national prices, installed. The louvered column covers motorized roofs that open and close, set on a base that is already there.' },
                {
                    table: {
                        caption: 'Published national pergola prices by size, installed',
                        columns: ['Size', 'Prefab kit', 'Custom built', 'Motorized louvered'],
                        rows: [
                            ['10 by 10 feet', '$1,000 to $4,000', '$3,000 to $6,500', '$5,500 to $12,500'],
                            ['12 by 12 feet', '$1,450 to $5,750', '$4,300 to $9,350', '$7,900 to $18,000'],
                            ['12 by 20 feet', '$2,400 to $9,600', '$7,200 to $15,600', '$13,200 to $30,000'],
                            ['16 by 20 feet', '$3,200 to $12,800', '$9,600 to $20,800', '$17,600 to $40,000'],
                            ['20 by 20 feet', '$4,000 to $16,000', '$12,000 to $26,000', '$22,000 to $50,000'],
                        ],
                    },
                },
                { p: 'A slab, a deck or pavers under the pergola is extra. So are lights, a fan and heaters. HomeGuide lists ceiling fans at $150 to $500 each and outdoor lights at $80 to $300 each.' },
            ],
        },
        {
            h2: 'Wood, aluminum or a louvered roof in Florida',
            blocks: [
                {
                    table: {
                        caption: 'Pergola materials compared for the Gulf Coast',
                        columns: ['Material', 'Rain', 'Upkeep', 'Watch for'],
                        rows: [
                            ['Pressure-treated pine', 'Lets it through', 'Stain or paint every few years', 'Warping, and rot at the base of the posts'],
                            ['Cedar', 'Lets it through', 'Oil or stain to keep the color', 'Costs more than pine'],
                            ['Vinyl', 'Lets it through', 'Washing', 'Needs strong posts inside the sleeves'],
                            ['Aluminum', 'Lets it through, unless it has a solid roof', 'Washing', 'The finish and screws near salt water'],
                            ['Louvered aluminum', 'Keeps most of it out when closed', 'Washing, plus the motor and gutters', 'The highest price, and it needs power'],
                        ],
                    },
                },
                { p: 'An open pergola gives you shade but not cover. If you want to sit out during a summer storm, price a louvered or solid roof from the start. Adding one later may mean new posts and footings, because the roof catches far more wind.' },
            ],
        },
        {
            h2: 'Why a Florida price can be higher than the national one',
            blocks: [
                { p: 'Wind is the main reason. A pergola has to resist being lifted as well as pushed over, so the footings, post bases and connectors are heavier here than in most of the country. A kit sold online may not come with drawings a Florida building department will accept. Ask for Florida engineering before you buy one.' },
                { p: 'Attaching it to the house brings its own work. The connection needs solid framing or block behind it, and flashing so rain does not get into the wall. A freestanding pergola avoids both but needs more posts.' },
                { p: 'Salt air is the last one. Near the Gulf, ask for stainless or heavily galvanized hardware. Ordinary screws leave rust marks and then fail.' },
            ],
        },
        {
            h2: 'Permits, setbacks and HOA approval',
            blocks: [
                { p: ['The rules depend on the address. ', { t: 'Hillsborough County', href: HILLS_ACCESSORY }, ' has a permit checklist for accessory structures over 150 square feet, such as gazebos and carports. It asks for a site plan with the distance to each lot line and for sealed plans. ', { t: 'St. Petersburg', href: STPETE_EXEMPT }, ' lists small one-story accessory structures with less than 100 square feet of roof as exempt. Neither list names pergolas, so ask the building department how it treats yours. A solid roof, electrical work or a connection to the house usually means a permit.'] },
                { p: ['An association can have its own rules on height, color and placement, under ', { t: 'section 720.3035', href: S720 }, '. Get that answer in writing before you order materials.'] },
                { p: ['Brothers Remodelers handles the layout, footings, permit and electrical work under one contract, with a two-year workmanship warranty. See ', { t: 'pergolas', to: '/services/pergolas/' }, ', or ', { t: 'sunrooms and lanais', to: '/services/sunrooms-lanais/' }, ' if you want walls or screens.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a pergola price for your yard',
    quoteText: 'Tell us the city, the size, and whether you want it attached to the house. We check the setbacks and the footings, then send a line-item proposal.',
    cta: 'Request a pergola estimate',
    faqs: [
        { q: 'How much does it cost to build a 12x12 pergola?', a: 'Published national prices are $4,300 to $9,350 for a custom build and $1,450 to $5,750 for an installed kit.' },
        { q: 'How much does a 20x20 pergola cost?', a: 'HomeGuide lists $12,000 to $26,000 for a custom build, $4,000 to $16,000 for a kit and $22,000 to $50,000 for a motorized louvered roof.' },
        { q: 'How much does a louvered pergola cost?', a: 'HomeGuide lists an average of $6,500 to $18,000 installed, or $45 to $125 per square foot. Models with smart controls run $75 to $175 per square foot.' },
        { q: 'Is it cheaper to buy a pergola kit or build one?', a: 'A kit costs less. Before you buy, check that it comes with engineering your building department will accept for wind at your address.' },
        { q: 'Do you need a permit for a pergola in Florida?', a: 'Often. It depends on the city or county, the size, the roof and whether it touches the house. Ask the building department before ordering.' },
        { q: 'Will a pergola survive a hurricane?', a: 'No one can promise that. One engineered and anchored for the address has a far better chance than one bolted to a patio slab. Take down fabric and open louvers as the maker directs.' },
        { q: 'What lasts longest in Florida, wood or aluminum?', a: 'Aluminum needs less care, because it does not rot or feed termites. Wood can last many years if the posts stay out of standing water and the finish is kept up.' },
        { q: 'Can I finance a pergola?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Pergolas', to: '/services/pergolas/' },
        { label: 'Paver patio cost', to: '/guides/paver-patio-cost-florida/' },
        { label: 'Pool cage cost', to: '/guides/pool-cage-cost-florida/' },
        { label: 'Outdoor kitchens', to: '/services/outdoor-kitchens/' },
        { label: 'Sunroom addition cost', to: '/guides/sunroom-lanai-addition-cost-florida/' },
        { label: 'Remodeling costs in Tampa Bay', to: '/guides/remodeling-cost-tampa-bay/' },
    ],
};
