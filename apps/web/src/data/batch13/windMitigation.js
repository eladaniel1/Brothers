import { notOurPrice, bylineNote } from '../batch10/sources.js';
import { DBPR, byline } from '../batch5/sources.js';
import { windInspectionPrices } from '../marketPrices.js';
import { CFO_DISCOUNTS, CHECKED, FLOIR_WIND, FORM_1802, S627_711 } from './sources.js';

const sources = [
    { href: FORM_1802, label: 'Florida Office of Insurance Regulation, form OIR-B1-1802 (Rev. 04/26)' },
    { href: FLOIR_WIND, label: 'Florida Office of Insurance Regulation, wind mitigation resources' },
    { href: CFO_DISCOUNTS, label: 'Florida Department of Financial Services, premium discounts for hurricane loss mitigation' },
    { href: S627_711, label: 'Florida Statutes section 627.711 (2026)' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const windMitigationPage = {
    path: '/guides/wind-mitigation-inspection-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Wind Mitigation Inspection in Florida: Cost and What It Checks',
    metaTitle: 'Wind Mitigation Inspection in Florida: Cost and Checklist',
    metaDescription: 'A wind mitigation inspection costs about $75 to $150 and can lower your insurance. See what the 2026 form checks, who can sign it and how windows count.',
    serviceType: 'Impact window and door installation',
    serviceName: 'Impact windows, doors and garage doors',
    defaultCity: 'Hillsborough County',
    image: '/images/odessa-house.webp',
    imageAlt: 'Two-story Florida house with a tile entry roof and palms',
    photo: '/images/garage-section.webp',
    photoAlt: 'House with a white sectional garage door and a front porch',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Wind mitigation inspection' },
    ],
    hero: 'What the inspector looks for on the state’s new form, what a visit costs, and which upgrades change the answers.',
    byline,
    bylineNote,
    answerHeading: 'What is a wind mitigation inspection, and what does it cost?',
    answer: 'A wind mitigation inspection records the features that help your house resist a hurricane, on a state form your insurer uses to set discounts. Published prices run from $75 to $150. The form is good for up to five years if the house does not change. Inspections since April 1, 2026 have to use the new version of the form.',
    stats: [
        { num: '$75–$150', label: 'Published price for the inspection' },
        { num: '5 years', label: 'The longest a completed form stays valid' },
        { num: 'April 1, 2026', label: 'The date the revised state form took effect' },
    ],
    sections: [
        {
            h2: 'What the 2026 form checks',
            blocks: [
                { p: ['The form is called OIR-B1-1802, and the current version is marked Rev. 04/26. You can read the ', { t: 'full form', href: FORM_1802 }, ' before the visit. These are the parts that describe your house:'] },
                {
                    table: {
                        caption: 'Sections of form OIR-B1-1802, Rev. 04/26',
                        columns: ['Section', 'What the inspector records'],
                        rows: [
                            ['Building code', 'Which code was in force when the permit for the house was filed'],
                            ['Wind region', 'The design wind speed where the house stands'],
                            ['Roof slope', 'Whether the main roof is steeper than 6 in 12'],
                            ['Roof covering', 'The material, and its permit date or product approval number'],
                            ['Roof deck attachment', 'The size and spacing of the nails that hold the deck down'],
                            ['Roof-to-wall connection', 'Toenails, clips, single wraps, double wraps or a structural connection'],
                            ['Roof shape', 'Hip, flat or other'],
                            ['Sealed roof deck', 'Whether a second layer keeps water out if the covering blows off'],
                            ['Opening protection', 'The rating of the windows, doors, skylights and garage door'],
                        ],
                    },
                },
                { p: 'The form asks for at least one photo or document for each feature from the wind region onward. If the inspector cannot see something, such as clips in an attic with no access, it is marked as unknown and is unlikely to earn a credit.' },
            ],
        },
        {
            h2: 'One weak opening sets the score for all of them',
            blocks: [
                { p: 'Opening protection is graded by the weakest opening in the house, not by the average. A home with eleven impact windows and one plain bathroom window is graded on the bathroom window.' },
                { p: 'The form looks at glass openings, such as windows, sliding doors and skylights, and at solid ones, such as entry doors and the garage door. The top grade is for products tested against a nine-pound missile and repeated pressure. A lower grade covers products tested with a smaller missile. Plywood panels have a grade of their own, and unprotected glass gets no credit.' },
                { p: ['That is why the garage door and the back door matter. If you are replacing windows for the insurance credit, list every opening first and finish the set. Our guides cover the cost of ', { t: 'impact windows', to: '/guides/window-replacement-cost-florida/' }, ' and ', { t: 'garage doors', to: '/guides/garage-door-replacement-cost-florida/' }, '.'] },
                { p: 'The new form also has an answer for openings that are damaged and need repair or replacement. The form says those can disqualify the home from the discounts, so fix a rotten frame or a cracked pane before you book the visit.' },
            ],
        },
        windInspectionPrices,
        {
            h2: 'Who can do the inspection',
            blocks: [
                { p: ['Florida law lists who may sign the form: a home inspector with hurricane mitigation training, a building code inspector, a general, building or residential contractor, an engineer or an architect. An insurer can also accept someone else it considers qualified. The list is in ', { t: 'section 627.711', href: S627_711 }, '.'] },
                { p: 'Pick someone who is not selling you the upgrade. Ask for the license number and look it up. Ask how many photos you will get, and make sure the inspector will go into the attic.' },
                { p: 'Your insurer can have the form checked by its own inspector, at its own cost. Knowingly giving a false form to get a discount is a misdemeanor in Florida.' },
            ],
        },
        {
            h2: 'How much it can save',
            blocks: [
                { p: ['There is no honest single number. The discount applies to the wind part of your premium, and each insurer files its own table. The state does publish one firm figure. A house built to the 2001 Florida Building Code or later gets a discount of at least 68 percent on the wind part, according to the ', { t: 'Department of Financial Services', href: CFO_DISCOUNTS }, '.'] },
                { p: 'For an older house, the amount depends on what is there or what you add. Ask your agent two questions before you spend money on an upgrade: how much of my premium is for wind, and what would change if every opening were impact-rated?' },
                { p: ['Insurers also have to post their discount information online. The state’s ', { t: 'wind mitigation page', href: FLOIR_WIND }, ' explains how that works.'] },
            ],
        },
        {
            h2: 'Get ready for the visit, and when to repeat it',
            blocks: [
                { p: 'Clear a path to the attic hatch. Find the permit for the roof and for any window or door project. Keep the product approval numbers, because a sticker on the glass is not always there years later. Unlock the garage and any shutters.' },
                { p: 'Get a new inspection after a new roof, new windows, new exterior doors or a new garage door. The old form describes a house that no longer exists, and the credit you paid for will not appear until the insurer sees the new one.' },
                { p: ['The state also runs a free inspection program. It has its own rules and can lead to a grant. See ', { t: 'My Safe Florida Home', to: '/guides/my-safe-florida-home-grant/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Upgrade the openings that hold your score down',
    quoteText: 'Send us the opening protection page from your report. We measure those windows and doors and send a line-item proposal with the product approval for each one.',
    cta: 'Request a window and door estimate',
    faqs: [
        { q: 'How much does a wind mitigation inspection cost in Florida?', a: 'Kin, a home insurer that serves Florida, lists $75 to $150. Angi gives the same range nationally, with an average of $100. Booking it with another inspection can lower the price.' },
        { q: 'How long is a wind mitigation inspection good for?', a: 'Up to five years, as long as the house has no material changes and the form has no errors.' },
        { q: 'Is my old wind mitigation form still valid?', a: 'The state says inspections made before April 1, 2026 may use the old form, and a form is valid for up to five years. Ask your insurer whether the new version would help you.' },
        { q: 'Do all windows have to be impact-rated to get the credit?', a: 'For full opening-protection credit, yes, or be covered by a rated shutter. The form grades the house by its weakest opening, and that includes doors, skylights and the garage door.' },
        { q: 'Is a wind mitigation inspection the same as a four-point inspection?', a: 'No. A four-point inspection looks at the age and condition of the roof, wiring, plumbing and air conditioning. A wind mitigation inspection looks only at storm resistance and is used for discounts.' },
        { q: 'Is a wind mitigation inspection required?', a: 'It is how you prove the features that earn a discount, so most owners get one by choice. Some insurers may ask for it, so check with your agent.' },
        notOurPrice,
    ],
    related: [
        { label: 'My Safe Florida Home grant', to: '/guides/my-safe-florida-home-grant/' },
        { label: 'Hurricane-proofing a house', to: '/guides/hurricane-proof-house-florida/' },
        { label: 'Impact windows', to: '/services/windows/impact-windows/' },
        { label: 'Window replacement cost', to: '/guides/window-replacement-cost-florida/' },
        { label: 'Garage door cost', to: '/guides/garage-door-replacement-cost-florida/' },
        { label: 'Doors', to: '/services/doors/' },
    ],
};
