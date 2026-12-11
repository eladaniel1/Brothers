import {
    DATE, DBPR, FBC, FBC_REPORT, FLOIR, ICC_FBC, MSFH, S553, S627, byline,
} from './sources.js';

const sources = [
    { href: S627, label: 'Florida Statutes § 627.0629, residential property insurance rate filings' },
    { href: FLOIR, label: 'Florida Office of Insurance Regulation' },
    { href: FBC, label: 'Florida Building Commission, including product approval' },
    { href: FBC_REPORT, label: 'Florida Building Commission annual report, FY 2025–2026' },
    { href: ICC_FBC, label: '2026 Florida Building Code, Building, Ninth Edition, effective date notice' },
    { href: S553, label: 'Florida Statutes § 553.73' },
    { href: MSFH, label: 'My Safe Florida Home applicant portal' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const shutterPage = {
    path: '/services/windows/hurricane-shutters-vs-impact-windows/',
    kind: 'service',
    date: DATE,
    h1: 'Hurricane Shutters vs Impact Windows: Cost, Code & Insurance in Tampa Bay & Sarasota',
    metaTitle: 'Hurricane Shutters vs Impact Windows in Tampa Bay | Brothers Remodelers',
    metaDescription: 'An honest comparison of hurricane shutters and impact windows for Tampa Bay and Sarasota: code, insurance credits, and cost. We install impact windows, not shutters.',
    serviceType: 'Impact window installation',
    serviceName: 'Impact windows',
    defaultCity: 'Pinellas County',
    image: '/images/odessa-house.webp',
    imageAlt: 'One-story Florida stucco house with glass windows and an attached garage',
    photo: '/images/service-windows.webp',
    photoAlt: 'Large dark-framed windows in a living room',
    crumbs: [
        { label: 'Services', to: '/services' },
        { label: 'Windows', to: '/services/windows' },
        { label: 'Shutters vs impact windows' },
    ],
    hero: 'A comparison for homeowners who are choosing opening protection. Brothers Remodelers installs impact windows. We do not install hurricane shutters.',
    byline,
    bylineNote: 'This is a comparison, not a shutter-installation offer. Insurance discounts are set by your insurer under Florida law. We do not quote a premium, a percent off, or a grant amount. My Safe Florida Home funding changes. Check the program before you count on it.',
    answerHeading: 'Are hurricane shutters or impact windows the better buy in Tampa Bay?',
    answer: 'Neither is automatically cheaper or automatically more insurance once the house and the insurer are in the sentence. In the wind-borne debris region, the Florida Building Code lets a glazed opening be impact-rated glass or a standard window covered by an approved shutter. Shutters usually cost less up front and only work when someone deploys them before the wind arrives. Impact windows cost more up front and stay in the opening all year. Brothers Remodelers installs impact windows and impact doors in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota under license CGC1542451. We do not sell or install accordion, roll-down, colonial, or panel shutters. Use this page to compare. Use us when the choice is impact glass.',
    stats: [
        { num: 'Two paths', label: 'Impact glazing or an approved shutter, where the code requires opening protection' },
        { num: 'No percent', label: 'Statute requires insurer credits. It does not print your discount' },
        { num: 'Dec 31, 2026', label: 'Effective date of the Florida Building Code, 9th Edition (2026)' },
        { num: 'Impact glass', label: 'What Brothers Remodelers installs. Not shutters' },
    ],
    sections: [
        {
            h2: 'Read this as a comparison, not a shutter bid',
            blocks: [
                { p: 'People search hurricane shutters because that is the product they grew up putting up. The decision in a Tampa, St. Petersburg, Clearwater, Sarasota, or Bradenton house is usually opening protection: how the glass stays in the wall when debris flies, and what your insurer will record afterward. Shutters are one product. Impact windows are another. A company that installs only one of them should say so.' },
                { p: ['We install impact windows. The installation page is ', { t: 'hurricane impact window installation', to: '/services/windows/impact-windows/' }, ', and the broader window service is ', { t: 'windows', to: '/services/windows/' }, '. If you want shutters, hire a company that installs shutters and can show the Florida product approval for that shutter on your wall. We will not take a shutter deposit.'] },
                {
                    figure: {
                        src: '/images/palm-entry.webp',
                        alt: 'White Florida cottage porch with a door, windows, and palm fronds',
                        caption: 'A Florida cottage porch. Decorative trim is not the same thing as a code-approved hurricane shutter.',
                    },
                },
            ],
        },
        {
            h2: 'What the code actually allows',
            blocks: [
                { p: ['Where the Florida Building Code puts a house in a wind-borne debris region, glazed openings need protection. The two compliant ideas are impact-rated glazing, or an approved covering over a window that is not itself impact-rated. Tampa Bay and Sarasota are outside the high-velocity hurricane zone. That zone is Miami-Dade and Broward. We do not work in those two counties, and we do not copy a high-velocity detail onto a local wall just because the label is famous. The commission publishes the code and the product-approval program at ', { t: 'floridabuilding.org', href: FBC }, '.'] },
                { p: ['The 9th Edition (2026) becomes effective December 31, 2026. The International Code Council listing for the 9th Edition building volume states that effective date, and the Florida Building Commission annual report for fiscal year 2025–2026 says the approved changes take effect that day. Florida Statutes section 553.73(7)(d) says the edition in effect on the permit application date governs the work for the life of the permit. A window permit filed before the effective date stays on the edition that was in force at filing. Statute: ', { t: 'section 553.73', href: S553 }, '. Code notice: ', { t: '9th Edition building volume', href: ICC_FBC }, '.'] },
                { p: 'The address decides the design pressure. A house on the Pinellas beaches or a Sarasota barrier island is not the same pressure as a house in Wesley Chapel or east Manatee, even though both can fall inside a debris region. The product approval has to match the pressure of that wall. A shutter or a window that was approved for a lower pressure is not a spare part. The impact-window page explains how we specify the glass. This page stops at the choice between the two code paths.' },
            ],
        },
        {
            h2: 'Shutters and impact windows side by side',
            blocks: [
                {
                    table: {
                        caption: 'Hurricane shutters compared with impact windows for a Tampa Bay or Sarasota house',
                        columns: ['Question', 'Approved hurricane shutters', 'Impact windows'],
                        rows: [
                            ['Code role', 'An approved covering. Protection exists when the shutter is deployed', 'The glazing and frame are the protection, in place all year'],
                            ['Upfront cost pattern', 'Often the lower construction check, especially panels or accordion on a few openings', 'Higher construction check, because every opening becomes a rated unit'],
                            ['The day a storm is coming', 'Someone has to be home, able, and on time to close them', 'Nothing to deploy. The window is already the protection'],
                            ['Empty house or a rental week', 'A shutter left open is not protection', 'The rating does not depend on a last-minute visit'],
                            ['HOA and street view', 'Accordion and roll-down housings are visible hardware. Some boards restrict them', 'The window looks like a window. Some boards still control frame color and grid style'],
                            ['Insurance credit', 'Can be recorded if the approval and the installation match what the inspector can verify', 'Can be recorded the same way. The insurer sets the dollar credit, not the contractor'],
                            ['Who we will install', 'Not us', 'Yes. That is the trade we do'],
                        ],
                    },
                },
                { p: 'Panel shutters live in the garage until you need them, then they need a ladder, clips, and time. Accordion shutters stay on the wall and fold. Roll-down shutters stay in a housing. Colonial and Bahama shutters can be decorative, code-rated, or both, and a decorative panel with no approval is trim. If the approval is not on the product, it is not the code path, no matter how stormy it looks from the curb.' },
                { p: 'Impact windows are laminated glass in a frame tested as a unit. They do not make the house silent, and they do not make it a safe room. They keep the opening closed so wind and rain do not pressurize the rooms. A window is only as good as the flashing. The failure we plan for is water in the block wall, not only a broken lite.' },
            ],
        },
        {
            h2: 'Insurance credits, without a fake percent',
            blocks: [
                { p: ['Florida Statutes section 627.0629 says the legislature intends insurers to give savings to people who install windstorm mitigation, and that a residential rate filing must include actuarially reasonable discounts, credits, or other differences for features that reduce wind loss. The list includes opening protection and window, door, and skylight strength. Credits for features that meet the Florida Building Code minimums have to be in the filing. Since October 1, 2023, each insurer covered by that section has to post information about its hurricane mitigation discounts on its website, on or linked from the home page or the main property-insurance page. The Office of Insurance Regulation reevaluates the features and the credits on a cycle the statute describes, including a reevaluation by January 1, 2025 and every five years after. The text is ', { t: 'section 627.0629', href: S627 }, '. The office is ', { t: 'floir.com', href: FLOIR }, '.'] },
                { p: 'That statute does not say your premium falls by a number we can print. Two neighbors with the same windows can see different credits because the rest of the roof, the opening count, the deductible, and the carrier are not the same. A wind-mitigation inspection, done by a qualified inspector, is what the carrier uses to record impact glass or approved shutters. We leave you the product approvals and the installation record. We do not write the premium, and we do not tell you to drop shutters or buy windows because of a percent we made up.' },
                { p: ['My Safe Florida Home is the state program homeowners ask about for inspections and opening-protection grants. The applicant portal was live when we checked it. Eligibility and funding move with the program. Look at ', { t: 'mysafeflhome.com', href: MSFH }, ' before you subtract a grant from a window bid. We will not put a grant dollar on a proposal.'] },
            ],
        },
        {
            h2: 'Cost, in the only way that is honest',
            blocks: [
                { p: 'Shutters are usually the smaller check when you are protecting openings you already have, and when you are willing to deploy them. Impact windows are a larger check because you are replacing the opening, not hanging a cover on it. Whole-house impact glass is a different project from four panel shutters on the front bedrooms. Comparing those two headlines is how people get angry at both products.' },
                {
                    table: {
                        caption: 'What actually changes the money, without a fake price list',
                        columns: ['Driver', 'How it hits shutters', 'How it hits impact windows'],
                        rows: [
                            ['Opening count and size', 'More panels, more accordion track, or a larger roll-down housing', 'More units, and large sliders cost more than a small bath window'],
                            ['Design pressure', 'The shutter approval has to reach the pressure of that wall', 'The window approval has to reach the same pressure. A lower-pressure unit is not a bargain'],
                            ['Access and stories', 'Second-story panels are a ladder problem every storm, not just on install day', 'Install is once. Upper openings still need a safe setup to replace the unit'],
                            ['Wall type', 'Fasteners into block or wood have to match the approval', 'Block and stucco need flashing, not just a deeper screw'],
                            ['Doors', 'A slider is a wide span to cover', 'An impact slider is its own unit. See the doors service if the sliders are the project'],
                        ],
                    },
                },
                { p: 'Ask a shutter company for a shutter number. Ask us for an impact-window number. Do not ask either of us to invent the other trade so the spreadsheet looks complete. If you want both prices, you need both kinds of proposals, from people who actually do that work.' },
            ],
        },
        {
            h2: 'Daily life: noise, security, energy, and the HOA',
            blocks: [
                { p: 'Shutters, once closed, darken the house and block the view. That is the point during a storm and a nuisance if you close them for every afternoon thunderstorm. Impact windows leave the view and the daylight. Laminated glass can feel quieter than a single old lite. We do not publish a decibel cut. If noise from a road in Largo or a flight path is the reason you are replacing glass, say so, and we will talk about the glass makeup without promising a studio.' },
                { p: 'A closed shutter is a physical cover. An impact window is harder to kick through than a single pane and still is not a security door. Locks and the door itself are the security conversation. For energy, a new impact window is specified with the Florida energy code values for that opening. We do not promise a utility-bill drop. The old single-pane aluminum window and the new unit are not the same, and the bill is still mostly the air conditioner.' },
                { p: 'Associations notice accordion boxes and roll-down housings. Some allow them on the rear lanai and refuse them on the street elevation. Some want a Bahama shutter that is also rated. Some only care about frame color on an impact window. Bring the architectural rules to the visit. We can match an impact-window color to a written rule. We cannot install a shutter the board wants if we do not install shutters at all.' },
            ],
        },
        {
            h2: 'If you choose impact windows',
            blocks: [
                { p: 'We measure every opening, confirm whether the address is in a wind-borne debris region, and match a Florida product approval to the design pressure. The permit is filed with the city or the county that owns the parcel. The old window comes out, the opening is repaired if the buck or the buck surround is soft, and the new unit is flashed so water leaves the wall. Inspections use the approval that was submitted. You get that paperwork for the wind-mitigation inspector and the insurer.' },
                { p: ['Doors are a separate opening. A sliding glass door is often the largest one on the house. The ', { t: 'doors', to: '/services/doors/' }, ' page is the impact-door conversation. Whole-house projects that include the openings sit with ', { t: 'whole-home remodeling', to: '/services/whole-home-remodeling/' }, '.'] },
                { p: ['Workmanship is warranted for two years. The window manufacturer warranty is in the closeout. Financing, if you want it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', { t: 'financing', to: '/financing/' }, '. The license is CGC1542451, on the ', { t: 'DBPR record', href: DBPR }, '.'] },
                {
                    figure: {
                        src: '/images/patio-sliders.webp',
                        alt: 'White stucco building with a sliding glass door and a small patio',
                        caption: 'A sliding glass door is often the largest opening on the house. This photo is a door and a patio, not a rated shutter and not a product approval.',
                    },
                },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get an impact window estimate',
    quoteText: 'If shutters are what you want, this is the wrong company, and that is a useful answer. If you want impact glass, we measure the openings and send a line-item proposal.',
    cta: 'Request an impact window estimate',
    faqs: [
        { q: 'Does Brothers Remodelers install hurricane shutters?', a: 'No. We install impact windows and impact doors. Accordion, roll-down, panel, colonial, and Bahama shutters are a different trade. This page compares the two so you can choose. It is not a shutter proposal.' },
        { q: 'Are hurricane shutters cheaper than impact windows?', a: 'They often are, up front, because you are covering an opening instead of replacing it. Impact windows cost more because the rated glass and frame are the product. A fair comparison uses the same openings. Four panels are not a whole-house window quote.' },
        { q: 'Which one gets the bigger insurance discount?', a: 'Florida law requires insurers to file credits for opening protection. It does not publish your percent. The carrier applies its own filed credit after a wind-mitigation inspection records what is actually on the house. We do not quote a premium.' },
        { q: 'Do I still need shutters if I have impact windows?', a: 'Not for the openings that are already impact-rated and approved for that wall. A shutter over impact glass is a second layer some people want. The code path is one or the other for a given opening. Mixing them without a reason just adds hardware.' },
        { q: 'Do shutters count for code if I forget to close them?', a: 'No. A shutter protects the opening when it is deployed and attached the way the approval describes. An open accordion shutter is not protection. Impact glass does not have that step.' },
        { q: 'Are Tampa Bay houses in the high-velocity hurricane zone?', a: 'No. The high-velocity hurricane zone is Miami-Dade and Broward. We do not work there. Many addresses in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota are still in a wind-borne debris region, and those openings need a rated window or an approved shutter.' },
        { q: 'What is a Florida product approval?', a: 'It is the approval the building department looks for on a window, a door, or a shutter, matched to the design pressure of the wall. A famous label from a different pressure is not a substitute. The Florida Building Commission runs that program.' },
        { q: 'Will the 2026 code change this choice?', a: 'The 9th Edition takes effect December 31, 2026. The edition on the permit application date governs that permit. The choice between impact glazing and an approved covering is the opening-protection idea the code already uses. We specify to the edition the application falls under.' },
        { q: 'What is My Safe Florida Home right now?', a: 'It is the state program for wind-mitigation help, and the applicant portal was open when this page was updated. Grants and rules change. Check mysafeflhome.com before you subtract a grant from a bid. We will not print a grant amount.' },
        { q: 'Do impact windows lower my energy bill?', a: 'We do not state a bill cut. New glass is specified to the energy code for the opening. Replacing a leaking single-pane window changes the opening. The utility bill is still mostly cooling, and we do not promise a number.' },
        { q: 'Are impact windows quieter?', a: 'Laminated glass is often calmer than a thin old lite. We do not publish a decibel reduction. If road noise is the main goal, say that at the measure so the glass discussion stays honest.' },
        { q: 'Can an HOA force shutters or forbid them?', a: 'Many associations restrict accordion and roll-down hardware on the street side and still allow impact windows in an approved color. Bring the written rule. We install the impact-window path. We do not install a shutter to satisfy a board.' },
        { q: 'Do I need a permit for either product?', a: 'Yes for a window replacement, and yes for shutters that are the code protection on the opening. The city or the county reviews it. We file permits for the impact windows we install. We do not file shutter permits because we do not install shutters.' },
        { q: 'How long does impact window installation take?', a: 'The schedule follows the opening count, the factory lead time, and the inspection. We write it after measuring. We do not print one duration for a bath window and a whole-house package.' },
        { q: 'What warranty and financing apply if I hire you for impact windows?', a: 'Two years on workmanship, plus the manufacturer warranty on the window. Financing is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The license on the contract is CGC1542451.' },
    ],
    related: [
        { label: 'Hurricane impact window installation', to: '/services/windows/impact-windows/' },
        { label: 'Windows', to: '/services/windows/' },
        { label: 'Doors', to: '/services/doors/' },
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
        { label: 'Financing', to: '/financing/' },
        { label: 'Remodeling permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
    ],
};
