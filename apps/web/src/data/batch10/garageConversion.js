import { DBPR, FEMA_MSC, S553_79, byline } from '../batch5/sources.js';
import { garageConversionPrices } from '../marketPrices.js';
import { CHECKED, HILLS_ALTERATIONS, TAMPA_NONCONVERSION, bylineNote, notOurPrice } from './sources.js';

const sources = [
    { href: TAMPA_NONCONVERSION, label: 'City of Tampa, non-conversion agreement for areas below flood elevation (2026)' },
    { href: HILLS_ALTERATIONS, label: 'Hillsborough County, residential alterations checklist' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const garageConversionCostPage = {
    path: '/guides/garage-conversion-cost-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Garage Conversion Cost in Tampa Bay & Sarasota',
    metaTitle: 'Garage Conversion Cost in Florida (2026 Market Prices)',
    metaDescription: 'Garage conversions average $30,659 nationally in published prices. See costs by room type, and the Florida flood and parking rules to check first.',
    serviceType: 'Garage conversion',
    serviceName: 'Garage conversion',
    defaultCity: 'Hillsborough County',
    image: '/images/driveway-garage.webp',
    imageAlt: 'White house with an attached two-car garage and a concrete driveway',
    photo: '/images/garage-section.webp',
    photoAlt: 'Two-car garage door and driveway on a white house',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Garage conversion cost' },
    ],
    hero: 'What it costs to turn a garage into a bedroom, an office or an apartment, and what to check before you pay for drawings.',
    byline,
    bylineNote,
    answerHeading: 'How much does a garage conversion cost?',
    answer: 'A garage conversion averages $30,659 nationally in published prices, and most fall between $9,659 and $51,659. A plain bedroom runs $10,400 to $17,800. An apartment with its own kitchen and bathroom runs $31,500 to $73,200. We found no dependable Tampa Bay average. These are published market prices, not a Brothers Remodelers quote.',
    stats: [
        { num: '$30,659', label: 'Published national average, June 2026' },
        { num: '$10,400–$17,800', label: 'Published national range for a bedroom' },
        { num: '$31,500–$73,200', label: 'Published national range for a studio or ADU' },
    ],
    sections: [
        garageConversionPrices,
        {
            h2: 'Check these before you spend money on drawings',
            blocks: [
                { p: 'A garage can be ruled out in an afternoon. These four checks come before the design.' },
                {
                    table: {
                        caption: 'What can stop a garage conversion in Florida',
                        columns: ['Check', 'Why it matters', 'Where to look'],
                        rows: [
                            ['Flood elevation', 'A garage floor below the required flood level may only be used for parking, storage or access', 'FEMA flood map and the elevation certificate'],
                            ['Parking', 'Some zoning districts and communities require off-street or covered parking', 'City or county zoning office'],
                            ['Association rules', 'Many communities do not allow the garage door to be removed', 'HOA documents'],
                            ['Recorded restrictions', 'An earlier permit may have come with a promise not to convert the garage', 'County official records'],
                        ],
                    },
                },
                { p: ['The last two are easy to miss. In flood areas, Tampa uses a ', { t: 'recorded non-conversion agreement', href: TAMPA_NONCONVERSION }, '. It limits the space below flood level to parking, limited storage or access, and it says the space may not be lived in until it fully meets the flood rules. It is recorded with the county so later owners know about it. Look up the address on the ', { t: 'FEMA flood map', href: FEMA_MSC }, ' first, and read about the ', { t: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' }, ' if the house is in a flood zone.'] },
            ],
        },
        {
            h2: 'Where the money goes',
            blocks: [
                { p: 'A garage already has a roof, walls and a slab, so you are paying to make it dry, cool and comfortable. These are the published national figures for the main parts.' },
                {
                    table: {
                        caption: 'Published national prices for parts of a garage conversion',
                        columns: ['Part', 'Published price', 'What to know in Florida'],
                        rows: [
                            ['Electrical', '$1,112 to $7,228', 'Outlets, lights and sometimes a larger panel'],
                            ['Insulation and moisture barrier', 'About $3,570', 'Block walls and the ceiling are often bare'],
                            ['Heating and cooling', '$300 to $5,000', 'The higher end is a separate mini-split, which many garages need'],
                            ['Floor leveling', '$600 to $2,000', 'Garage slabs slope toward the door'],
                            ['Plumbing', '$1,500 to $4,000', 'Only when you add a bathroom or a kitchen'],
                            ['New windows', 'About $550 each', 'An impact-rated window costs more'],
                        ],
                    },
                },
                { p: 'Closing the garage door opening is its own piece of work. The new wall has to resist wind, keep out rain at the slab and match the front of the house. Ask to see it as a separate line.' },
            ],
        },
        {
            h2: 'A room for the family or a separate apartment',
            blocks: [
                { p: 'A bedroom or office that opens into the house is part of the same home. Once the space has its own kitchen, bathroom and entrance, the city or county may treat it as a second dwelling. That brings zoning, parking and utility questions, and it is why the apartment price is several times the bedroom price.' },
                { p: ['If you want a rental or a home for a parent, start with ', { t: 'accessory dwelling units', to: '/services/accessory-dwelling-units/' }, ' or ', { t: 'in-law suites', to: '/services/accessory-dwelling-units/in-law-suites/' }, '. If you only need one more room, a conversion is usually the smaller project.'] },
                { p: 'Think about what you give up as well. The water heater, the laundry, storage and hurricane supplies often live in the garage. Moving a water heater or a laundry adds plumbing work that a national average does not show.' },
            ],
        },
        {
            h2: 'Permits and quotes',
            blocks: [
                { p: ['Turning a garage into living space needs a building permit, and electrical, plumbing and cooling work are part of it. For home alterations, ', { t: 'Hillsborough County', href: HILLS_ALTERATIONS }, ' asks for a scaled floor plan that shows the existing and proposed layout, the size and use of each room and the ceiling heights. Structural changes need sealed plans.'] },
                { p: 'Selling a house with an unpermitted conversion is harder. Buyers, lenders and insurers can ask for the permit, and opening finished walls for an inspection costs more than doing it in order.' },
                { p: ['Brothers Remodelers checks the zoning, the flood map and the slab before any design, then manages the permit and the trades under one contract with a two-year workmanship warranty. See ', { t: 'garage conversions', to: '/services/garage-conversions/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a price for your garage',
    quoteText: 'Tell us the city, whether the garage is attached, and whether you want a bathroom. We check flood and zoning rules, then send a line-item proposal.',
    cta: 'Request a garage conversion estimate',
    faqs: [
        { q: 'How much does it cost to convert a garage into a bedroom?', a: 'Published national prices run $10,400 to $17,800 for a bedroom. A bathroom, a mini-split or impact windows add to that.' },
        { q: 'How much does it cost to turn a garage into an apartment?', a: 'Published national prices run $31,500 to $73,200 for a studio or accessory dwelling. Zoning has to allow a second dwelling on the lot.' },
        { q: 'Is a garage conversion cheaper than an addition?', a: 'Usually, because the slab, walls and roof are already there. The saving shrinks if the floor has to be raised or a bathroom is added far from the drains.' },
        { q: 'Can I convert a garage in a flood zone?', a: 'Often not, if its floor is below the required flood level. That space is generally limited to parking, storage and access. Check the elevation certificate first.' },
        { q: 'Do I need a permit to convert a garage in Florida?', a: 'Yes. It changes how the space is used and involves electrical and cooling work. The city or county where the house sits issues the permit.' },
        { q: 'Does a garage conversion add value?', a: 'It depends on the street. Extra living space helps, but some buyers want covered parking. Ask a local agent before you give up the only garage.' },
        { q: 'Can the main air conditioner cool the new room?', a: 'Sometimes. The system was sized without the garage, so a load calculation comes first. A separate mini-split is common.' },
        { q: 'Can I finance a garage conversion?', a: 'Yes. We work with Service Finance, Ygrene, Renew Financial and GreenSky, all subject to credit approval.' },
        notOurPrice,
    ],
    related: [
        { label: 'Garage conversions', to: '/services/garage-conversions/' },
        { label: 'Accessory dwelling units', to: '/services/accessory-dwelling-units/' },
        { label: 'Home addition cost', to: '/guides/home-addition-cost-florida/' },
        { label: 'Cost to add a bathroom', to: '/guides/cost-to-add-a-bathroom-florida/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Remodeling costs in Tampa Bay', to: '/guides/remodeling-cost-tampa-bay/' },
    ],
};
