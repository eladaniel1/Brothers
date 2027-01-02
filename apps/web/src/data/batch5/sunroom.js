import { DBPR, FEMA_MSC, S553_79, S713, byline } from './sources.js';
import { PRICES_CHECKED, sunroomPrices } from '../marketPrices.js';

const sources = [
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: S713, label: 'Florida Statutes section 713.135, notice of commencement' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const sunroomCostPage = {
    path: '/guides/sunroom-lanai-addition-cost-florida/',
    kind: 'guide',
    date: PRICES_CHECKED,
    h1: 'Sunroom Addition Cost in Tampa Bay & Sarasota',
    metaTitle: 'Sunroom & Florida Room Cost in Tampa Bay | Brothers Remodelers',
    metaDescription: 'A three-season sunroom in Tampa runs $40,000 to $80,000 in published prices. Compare screened lanais, Florida rooms and four-season rooms.',
    serviceType: 'Sunroom addition',
    serviceName: 'Sunroom or lanai',
    defaultCity: 'Sarasota County',
    image: '/images/glass-house.webp',
    imageAlt: 'Modern house with large glass walls facing a lawn',
    photo: '/images/patio-sliders.webp',
    photoAlt: 'White stucco house with sliding glass doors opening onto a covered patio',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Sunroom addition cost' },
    ],
    hero: 'What a screened lanai, a Florida room and a year-round sunroom cost, and the choices that move the price from one to the next.',
    byline,
    bylineNote: 'The prices on this page are published market figures, with the source, area and date beside each one. They are not a Brothers Remodelers quote.',
    answerHeading: 'How much does a sunroom cost in Tampa Bay?',
    answer: 'A three-season sunroom in Tampa runs $40,000 to $80,000 in published prices, and a fully enclosed Florida room runs $100 to $200 per square foot. A screened lanai of about 200 square feet is $15,000 to $40,000. A room you cool all year costs more. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$40,000–$80,000', label: 'Published Tampa range for a three-season sunroom' },
        { num: '$100–$200 / sq ft', label: 'Published Tampa range for an enclosed Florida room' },
        { num: '$15,000–$40,000', label: 'Published Tampa range for a 200 square foot screened lanai' },
    ],
    sections: [
        sunroomPrices,
        {
            h2: 'Lanai, three-season room or four-season room',
            blocks: [
                { p: 'The biggest price difference is whether you plan to cool the room. A room that stays comfortable in August needs insulation, better glass and its own cooling. A screened lanai needs none of them.' },
                {
                    table: {
                        caption: 'Three kinds of room and what each one includes',
                        columns: ['Room', 'Air-conditioned', 'Walls', 'Good for'],
                        rows: [
                            ['Screened lanai', 'No', 'Insect screen on a frame', 'Evenings outside without the bugs'],
                            ['Three-season room', 'Usually not', 'Windows with little insulation', 'Fall, winter and spring'],
                            ['Four-season room', 'Yes', 'Insulated walls and energy-efficient glass', 'Everyday living space all year'],
                        ],
                    },
                },
                { p: ['The names are used loosely in listings and ads. Our guide to ', { t: 'Florida rooms, sunrooms and lanais', to: '/guides/florida-room-vs-sunroom-vs-lanai/' }, ' explains how the building code sorts them.'] },
            ],
        },
        {
            h2: 'What makes a sunroom cost more in Florida',
            blocks: [
                { p: 'Wind comes first. The frame, the glass and the way the room ties to the house are engineered for the address, and homes near the coast face higher design pressures. Impact glass adds to the price but may remove the need for shutters.' },
                { p: 'The floor comes next. An existing patio slab may not be thick enough, or high enough, to carry a room. A new slab and footings are a separate line, so check that every quote treats them the same way.' },
                { p: ['In a flood zone, the floor of an enclosed room may have to sit higher than the old patio. Look up the address on the ', { t: 'FEMA flood map', href: FEMA_MSC }, ' before you settle on a design. If the home is already in a flood zone, read about the ', { t: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' }, ' too.'] },
                { p: 'Cooling is last. A ductless mini-split often makes sense because the main system was sized for the house without the new room.' },
            ],
        },
        {
            h2: 'Converting a lanai you already have',
            blocks: [
                { p: 'Enclosing a covered lanai can cost less than building from the ground up, because the roof and slab are there. That only holds if both can carry the new walls and windows. An engineer checks them first.' },
                { p: 'Water is the other question. Many lanai slabs slope toward the yard so rain runs off. A finished room usually needs a level floor and a sealed joint where the new wall meets the slab.' },
            ],
        },
        {
            h2: 'Permits, HOA approval and the contract',
            blocks: [
                { p: ['An enclosed room needs a building permit, and so does a new screen enclosure. Many associations also review the design, and that approval is separate from the permit. When the contract is more than $5,000, a notice of commencement is generally recorded before work begins, under ', { t: 'section 713.135', href: S713 }, '.'] },
                { p: ['Brothers Remodelers manages the design, the permit and the trades under one contract, with a two-year workmanship warranty. See ', { t: 'sunrooms and lanais', to: '/services/sunrooms-lanais/' }, ' for how we build them.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a sunroom price for your house',
    quoteText: 'Tell us whether you want a screened lanai or a room you can cool. We look at the slab, the flood zone and the tie-in, then send a line-item proposal.',
    cta: 'Request a sunroom estimate',
    faqs: [
        { q: 'How much does a sunroom cost in Tampa?', a: 'Published prices for a three-season sunroom run $40,000 to $80,000. A room built for year-round cooling usually costs more per square foot.' },
        { q: 'How much does a Florida room cost per square foot?', a: 'A fully enclosed Florida room in Tampa runs $100 to $200 per square foot in published prices. HomeGuide lists $80 to $400 across all types.' },
        { q: 'How much does a screened lanai cost?', a: 'About $15,000 to $40,000 for 200 square feet in Tampa, in published prices. The frame, the roof and the slab explain most of the range.' },
        { q: 'Is it cheaper to enclose an existing lanai?', a: 'Often, if the roof and slab can carry the new walls. If either has to be rebuilt, the saving shrinks.' },
        { q: 'Can a sunroom be air-conditioned?', a: 'Yes, when it is designed for it. That means insulation, efficient glass and a cooling system sized for the room. A ductless mini-split is common.' },
        { q: 'Does a sunroom need a permit in Florida?', a: 'Yes. An enclosed room is an addition, and it is permitted by the city or county where the house sits.' },
        { q: 'Does a sunroom need impact glass?', a: 'It depends on the address and the design. Where the code requires protected openings, you need impact glass or approved shutters.' },
        { q: 'What is the difference between a sunroom and a home addition?', a: 'A sunroom is mostly glass. A standard addition has ordinary insulated walls and is priced separately in our home addition cost guide.' },
        { q: 'Are these Brothers Remodelers prices?', a: 'No. They are published market prices with the source beside each one. Your price is the written proposal after we see the house.' },
    ],
    related: [
        { label: 'Sunrooms in Tampa', to: '/services/sunrooms-lanais/tampa/' },
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
        { label: 'Florida room vs sunroom vs lanai', to: '/guides/florida-room-vs-sunroom-vs-lanai/' },
        { label: 'Pool enclosures', to: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
        { label: 'Impact sliding glass doors', to: '/services/doors/impact-sliding-glass-doors/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
    ],
};
