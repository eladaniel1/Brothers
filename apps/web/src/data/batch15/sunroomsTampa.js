import { HILLS_SCREEN, TAMPA_NONCONVERSION, TAMPA_SCREEN } from '../batch10/sources.js';
import { DBPR, FEMA_MSC, byline } from '../batch5/sources.js';
import { sunroomTampaPrices } from '../marketPrices.js';
import { CHECKED, SUNROOM_CLASSES, TAMPA_ENCLOSURES, TAMPA_VRB } from './sources.js';

const sources = [
    { href: TAMPA_SCREEN, label: 'City of Tampa, residential screen enclosure application guide' },
    { href: TAMPA_ENCLOSURES, label: 'City of Tampa, screen enclosure permits' },
    { href: TAMPA_VRB, label: 'City of Tampa, Variance Review Board minutes, May 12, 2026' },
    { href: TAMPA_NONCONVERSION, label: 'City of Tampa, non-conversion agreement for flood areas' },
    { href: HILLS_SCREEN, label: 'Hillsborough County, screen enclosure and glass room checklist' },
    { href: SUNROOM_CLASSES, label: 'Sunroom categories in the Florida Building Code, Residential, as listed by Putnam County' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const sunroomsTampaPage = {
    path: '/services/sunrooms-lanais/tampa/',
    kind: 'city',
    date: CHECKED,
    h1: 'Sunrooms and Screen Rooms in Tampa, FL',
    metaTitle: 'Sunrooms & Screen Rooms in Tampa, FL | Brothers Remodelers',
    metaDescription: 'Sunrooms, screen rooms and lanai enclosures in Tampa. See the five sunroom categories, city and county permit papers, setbacks and published prices.',
    serviceType: 'Sunroom and lanai construction',
    serviceName: 'Sunroom or screen room',
    defaultCity: 'Hillsborough County',
    image: '/images/courtyard-doors.webp',
    imageAlt: 'Covered patio with glass doors opening into lit rooms',
    photo: '/images/plans-table.webp',
    photoAlt: 'Hands drawing house plans at a table',
    crumbs: [
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais' },
        { label: 'Tampa' },
    ],
    hero: 'A screened porch, a glass room, or a room you can cool in August. The category you choose sets the plans, the permit and the price.',
    byline,
    bylineNote: '',
    answerHeading: 'Who builds sunrooms in Tampa?',
    answer: 'Brothers Remodelers builds sunrooms, screen rooms and lanai enclosures in Tampa and the rest of Hillsborough County, under license CGC1542451. We check the slab, the setbacks and the flood zone, have the plans engineered, and apply for the permit with the City of Tampa or the county, whichever covers your lot.',
    stats: [
        { num: '5 categories', label: 'How Florida’s residential code sorts sunrooms' },
        { num: 'Sealed plans', label: 'Required by both the city and the county' },
        { num: '$40,000–$80,000', label: 'Published Tampa range for a three-season sunroom' },
    ],
    sections: [
        {
            h2: 'Pick the category first',
            blocks: [
                { p: 'Florida’s residential code sorts sunrooms into five types. Hillsborough County wants the category written on the plans, so it is the first thing to settle.' },
                {
                    table: {
                        caption: 'Florida sunroom categories in plain words',
                        columns: ['Category', 'What it is', 'Heated or cooled?', 'Counts as living space?'],
                        rows: [
                            ['I', 'Open sides or insect screen', 'No', 'No'],
                            ['II', 'Walls with plastic or glass in the openings', 'No', 'No'],
                            ['III', 'Like II, with windows tested against air and water leaks', 'No', 'No'],
                            ['IV', 'Closed off from the house, with its own heating or cooling', 'Yes, separate from the house', 'No'],
                            ['V', 'Open to the house and part of it', 'Yes', 'Yes'],
                        ],
                    },
                },
                { p: ['The step that changes the job is from III to V. Once the room opens to the house and is cooled, it is an addition, with insulation, energy forms and rated glass. If you mainly want to sit outside without mosquitoes, category I does that for the least money. Our ', { t: 'guide to Florida rooms, sunrooms and lanais', to: '/guides/florida-room-vs-sunroom-vs-lanai/' }, ' compares how they feel to use.'] },
            ],
        },
        {
            h2: 'City of Tampa or Hillsborough County?',
            blocks: [
                { p: 'A Tampa mailing address does not settle it. Carrollwood, Westchase, Town ’n’ Country and much of the north side are in the unincorporated county.' },
                {
                    table: {
                        caption: 'What each office asks for, checked January 2, 2027',
                        columns: ['', 'City of Tampa', 'Hillsborough County'],
                        rows: [
                            ['Where to apply', 'Accela, as Residential Miscellaneous', 'HillsGovHub, as Residential Miscellaneous'],
                            ['What the checklist covers', 'Screen rooms, pool cages and porches', 'Screen enclosures, glass rooms, sunrooms and lanais'],
                            ['Plans', 'Signed and sealed by a Florida architect or engineer', 'The same, with the sunroom category shown'],
                            ['Site plan', 'Property lines, easements, power lines, and trees within 20 feet', 'Setbacks to each line, easements, wetlands, and trees being removed'],
                            ['If you add cooling', 'Ask, because this guide is for screen enclosures', 'Energy forms and a load calculation'],
                        ],
                    },
                },
                { p: ['The lists are on the ', { t: 'city', href: TAMPA_SCREEN }, ' and ', { t: 'county', href: HILLS_SCREEN }, ' sites. Large oaks are worth a look early. Tampa wants every tree within 20 feet of the work on the site plan, with its species, size and protection.'] },
            ],
        },
        {
            h2: 'Setbacks on a Tampa lot',
            blocks: [
                { p: ['A setback is how far a structure must stay from the property line. In two cases heard in May 2026, the city’s ', { t: 'Variance Review Board', href: TAMPA_VRB }, ' listed a 5-foot setback for a screen enclosure. The owners asked for 2.5 and 3 feet, and both were approved. Each case stands on its own, so do not count on the same result.'] },
                { p: 'A room with a solid roof and walls may not get the same distance as a screen cage. We ask zoning about your lot before paying for engineering. On a narrow bungalow lot in Seminole Heights or a small lot in South Tampa, this can decide the size of the room.' },
            ],
        },
        {
            h2: 'Flood zones in South Tampa and along the water',
            blocks: [
                { p: ['Much of South Tampa, Davis Islands and the land near the bay is in a flood zone. Look up the address on the ', { t: 'FEMA map', href: FEMA_MSC }, ' first. A living space there has to sit at or above the required flood height, and many patio slabs are well below it.'] },
                { p: ['For an enclosed area below that height, Tampa has a ', { t: 'non-conversion agreement', href: TAMPA_NONCONVERSION }, '. The owner agrees not to live in it, to leave the flood openings clear and to allow inspections, and it is recorded with the county clerk. The cost of the project may also count toward the ', { t: 'FEMA 50% rule', to: '/guides/fema-50-percent-rule/' }, '.'] },
            ],
        },
        {
            h2: 'Can you enclose the lanai you have?',
            blocks: [
                { p: 'Often, and it can save money, because the roof and slab are there. Three checks come first.' },
                { p: 'The roof has to be tied down well enough for walls that catch wind. An open porch roof may have been built for less. The slab needs a footing under the new walls, and many patios are only a few inches thick at the edge. The floor usually slopes toward the yard, so it has to be leveled for a finished room, with the door threshold kept dry.' },
                { p: 'If one of these fails, we say so in the proposal, along with what it costs to fix. Sometimes new screen and a ceiling fan are the better buy.' },
            ],
        },
        sunroomTampaPrices,
        {
            h2: 'How the job runs',
            blocks: [
                { p: 'We measure the patio, look at the roof connection and ask how you want to use the room. You get a written proposal with a line for the slab, the frame, the glass or screen, and the electrical work. Engineering and the permit come next. If you have an association, its approval has to be in hand before materials are ordered.' },
                { p: 'Licensed electrical and air-conditioning contractors do their parts. We run the schedule and the inspections, and cover our workmanship for two years.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a price for your Tampa sunroom',
    quoteText: 'Send the address, a photo of the patio and the category you have in mind. We check the lot first, then send a line-item proposal.',
    cta: 'Request a sunroom estimate',
    faqs: [
        { q: 'Do I need a permit for a screen room in Tampa?', a: 'Yes, for a new one. The city and the county both publish a permit checklist for screen enclosures, and both ask for plans sealed by a Florida architect or engineer.' },
        { q: 'How much does a sunroom cost in Tampa?', a: 'Published prices run $40,000 to $80,000 for a three-season room, and $15,000 to $40,000 for a screened lanai of about 200 square feet. They are market prices, not a quote from us.' },
        { q: 'Can I air-condition my screen room?', a: 'Not as it is. It has to become a category IV or V room, with real walls, rated windows and insulation, and that is a new permit.' },
        { q: 'How close to the property line can it go?', a: 'It depends on your zoning. Recent city variance cases list 5 feet for a screen enclosure. Ask about a solid-roofed room separately.' },
        { q: 'Will it need impact glass?', a: 'That depends on the address and on whether the room is open to the house. The engineer sets the wind pressures, and the plans show what the glass has to meet.' },
        { q: 'Do you repair or rescreen existing enclosures?', a: 'Tell us what is damaged when you ask for the estimate. New screen on a sound frame is a small job. A bent frame needs an engineer to look at it.' },
    ],
    related: [
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
        { label: 'Sunroom addition cost', to: '/guides/sunroom-lanai-addition-cost-florida/' },
        { label: 'Florida room vs sunroom vs lanai', to: '/guides/florida-room-vs-sunroom-vs-lanai/' },
        { label: 'Pool enclosures', to: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/' },
        { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
        { label: 'Pergola cost', to: '/guides/pergola-cost-florida/' },
    ],
};
