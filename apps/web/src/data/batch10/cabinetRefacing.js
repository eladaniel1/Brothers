import { DBPR, byline } from '../batch5/sources.js';
import { cabinetRefacingPrices } from '../marketPrices.js';
import { CHECKED_1227, HILLS_EXEMPT, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const cabinetRefacingCostPage = {
    path: '/guides/cabinet-refacing-cost-florida/',
    kind: 'guide',
    date: CHECKED_1227,
    h1: 'Cabinet Refacing Cost in Tampa Bay & Sarasota',
    metaTitle: 'Cabinet Refacing Cost in Tampa & Florida (2026 Prices)',
    metaDescription: 'Cabinet refacing runs $4,250 to $14,300 in Angi’s Tampa guide. Compare refacing, painting and new cabinets, with prices per linear foot.',
    serviceType: 'Cabinet refacing',
    serviceName: 'Cabinet refacing',
    defaultCity: 'Hillsborough County',
    image: '/images/kitchen.webp',
    imageAlt: 'White kitchen with shaker cabinet doors, an island and wood stools',
    photo: '/images/project-kitchen-sink.webp',
    photoAlt: 'Kitchen sink with a brass faucet and gray cabinets above',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Cabinet refacing cost' },
    ],
    hero: 'What new doors on your existing cabinets cost, next to painting them and next to replacing them.',
    byline,
    bylineNote,
    answerHeading: 'How much does cabinet refacing cost in Tampa?',
    answer: 'Refacing kitchen cabinets with new doors, drawer fronts and veneer runs $4,250 to $14,300 in Angi’s 2026 guide for Tampa. All cabinet resurfacing in Tampa, which also counts painting and refinishing, averages $5,532. The national average for refacing is $8,250. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$4,250–$14,300', label: 'Refacing, Angi Tampa guide, March 2026' },
        { num: '$160–$475 / ft', label: 'Per linear foot, resurfacing in Tampa' },
        { num: '$8,250', label: 'Published national average for refacing' },
    ],
    sections: [
        cabinetRefacingPrices,
        {
            h2: 'Paint, refinish, reface or replace',
            blocks: [
                { p: 'Price guides often put four different jobs under one name. Be clear about which one a quote is for.' },
                {
                    table: {
                        caption: 'Four ways to update kitchen cabinets, with published prices',
                        columns: ['Job', 'What changes', 'Published price', 'Good fit when'],
                        rows: [
                            ['Paint', 'The color of the doors you have', '$190 to $3,400', 'The doors are flat, solid and in good shape'],
                            ['Refinish', 'Sanded, then new stain or clear coat', '$2,100 to $7,400', 'You have real wood and like the door style'],
                            ['Reface', 'New doors, drawer fronts and veneer on the boxes', '$4,250 to $14,300', 'The boxes are sound and the layout works'],
                            ['Replace', 'New cabinets, boxes included', '$4,000 to $15,000 or more', 'The boxes are damaged or the layout has to change'],
                        ],
                    },
                },
                { p: 'The first three prices come from Angi’s Tampa guide. The price to replace is Fixr’s national figure, and it depends on the cabinet type and material. Compare refacing with new cabinets of the same quality, or the comparison means nothing.' },
            ],
        },
        {
            h2: 'How to tell if your cabinets can be refaced',
            blocks: [
                { p: 'Refacing is only as good as the boxes under it. You can check most of this yourself in ten minutes.' },
                {
                    table: {
                        caption: 'Check the cabinet boxes before you ask for a refacing price',
                        columns: ['Check', 'Good sign', 'Bad sign'],
                        rows: [
                            ['Under the sink', 'Dry, flat floor panel', 'Swollen, soft or stained particleboard'],
                            ['Corners of the boxes', 'Tight joints', 'Gaps, or a box that rocks'],
                            ['Upper cabinets', 'Tight to the wall and level', 'A gap at the wall or sagging shelves'],
                            ['Drawers', 'Slide straight', 'Loose slides torn out of the side panel'],
                            ['The layout', 'You like where everything is', 'You want to move the sink, range or refrigerator'],
                        ],
                    },
                },
                { p: 'Humidity and small leaks swell particleboard, and a swollen box cannot be fixed with a new door. One bad sink base can usually be replaced on its own. Several bad boxes mean you should price new cabinets.' },
            ],
        },
        {
            h2: 'What moves the price',
            blocks: [
                { p: 'Doors are counted one by one, so a kitchen with many small doors costs more than one with wide drawers and the same wall length. Fixr puts the national average at $435 per door.' },
                { p: 'Material comes next. In Angi’s guide, laminate runs $50 to $130 per linear foot, thermofoil $60 to $130, wood veneer $100 to $270 and solid wood $210 to $530. Thermofoil can peel near an oven or a west-facing window, so ask about heat before choosing it.' },
                { p: 'Extras add up quietly. Soft-close hinges, new drawer boxes, crown molding, under-cabinet lights and pull-out shelves are often left out of the first number. A new countertop is a separate job, and it is best measured after the cabinets are finished.' },
            ],
        },
        {
            h2: 'Permits, timing and quotes',
            blocks: [
                { p: ['Cabinet work is on ', { t: 'Hillsborough County’s list', href: HILLS_EXEMPT }, ' of work that does not need a permit when nothing structural changes. Moving the sink or adding a circuit does. Condo buildings may want their own approval either way.'] },
                { p: 'Most of the wait is for the doors to be made. Your kitchen usually stays in use until the doors arrive, and that is one of the main reasons people choose refacing.' },
                { p: ['Ask each company to list the number of doors and drawer fronts, the door material, the finish on the box faces, the hinges, the hardware and the end panels. Brothers Remodelers checks every box first and says so if refacing is the wrong job. The work carries a two-year workmanship warranty. See ', { t: 'cabinet refacing', to: '/services/cabinet-refacing/' }, ' or ', { t: 'cabinet installation', to: '/services/kitchen-remodeling/cabinet-installation/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a refacing price for your kitchen',
    quoteText: 'Tell us the city and roughly how many doors and drawers you have. We check the boxes, then send a line-item proposal.',
    cta: 'Request a cabinet estimate',
    faqs: [
        { q: 'How much does it cost to reface kitchen cabinets?', a: 'Angi’s Tampa guide lists $4,250 to $14,300. Fixr lists a national average of $8,250, with most jobs between $3,000 and $13,500.' },
        { q: 'How much is cabinet refacing per linear foot?', a: 'Angi lists $160 to $475 per linear foot for resurfacing in Tampa. Fixr’s national average for refacing is $275.' },
        { q: 'Is it cheaper to reface or replace cabinets?', a: 'Refacing usually costs less than new cabinets of the same quality. Low-end stock cabinets can cost about the same as good refacing, so compare the materials too.' },
        { q: 'How much does it cost to reface a small kitchen?', a: 'For about 10 linear feet of cabinets, Angi lists $1,600 to $3,200 in Tampa, counting all kinds of resurfacing. Fixr lists $4,400 to $6,875 nationally to reface a kitchen under 150 square feet.' },
        { q: 'Is refacing worth it on old cabinets?', a: 'Yes, if the boxes are solid. Many older plywood boxes are in better shape than new low-cost ones. No, if they are swollen or loose.' },
        { q: 'Can I change the countertop at the same time?', a: 'Yes. The new top is measured after the cabinets are finished, so it fits what is there.' },
        { q: 'Do I need a permit to reface cabinets?', a: 'Usually not, if the plumbing, wiring and walls stay as they are. Check with your city or county, and with the building if you live in a condo.' },
        { q: 'Can I finance cabinet refacing?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
        { label: 'Cabinet refacing in Tampa', to: '/services/cabinet-refacing/tampa/' },
        { label: 'Cabinet refacing in Sarasota', to: '/services/cabinet-refacing/sarasota/' },
        { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
        { label: 'Countertop installation', to: '/services/kitchen-remodeling/countertop-installation/' },
        { label: 'Cabinet installation', to: '/services/kitchen-remodeling/cabinet-installation/' },
    ],
};
