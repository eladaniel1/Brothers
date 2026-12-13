import {
    CVV, CVV_BATH_ADD, CVV_SUITE, DATE, DBPR, FBC, FEMA_FP, FEMA_MSC, NOTE, S553_79, S713, TAMPA, byline,
} from './sources.js';

const sources = [
    { href: CVV, label: '2025 Cost vs. Value Report, Sarasota, Florida' },
    { href: CVV_SUITE, label: 'Cost vs. Value primary suite addition, midrange specification, June 20, 2025' },
    { href: CVV_BATH_ADD, label: 'Cost vs. Value bathroom addition, midrange specification, June 20, 2025' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: FEMA_FP, label: 'FEMA floodplain management' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const additionCostPage = {
    path: '/guides/home-addition-cost-florida/',
    kind: 'guide',
    date: DATE,
    h1: 'Home Addition Cost in Tampa Bay & Sarasota',
    metaTitle: 'Home Addition Cost in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Home addition cost in Tampa Bay and Sarasota using 2025 Sarasota Cost vs. Value suite prices. Slab houses differ. The proposal is written.',
    serviceType: 'Home addition',
    serviceName: 'Home Additions',
    defaultCity: 'Hillsborough County',
    image: '/images/service-additions.webp',
    imageAlt: 'House addition framing against an existing wall',
    photo: '/images/concrete-footing.webp',
    photoAlt: 'A concrete footing excavation, the start of an addition foundation',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Home addition cost' },
    ],
    hero: '',
    byline,
    bylineNote: NOTE,
    answerHeading: 'How much does a home addition cost in Tampa Bay?',
    answer: 'The 2025 Cost vs. Value Sarasota market prices a midrange primary-suite addition at $165,185 and an upscale suite at $339,565. The June 20, 2025 midrange spec is a 24-by-16-foot suite over a crawlspace. A Tampa Bay slab is a different foundation. The written on-site proposal sets the exact price for your house.',
    stats: [
        { num: '$165,185', label: 'Midrange primary suite, Sarasota market, Cost vs. Value 2025' },
        { num: '$339,565', label: 'Upscale primary suite, same Sarasota market and year' },
        { num: '$59,424', label: 'Midrange bathroom addition, same Sarasota market and year' },
        { num: 'Crawlspace', label: 'The published midrange suite spec, not a Florida slab' },
    ],
    sections: [
        {
            h2: 'Three published Sarasota projects, and the foundation they assume',
            blocks: [
                { p: ['The 2025 Sarasota market table prices a midrange primary-suite addition at $165,185 and an upscale primary-suite addition at $339,565. The same table prices a midrange bathroom addition at $59,424. Those are the first figures in each row, the Sarasota column. The table is the ', { t: '2025 Sarasota market page', href: CVV }, '. None of those dollars is a bid for a house in Tampa or Bradenton.'] },
                { p: ['The June 20, 2025 midrange suite specification adds a 24-by-16-foot primary bedroom suite over a crawlspace, with a walk-in closet, a freestanding tub, a separate 3-by-4-foot tile shower, and a double vanity. Carpet in the bedroom, tile in the bath, paint, and lighting are in that write-up. Read it: ', { t: 'primary suite addition, midrange', href: CVV_SUITE }, '. A crawlspace is not how most houses in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota are built. They sit on slabs. The foundation line on a local proposal is therefore not the foundation in that specification.'] },
                { p: ['The midrange bathroom addition specification, also dated June 20, 2025, adds a 6-by-8-foot bath over a crawlspace with poured concrete walls, a fiberglass tub and shower, a toilet, a vanity, and a tile floor. That page is ', { t: 'bathroom addition, midrange', href: CVV_BATH_ADD }, '. It is a small added bath, not a family-room bump-out and not a second story.'] },
            ],
        },
        {
            h2: 'Bump-outs, suites, and a second story',
            blocks: [
                { p: 'A ground-floor bump-out adds a few feet to a kitchen or a family room. The existing slab edge, the roof overhang, and the setback from the side lot line decide whether it fits. It can still be a permitted addition with a new footing, a new slab, and a tie-in that does not dump rain into the old wall.' },
                { p: 'A primary suite on one story is closer to the published project, except for the foundation. On a slab house the new room needs a foundation the engineer designs for this soil, not a crawlspace copied from the specification. Stem walls, a monolithic turn-down, and a thickened edge are different details. The proposal names which one.' },
                { p: 'A second story is a structural question before it is a finish question. The existing walls and the existing foundation have to carry a load they may never have been asked to carry. Interior bearing walls, tie-downs, and a stair eat floor area on the first floor. That scope is not the 24-by-16 crawlspace suite in the report. It is priced from the engineer drawings.' },
                {
                    table: {
                        caption: 'Published 2025 Sarasota addition rows and what a local slab changes',
                        columns: ['Published project', 'Sarasota job cost', 'What the spec assumes', 'Local difference'],
                        rows: [
                            ['Primary suite, midrange', '$165,185', '24 by 16 feet over a crawlspace, with a bath', 'Slab or stem-wall foundation, wind design, flood floor if mapped'],
                            ['Primary suite, upscale', '$339,565', 'A larger defined suite in the same report', 'Same foundation and code issues, plus a higher finish list'],
                            ['Bathroom addition, midrange', '$59,424', '6 by 8 feet over a crawlspace', 'Plumbing through a slab, not a crawlspace floor'],
                            ['Second story', 'Not a row in that table', 'Not described there', 'Existing structure has to be checked before a price exists'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Setbacks, lot coverage, and the FEMA 50 percent rule',
            blocks: [
                { p: ['Side setbacks, rear setbacks, and lot coverage are zoning, and they are checked before the foundation is drawn. An HOA can add a smaller envelope than the county. A flood zone adds a floor elevation. Look up the panel on the ', { t: 'FEMA Flood Map Service Center', href: FEMA_MSC }, '. Substantial improvement rules can apply when the work, plus other improvements, crosses the local threshold against the building value. The plain-language page on this site is the ', { t: 'FEMA 50 percent rule guide', to: '/guides/fema-50-percent-rule/' }, '. FEMA floodplain management background is at ', { t: 'fema.gov', href: FEMA_FP }, '.'] },
                { p: 'A bump-out that looks small on a sketch can still be a substantial improvement if the rest of the permit is large. We do the value test with the building official threshold, not with a rule of thumb from another state. If the project has to be elevated or flood-proofed because of that test, the proposal says so before demolition.' },
                { p: 'An in-law suite with its own kitchen is a different use question and a different page. If the addition is really a second dwelling, read the in-law suite page before you price it as a bedroom wing.' },
            ],
        },
        {
            h2: 'Who permits it and who builds it',
            blocks: [
                { p: ['Additions are permitted under section 553.79. The code edition is the one in effect on the application date. City of Tampa reviews city lots. Unincorporated Hillsborough reviews a Tampa mailing address that is outside the city, including much of Carrollwood and Westchase. The parent service is ', { t: 'home additions', to: '/services/home-additions/' }, '. A screened room is ', { t: 'sunrooms and lanais', to: '/services/sunrooms-lanais/' }, '. A suite with a kitchen is ', { t: 'in-law suites', to: '/services/accessory-dwelling-units/in-law-suites/' }, '.'] },
                { p: 'Plumbing, electrical, and HVAC inside the addition are licensed specialty trade partners. Brothers Remodelers coordinates them under CGC1542451. When the contract exceeds $5,000, the notice of commencement in section 713.135 is part of the paperwork before the first inspection. The statute link is in the source list.' },
                { p: 'Workmanship is warranted for two years. Windows, equipment, and other products follow their manufacturer warranties. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Compare other bids to the same foundation type. A crawlspace price and a slab price are not the same project.' },
                { sources },
            ],
        },
        {
            h2: 'Utilities, tie-in, and living through the work',
            blocks: [
                { p: 'An addition needs a path for supply air, a return or a dedicated unit, and electrical capacity for the new lights and receptacles. The existing panel in a 1970s Tampa house is often full. A licensed electrical specialty trade partner prices a panel change when the load says so. That line is not hidden inside a per-square-foot allowance copied from the crawlspace specification.' },
                { p: 'Plumbing for a new bath crosses the old slab or runs in a new wall. A 6-by-8 published bath assumes a crawlspace where a plumber can hang pipe. On a slab the trench or the tunnel is the cost. The tub-to-shower page is the wet-room detail if the new bath is a shower instead of the fiberglass tub in the midrange specification.' },
                { p: 'The roof tie-in flashes the new roof to the existing wall or into the existing roof plane. That flashing is part of the addition. It is not a contract to replace the entire house roof. If the old roof is at the end of its life, that is a separate conversation and a separate price, written that way.' },
                { p: 'Dust, a temporary kitchen, and which bathroom stays in service are schedule items. A bump-out off a family room can leave the house livable. A suite that takes the only hall bath cannot. The proposal says which rooms are offline. Draws follow inspections: foundation, rough, insulation or drywall as the permit lists, then finishes.' },
                { p: 'Survey, tree, and easement constraints show up on older lots in Hyde Park and on smaller lots in St. Petersburg. A room drawn over a drainage easement does not get a permit because the sketch looked balanced. We start from the survey. The 2025 dollar rows remain the published benchmarks. The lot in front of us is the proposal.' },
            ],
        },
    ],
    quoteHeading: 'Get an addition price for this lot',
    quoteText: 'Tell us bump-out, one-story suite, or second story, and the city. We check setbacks and the flood map, then send a line-item proposal.',
    cta: 'Request an addition estimate',
    faqs: [
        { q: 'How much does a home addition cost in Florida?', a: 'In the 2025 Sarasota Cost vs. Value market, a midrange primary suite is $165,185 and an upscale suite is $339,565. A midrange bath addition is $59,424. A local slab is priced in the proposal.' },
        { q: 'Are those figures a Brothers bid?', a: 'No. They are the Journal of Light Construction 2025 Sarasota job costs for defined projects. The price for this lot is a written proposal under CGC1542451.' },
        { q: 'Why does the suite specification say crawlspace?', a: 'That is what the June 20, 2025 midrange specification says. Most houses we add onto here are slab houses. The foundation detail changes, and the dollar changes with it.' },
        { q: 'What is a bump-out?', a: 'A short ground-floor extension of an existing room. It still needs a foundation, a tie-in, and a zoning check. It is not automatically a small permit.' },
        { q: 'Can you add a second story?', a: 'When the existing walls and foundation can carry it, or can be strengthened as the engineer draws. There is no 2025 Sarasota row that prices a second story by itself.' },
        { q: 'What is the FEMA 50 percent rule doing in an addition price?', a: 'In a flood zone, improvement value compared with building value can change how much of the house must meet current flood rules. The guide on this site explains the test. The official makes the call.' },
        { q: 'Do setbacks stop an addition?', a: 'They can. Side yards in older Tampa and St. Petersburg lots are often already tight. We measure the lot before we draw a room that zoning will reject.' },
        { q: 'Is a sunroom priced on this page?', a: 'No. A glass room has its own cost guide. The suite and bath rows here are ordinary framed additions in the report.' },
        { q: 'Who permits a Tampa addition?', a: 'The City of Tampa if the parcel is inside the city. Hillsborough County if it is unincorporated. The mailing city is not the test.' },
        { q: 'Do you coordinate the trades?', a: 'Yes, under CGC1542451. Plumbing, electrical, and HVAC are licensed specialty trade partners.' },
        { q: 'What is a notice of commencement?', a: 'On a direct contract over $5,000, Florida requires it to be recorded and a copy filed before the first inspection. You sign it. We record and file the copy.' },
        { q: 'How do I compare two addition bids?', a: 'Match the foundation type, the square footage, the bath if any, the wind design, and whether flood elevation is included. A crawlspace allowance is not a slab allowance.' },
        { q: 'Can the work be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'What warranty covers the addition?', a: 'Two years on workmanship, plus manufacturer warranties on windows, equipment, and other installed products.' },
        { q: 'Where is the in-law suite page?', a: 'Linked below. A kitchen and a separate entrance can make the project a dwelling question, not just a bedroom addition.' },
    ],
    related: [
        { label: 'Home additions', to: '/services/home-additions/' },
        { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
        { label: 'Sunroom addition cost', to: '/guides/sunroom-lanai-addition-cost-florida/' },
        { label: 'In-law suites', to: '/services/accessory-dwelling-units/in-law-suites/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Whole-home remodel in Tampa', to: '/services/whole-home-remodeling/tampa/' },
    ],
};
