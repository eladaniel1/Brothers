import { bylineNote, notOurPrice } from '../batch10/sources.js';
import { DBPR, byline } from '../batch5/sources.js';
import { stormUpgradePrices } from '../marketPrices.js';
import { CHECKED, FEMA_P804, FEMA_WIND_FACTS, FORM_1802 } from './sources.js';

const sources = [
    { href: FEMA_P804, label: 'FEMA P-804, Wind Retrofit Guide for Residential Buildings (April 2023)' },
    { href: FEMA_WIND_FACTS, label: 'FEMA, Improving Windstorm Resilience fact sheet (February 2023)' },
    { href: FORM_1802, label: 'Florida Office of Insurance Regulation, form OIR-B1-1802 (Rev. 04/26)' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const hurricaneProofPage = {
    path: '/guides/hurricane-proof-house-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'How to Make a Florida House Hurricane-Resistant',
    metaTitle: 'Hurricane-Proof House in Florida: What to Upgrade First',
    metaDescription: 'No house is fully hurricane-proof, but the order of upgrades matters. See what FEMA puts first, what impact openings cost and what to do before a storm.',
    serviceType: 'Impact window and door installation',
    serviceName: 'Impact windows, doors and garage doors',
    defaultCity: 'Hillsborough County',
    image: '/images/stucco-arch.webp',
    imageAlt: 'White stucco house with an arched window, a tile roof and palms',
    photo: '/images/patio-sliders.webp',
    photoAlt: 'White stucco house with wide sliding glass doors onto a patio',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Hurricane-resistant house' },
    ],
    hero: 'Which parts of the house fail first, the order FEMA recommends fixing them in, and what the openings cost.',
    byline,
    bylineNote,
    answerHeading: 'Can you make a house hurricane-proof?',
    answer: 'No house is fully hurricane-proof, but you can make one much harder to damage. FEMA’s order is roof first, then windows, doors, garage door, soffits and gable ends, then stronger connections from the roof to the foundation. For wind, the goal is to keep the roof on and the outside closed. Flooding is a separate problem, and you still leave when told to.',
    stats: [
        { num: '3 stages', label: 'FEMA’s order: roof, then openings, then the connections that tie the house together' },
        { num: '$700–$2,875', label: 'Published national price for one impact window' },
        { num: '$1,500–$3,900', label: 'Published Tampa price for a new double garage door, before any extra for wind rating' },
    ],
    sections: [
        {
            h2: 'What to upgrade first',
            blocks: [
                { p: ['FEMA’s ', { t: 'wind retrofit guide', href: FEMA_P804 }, ' sorts the work into three packages. Each one builds on the one before, so new windows on a house with a failing roof are out of order.'] },
                {
                    table: {
                        caption: 'FEMA wind retrofit packages, in order',
                        columns: ['Package', 'What it covers', 'Why it comes there'],
                        rows: [
                            ['1. Basic', 'Roof covering, roof deck, sealed deck and attic vents', 'Water through a damaged roof ruins the inside'],
                            ['2. Intermediate', 'Windows, skylights, entry doors, garage doors, gable ends, soffits, porches and carports', 'A broken opening lets wind push up on the roof from inside'],
                            ['3. Advanced', 'Pressure-rated openings and a continuous path of connectors from roof to foundation', 'It keeps the frame together, and usually means opening walls'],
                        ],
                    },
                },
                { p: 'Brothers Remodelers does the windows, doors, garage doors and framing work. We do not do roofing, so start with a licensed roofer if the roof is old or was never inspected.' },
            ],
        },
        {
            h2: 'Windows and glass doors',
            blocks: [
                { p: 'You have two good choices. Impact glass stays in place all year and needs nothing from you when a storm turns at night. Rated shutters cost less up front, but someone has to be there to close them.' },
                { p: 'Tape does nothing. It does not hold glass together or keep the wind out. Plywood is better than bare glass, but it takes hours to cut and hang, so it is a plan for the week before, not the day before.' },
                { p: ['Look beyond the windows. A sliding door is often the largest piece of glass in the house. Compare the options in ', { t: 'hurricane shutters vs. impact windows', to: '/services/windows/hurricane-shutters-vs-impact-windows/' }, ', and see ', { t: 'impact sliding glass doors', to: '/services/doors/impact-sliding-glass-doors/' }, '.'] },
            ],
        },
        {
            h2: 'The garage door is the opening people forget',
            blocks: [
                { p: 'It is the widest opening in most houses and one of the thinnest. If it bends in, the wind fills the garage and pushes up on the roof above it.' },
                { p: ['Check the label on the inside of the door for a wind pressure rating. No label usually means no rating. FEMA’s ', { t: 'windstorm fact sheet', href: FEMA_WIND_FACTS }, ' recommends a pressure-resistant sectional door, fastened the way its listing requires. In Florida, the building department’s design pressure for your address decides which door you can install.'] },
                { p: ['A bracing kit may be an option if the door is otherwise sound. Otherwise a rated ', { t: 'garage door replacement', to: '/services/garage-doors/' }, ' is the fix.'] },
            ],
        },
        {
            h2: 'Doors, soffits, porches and gable ends',
            blocks: [
                { p: 'Entry doors fail at the lock and the hinges. A solid door that opens outward, with long screws into the framing and a deadbolt, holds better than a hollow one. Double doors need bolts at the top and bottom of the door that stays shut.' },
                { p: 'Soffits are the panels under the roof edge. When they blow out, rain goes straight into the attic. Push gently on yours. If a panel moves, it needs better fastening.' },
                { p: 'A gable end is the triangle of wall at the end of a pitched roof. It can fold in or out if it is not braced inside the attic. Bracing it is carpentry, and it is often one of the simpler jobs on this list.' },
                { p: 'Carports, screen rooms and porch roofs catch wind from below. If yours was built without a permit, have the posts and connections looked at before next season.' },
            ],
        },
        stormUpgradePrices,
        {
            h2: 'Help paying for it, and what it does for insurance',
            blocks: [
                { p: ['The state’s ', { t: 'My Safe Florida Home program', to: '/guides/my-safe-florida-home-grant/' }, ' offers a free inspection and, for owners who meet its income and home rules, a grant of up to $10,000.'] },
                { p: ['Insurers give credits for storm features, but only after an inspector records them. A ', { t: 'wind mitigation inspection', to: '/guides/wind-mitigation-inspection-florida/' }, ' grades your openings by the weakest one, so finish the whole set. New windows, doors and garage doors usually need a permit. Keep the final inspection and the product approvals with your insurance papers.'] },
            ],
        },
        {
            h2: 'Before the season, and before a storm',
            blocks: [
                { p: 'In spring, test every shutter, trim branches that hang over the roof, reseal gaps around windows, and photograph each room. Check that the garage door label is still readable. Order parts then, because lead times grow once a storm is on the map.' },
                { p: 'When a storm is close, bring in anything the wind can throw. Close and lock every window and inside door.' },
                { p: 'Strong windows do not stop storm surge. Look up your evacuation zone and your flood zone, which are two different maps. FEMA’s own guide says to follow evacuation orders even after the upgrades are done.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get the openings priced as one set',
    quoteText: 'Send us your city and how many windows, doors and garage doors you have. We measure each opening and send a line-item proposal with the product approvals.',
    cta: 'Request a storm-upgrade estimate',
    faqs: [
        { q: 'What is the best way to protect windows during a hurricane?', a: 'Impact-rated windows, or rated shutters closed before the wind arrives. Plywood is a fallback. Tape does not protect the glass.' },
        { q: 'What should I upgrade first?', a: 'The roof, if it is worn or poorly attached. FEMA puts it ahead of everything else. Then protect every opening, including the garage door, and then add stronger connections.' },
        { q: 'Are concrete block houses hurricane-proof?', a: 'No. Block walls hold up well to wind, but the roof, windows, doors and garage door are the same weak points as in any other house.' },
        { q: 'How much does it cost to hurricane-proof a house?', a: 'It depends on what the house already has. Published prices run $700 to $2,875 for each impact window and $1,500 to $3,900 for a double garage door in Tampa. Roof work is extra and needs a roofer’s quote.' },
        { q: 'Do I need impact windows if I have shutters?', a: 'Not if the shutters are rated, cover every opening and get closed in time. Many owners change to impact glass because they travel or cannot hang panels.' },
        { q: 'Should I open a window during a hurricane?', a: 'No. Letting wind in raises the pressure under the roof. Keep every window and door closed.' },
        notOurPrice,
    ],
    related: [
        { label: 'Impact windows', to: '/services/windows/impact-windows/' },
        { label: 'Impact doors', to: '/services/doors/' },
        { label: 'Garage doors', to: '/services/garage-doors/' },
        { label: 'Wind mitigation inspection', to: '/guides/wind-mitigation-inspection-florida/' },
        { label: 'My Safe Florida Home grant', to: '/guides/my-safe-florida-home-grant/' },
        { label: 'FEMA 50% rule', to: '/guides/fema-50-percent-rule/' },
    ],
};
