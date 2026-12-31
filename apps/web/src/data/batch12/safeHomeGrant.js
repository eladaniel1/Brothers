import { DBPR, byline } from '../batch5/sources.js';
import { CHECKED, MSFH_SITE, MSFH_TERMS, S215_5586, S420_0004, TAMPA_INCOME } from './sources.js';

const sources = [
    { href: S215_5586, label: 'Florida Statutes section 215.5586 (2026), My Safe Florida Home Program' },
    { href: MSFH_SITE, label: 'My Safe Florida Home, official program site' },
    { href: MSFH_TERMS, label: 'My Safe Florida Home, program terms glossary' },
    { href: S420_0004, label: 'Florida Statutes section 420.0004 (2026), income definitions' },
    { href: TAMPA_INCOME, label: 'City of Tampa, 2026 income limits (May 1, 2026)' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const safeHomeGrantPage = {
    path: '/guides/my-safe-florida-home-grant/',
    kind: 'guide',
    date: CHECKED,
    h1: 'My Safe Florida Home Grant: Who Qualifies and How It Works',
    metaTitle: 'My Safe Florida Home Grant 2026: Who Qualifies, How to Apply',
    metaDescription: 'The state pays up to $10,000 toward impact windows, doors and roof work for low- and moderate-income homeowners. See the rules, income limits and steps.',
    serviceType: 'Impact window and door installation',
    serviceName: 'Impact windows and doors',
    defaultCity: 'Hillsborough County',
    image: '/images/garage-palms.webp',
    imageAlt: 'White coastal house with balconies behind palm trees',
    photo: '/images/plans-table.webp',
    photoAlt: 'Hands drawing house plans at a table',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'My Safe Florida Home grant' },
    ],
    hero: 'The rules as Florida law states them now, the income limits for Tampa, and the order to do things in.',
    byline,
    bylineNote: 'Brothers Remodelers is a contractor. We are not part of the program, and only the state can approve an application. Program rules and funding change, so confirm them on the official site before you spend money.',
    answerHeading: 'What is the My Safe Florida Home grant?',
    answer: 'My Safe Florida Home is a state program that inspects homes for hurricane weaknesses and helps some owners pay to fix them. The grant is up to $10,000. The state pays $2 for every $1 you pay, and low-income owners do not need a match. Grants go only to low- and moderate-income owners of homesteaded houses built before 2008 and insured for $700,000 or less.',
    stats: [
        { num: '$10,000', label: 'The most the state pays toward one home' },
        { num: '$2 for $1', label: 'State match for moderate-income owners' },
        { num: '18 months', label: 'Time to finish and request the final inspection, under the 2026 statute' },
    ],
    sections: [
        {
            h2: 'Who qualifies for the inspection and who qualifies for the grant',
            blocks: [
                { p: 'These are two separate steps with different rules. More people qualify for the inspection than for the money.' },
                {
                    table: {
                        caption: 'My Safe Florida Home rules under section 215.5586, 2026',
                        columns: ['Rule', 'Inspection', 'Grant'],
                        rows: [
                            ['Type of home', 'Site-built single-family home on its own parcel, detached or attached, up to three stories', 'Same'],
                            ['Homestead', 'Owner-occupied with a homestead exemption', 'Same'],
                            ['Income', 'No limit', 'Low or moderate income only'],
                            ['Insured value', 'No limit listed', '$700,000 or less'],
                            ['Age of home', 'No limit listed', 'Built before January 1, 2008'],
                            ['Earlier inspection', 'Not needed', 'A program inspection within the last 24 months'],
                        ],
                    },
                },
                { p: ['The statute describes a home on an individual parcel, so a unit in a condominium building does not fit that description. The full text is ', { t: 'section 215.5586', href: S215_5586 }, '. This version of the rules expires on July 1, 2027 unless lawmakers extend it.'] },
            ],
        },
        {
            h2: 'Income limits for Tampa',
            blocks: [
                { p: ['Low income means household income of no more than 80 percent of the median. Moderate income means less than 120 percent. The law compares you with the state or with your metro area, whichever is higher. The definitions are in ', { t: 'section 420.0004', href: S420_0004 }, '.'] },
                {
                    table: {
                        caption: 'City of Tampa income limits, May 1, 2026',
                        columns: ['People in the household', 'Low income, 80 percent', 'Moderate income, 120 percent'],
                        rows: [
                            ['1', '$64,250', '$96,360'],
                            ['2', '$73,400', '$110,040'],
                            ['3', '$82,600', '$123,840'],
                            ['4', '$91,750', '$137,640'],
                            ['5', '$99,100', '$148,680'],
                            ['6', '$106,450', '$159,720'],
                        ],
                    },
                },
                { p: ['These come from the ', { t: 'City of Tampa', href: TAMPA_INCOME }, ', which uses them for its own housing programs. Use them as a guide. Sarasota and Manatee counties are a different metro area with different figures, and the program makes the final decision.'] },
            ],
        },
        {
            h2: 'What the grant pays for',
            blocks: [
                { p: 'The inspector has to recommend the improvement first, and the final inspection has to find it done. The statute lists these:' },
                {
                    table: {
                        caption: 'Improvements listed in the statute',
                        columns: ['Improvement', 'What it means'],
                        rows: [
                            ['Opening protection', 'Windows, exterior doors, garage doors and skylights that resist wind and debris'],
                            ['Roof-to-wall connections', 'Stronger straps or clips between the roof framing and the walls'],
                            ['Roof-deck attachment', 'More or better nails holding the roof sheathing down'],
                            ['Secondary water resistance', 'A sealed layer under the roof covering, which can include replacing the covering'],
                        ],
                    },
                },
                { p: 'The program may require every opening to be protected before it pays. One impact window in the living room may not be enough. Ask what your inspection report requires before you order anything.' },
                { p: ['Brothers Remodelers installs impact ', { t: 'windows', to: '/services/windows/' }, ', ', { t: 'doors', to: '/services/doors/' }, ' and ', { t: 'garage doors', to: '/services/garage-doors/' }, '. We do not do roofing work.'] },
            ],
        },
        {
            h2: 'How the money works, with an example',
            blocks: [
                { p: 'A moderate-income owner pays the contractor in full first, then gets two thirds back, up to $10,000. A low-income owner does not have to match, and the program’s own glossary says no paid-in-full invoice is required.' },
                {
                    table: {
                        caption: 'What the state would pay on three approved project totals',
                        columns: ['Approved project', 'Moderate income', 'Low income'],
                        rows: [
                            ['$6,000', 'State $4,000, you $2,000', 'State $6,000, you $0'],
                            ['$15,000', 'State $10,000, you $5,000', 'State $10,000, you $5,000'],
                            ['$24,000', 'State $10,000, you $14,000', 'State $10,000, you $14,000'],
                        ],
                    },
                },
                { p: ['The amounts are our arithmetic from the program’s rules, not a promise of payment. To see what windows cost before a grant, use the ', { t: 'window replacement cost guide', to: '/guides/window-replacement-cost-florida/' }, '.'] },
            ],
        },
        {
            h2: 'Steps, in the right order',
            blocks: [
                { p: ['First, apply for the inspection through the ', { t: 'official site', href: MSFH_SITE }, '. It showed the new applicant portal as live when we checked on December 30, 2026. The state sends the inspector and the report goes into your account.'] },
                { p: 'Second, if the report recommends improvements and you meet the income rules, apply for the grant. You have to name the licensed contractor you plan to use, so get written estimates before this step. You choose the contractor. The program checks the license.' },
                { p: 'Third, wait for written approval before work starts. We could not find a published rule that protects work begun early, so do not count on being paid back for it.' },
                { p: 'Fourth, finish the work with permits, ask for the final inspection, and send your payment request with the documents the program asks for. The 2026 statute allows 18 months from approval. The program’s glossary still said one year when we read it, so go by the date in your approval letter.' },
            ],
        },
        {
            h2: 'Who goes first, and what to watch for',
            blocks: [
                { p: 'The statute staggers applications after the program opens. Low-income owners aged 60 or older go first. Other low-income owners follow after 15 days, moderate-income owners aged 60 or older after 30, other moderate-income owners after 45, and everyone else, for inspections, after 60.' },
                { p: 'The program is not an entitlement. It depends on money from the legislature each year, and it stops when that money is committed. Answer any request for more information quickly, because an application is treated as abandoned after 60 days.' },
                { p: 'Be careful with anyone who promises approval, asks for a fee to apply, or wants a deposit because the grant is guaranteed. No contractor can guarantee it.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a written estimate for the openings in your report',
    quoteText: 'Send us your city and the improvements your inspection recommends. We measure each opening and send a line-item proposal with the product approvals listed.',
    cta: 'Request a window and door estimate',
    faqs: [
        { q: 'Is My Safe Florida Home accepting applications?', a: 'The official site said its new portal was live when we checked on December 30, 2026. Funding can run out at any time, so check mysafeflhome.com for today’s status.' },
        { q: 'How much is the My Safe Florida Home grant?', a: 'Up to $10,000. Moderate-income owners get $2 from the state for every $1 they pay. Low-income owners can receive up to $10,000 without a match.' },
        { q: 'Can I get the inspection if I earn too much for the grant?', a: 'Yes, if the home meets the inspection rules. The statute lets you have the inspection without being eligible for a grant, and you can send the report to your insurer to ask about discounts.' },
        { q: 'Does My Safe Florida Home pay for impact windows?', a: 'It can. Windows, exterior doors, garage doors and skylights all count as opening protection when the inspection recommends them.' },
        { q: 'Can I choose my own contractor?', a: 'Yes. You name the contractor in the grant application, and the program checks that the Florida license is active.' },
        { q: 'Do townhouses qualify?', a: 'The 2026 statute covers attached homes of up to three stories on their own parcel. A condominium unit is not described in it.' },
        { q: 'Will the work lower my insurance?', a: 'It may. Insurers give credits for features recorded in a wind inspection, but the amount depends on your insurer and your house. Ask your agent before you count on a figure.' },
        { q: 'Can Brothers Remodelers apply for me?', a: 'No. The application is yours and is signed under penalty of perjury. We can give you a written estimate, our license number, CGC1542451, and the permit and product documents for our work.' },
    ],
    related: [
        { label: 'Wind mitigation inspection', to: '/guides/wind-mitigation-inspection-florida/' },
        { label: 'Hurricane-proofing a house', to: '/guides/hurricane-proof-house-florida/' },
        { label: 'Impact windows', to: '/services/windows/impact-windows/' },
        { label: 'Window replacement cost', to: '/guides/window-replacement-cost-florida/' },
        { label: 'Hurricane shutters vs. impact windows', to: '/services/windows/hurricane-shutters-vs-impact-windows/' },
        { label: 'Garage door cost', to: '/guides/garage-door-replacement-cost-florida/' },
        { label: 'Impact doors', to: '/services/doors/' },
        { label: 'Financing', to: '/financing/' },
    ],
};
