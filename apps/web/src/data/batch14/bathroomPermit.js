import { HILLS_ALTERATIONS, HILLS_EXEMPT, STPETE_EXEMPT } from '../batch10/sources.js';
import { DBPR, byline } from '../batch5/sources.js';
import { CHECKED, PINELLAS_PAN, PINELLAS_RESIDENTIAL, S553_79_2026, SARASOTA_CITY_LIST, TAMPA_ALTERATION, TAMPA_HOWDOI, TAMPA_TRADE } from './sources.js';

const sources = [
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: HILLS_ALTERATIONS, label: 'Hillsborough County, residential alterations checklist' },
    { href: TAMPA_HOWDOI, label: 'City of Tampa Construction Services, common questions' },
    { href: TAMPA_TRADE, label: 'City of Tampa, trade permit limits by discipline (November 14, 2025)' },
    { href: TAMPA_ALTERATION, label: 'City of Tampa, residential alteration application guide' },
    { href: STPETE_EXEMPT, label: 'City of St. Petersburg, list of exempted permits (revised January 1, 2014)' },
    { href: PINELLAS_RESIDENTIAL, label: 'Pinellas County, residential permits' },
    { href: PINELLAS_PAN, label: 'Pinellas County, shower pan replacement inspection sheet' },
    { href: SARASOTA_CITY_LIST, label: 'City of Sarasota, when a building permit is needed' },
    { href: S553_79_2026, label: 'Florida Statutes section 553.79 (2026)' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const bathroomPermitPage = {
    path: '/guides/bathroom-remodel-permit-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Do You Need a Permit to Remodel a Bathroom in Florida?',
    metaTitle: 'Do You Need a Permit to Remodel a Bathroom in Florida?',
    metaDescription: 'Paint, tile and a vanity cabinet usually need no permit. Moving pipes, wiring or walls does. See each bathroom job, and how Tampa and St. Petersburg differ.',
    serviceType: 'Bathroom remodeling',
    serviceName: 'Bathroom remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/drywall-bath.webp',
    imageAlt: 'A worker finishing new wallboard in a stripped bathroom',
    photo: '/images/bathroom.webp',
    photoAlt: 'Finished bathroom with a glass shower, a toilet and a dark vanity',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Bathroom remodel permits' },
    ],
    hero: 'A job-by-job answer, with the local lists that say so, and what to have ready when you apply.',
    byline,
    bylineNote: 'This is general information from the city, county and state pages linked below. The building department for your address has the final word.',
    answerHeading: 'Do you need a permit to remodel a bathroom?',
    answer: 'Usually yes, if the work changes pipes, wiring, an exhaust fan or a wall. You usually do not need one for paint, tile, flooring or a cabinet swap. Replacing a toilet, sink or faucet in the same spot is the grey area. Tampa handles it with a simple plumbing permit, and St. Petersburg’s list exempts it. Most full remodels include at least one permitted item.',
    stats: [
        { num: 'No permit', label: 'Paint, tile, floor coverings and cabinets, on the Tampa and Hillsborough lists' },
        { num: 'Permit', label: 'Moved drains, new circuits, new fans and wall changes' },
        { num: 'Ask first', label: 'New fixtures in the same spot, because cities differ' },
    ],
    sections: [
        {
            h2: 'Each bathroom job, yes or no',
            blocks: [
                {
                    table: {
                        caption: 'Common bathroom work and permits in the Tampa Bay and Sarasota area',
                        columns: ['Job', 'Permit?', 'Why'],
                        rows: [
                            ['Paint, wallpaper, mirrors and hardware', 'No', 'Finish work'],
                            ['New floor tile or wall tile outside the shower', 'Usually no', 'Floor coverings and tile are on the exempt lists'],
                            ['New vanity cabinet, same sink location', 'Usually no for the cabinet', 'The sink and faucet follow your city’s fixture rule'],
                            ['Toilet, sink or faucet in the same place', 'Depends on the city', 'See the next table'],
                            ['Fixing a leak or a clog', 'No', 'Exempt when no pipe, valve or fixture is replaced or moved'],
                            ['New shower pan or a tub-to-shower change', 'Yes', 'The drain, the valve and the waterproof liner are plumbing work'],
                            ['Moving a toilet, shower or sink', 'Yes', 'New drain and water lines'],
                            ['New lights, outlets or a circuit', 'Yes', 'Electrical work'],
                            ['New exhaust fan and duct', 'Yes', 'Electrical and mechanical work'],
                            ['Moving or opening a wall', 'Yes', 'It may carry load, and pipes and wires run inside it'],
                        ],
                    },
                },
                { p: 'One permitted item puts the job in the permit column. Replacing tile is exempt by itself. Replacing tile while you move the drain is not.' },
            ],
        },
        {
            h2: 'The same toilet swap in four places',
            blocks: [
                { p: 'The published lists do not agree on this one.' },
                {
                    table: {
                        caption: 'Replacing a bathroom fixture in the same location, from published local lists',
                        columns: ['Department', 'What its list says'],
                        rows: [
                            ['City of Tampa', 'Like-for-like fixture replacement is done under a plumbing trade permit, with no plan review'],
                            ['City of St. Petersburg', 'Replacing a fixture in its present location is exempt, if no pipes or valves are rearranged'],
                            ['Hillsborough County', 'Repairs are exempt only when they do not involve replacing a fixture, so ask before a swap'],
                            ['City of Sarasota', 'Clearing stoppages and repairing leaks are exempt, but not replacing pipes, valves or fixtures'],
                        ],
                    },
                },
                { p: ['The lists are here: ', { t: 'Tampa', href: TAMPA_TRADE }, ', ', { t: 'St. Petersburg', href: STPETE_EXEMPT }, ', ', { t: 'Hillsborough County', href: HILLS_EXEMPT }, ' and ', { t: 'Sarasota', href: SARASOTA_CITY_LIST }, '. St. Petersburg’s is dated 2014, so confirm it is still in use. A Tampa mailing address is often outside the city. Our ', { t: 'guide to city and county permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' }, ' shows how to check.'] },
            ],
        },
        {
            h2: 'The $7,500 exemption rarely helps in a bathroom',
            blocks: [
                { p: ['Since July 2026, Florida lets some work under $7,500 go ahead without a permit on a single-family house. It leaves out electrical, plumbing, structural, mechanical and gas work, and any house in a flood hazard area. That rules out most of what happens in a bathroom. The details are in our guide to the ', { t: '$7,500 permit exemption', to: '/guides/florida-7500-permit-exemption/' }, '.'] },
            ],
        },
        {
            h2: 'What to have ready when you apply',
            blocks: [
                { p: ['For an interior remodel, ', { t: 'Tampa', href: TAMPA_ALTERATION }, ' asks for the address, the scope of work, the code the plans follow and a scaled floor plan with room names and sizes. ', { t: 'Hillsborough County', href: HILLS_ALTERATIONS }, ' also wants fixture locations and ceiling heights, and a recorded Notice of Commencement before the first inspection when one applies.'] },
                { p: ['Pinellas County has a permit type for exactly this, called ', { t: 'Kitchen/Bathroom Remodel', href: PINELLAS_RESIDENTIAL }, '. If a wall carries load, expect to need an engineer’s drawing. Here is ', { t: 'how to tell if a wall is load-bearing', to: '/guides/load-bearing-wall/' }, '.'] },
                { p: 'In a condominium, get the association’s approval as well. Tampa handles condo units under a commercial permit, even for a home.' },
            ],
        },
        {
            h2: 'Inspections, and when the tile can go on',
            blocks: [
                { p: 'Most bathrooms are inspected twice. The first visit, called rough-in, is for the pipes and wires while the walls are open. The last is when everything is finished.' },
                { p: ['The shower pan is checked before tile covers it. Pinellas County inspects a ', { t: 'pan replacement', href: PINELLAS_PAN }, ' at a rough-in visit and again at the end, even when the drain stays put. Do not let anyone close a wall before the rough-in passes. Opening it again is the most expensive way to get an inspection.'] },
                { p: ['A single-family permit lasts one year from the day it is issued, or until the next edition of the building code takes effect if that is later, under ', { t: 'section 553.79', href: S553_79_2026 }, '. Ask for the final inspection before then, so the permit closes.'] },
            ],
        },
        {
            h2: 'If the work was already done without one',
            blocks: [
                { p: 'Call the building department before you sell or start more work. It will tell you how to apply after the fact. You may have to open part of a wall so the inspector can see the pipes.' },
                { p: 'If you bought the house with an old open permit, Florida law protects you to a point. The department may not refuse you a new permit or fine you only because an earlier owner never closed theirs.' },
                { p: 'When we do the remodel, we apply for the permit under CGC1542451. Licensed plumbing and electrical contractors do their own parts of the work, and we schedule the inspections.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get the permit sorted with the price',
    quoteText: 'Tell us what is staying and what is moving. The proposal says which permits the job needs and who applies for them.',
    cta: 'Request a bathroom estimate',
    faqs: [
        { q: 'Do I need a permit to replace a toilet in Florida?', a: 'It depends on the city. Tampa does it under a plumbing trade permit. St. Petersburg’s published list exempts a replacement in the same place. Call your building department if you are not sure.' },
        { q: 'Do I need a permit to replace a bathroom vanity?', a: 'The cabinet is usually exempt. The sink and faucet follow the fixture rule in your city. Moving the sink needs a permit.' },
        { q: 'Do I need a permit to replace kitchen cabinets?', a: 'Usually not. Cabinet work is on the exempt lists for Tampa, Hillsborough County and St. Petersburg. Moving the sink, adding outlets or taking out a wall does need one.' },
        { q: 'Do I need a permit to retile a shower?', a: 'New tile over a sound wall is usually finish work. Replacing the pan, the liner or the valve is plumbing, and that needs a permit.' },
        { q: 'Can I get the permit myself?', a: 'Often yes, for the house you live in. Florida has an owner-builder route, and you sign a disclosure statement. You then carry the contractor’s responsibility, so read it first. If a contractor is doing the work, the contractor should apply.' },
        { q: 'What does the permit cost?', a: 'Each department sets its own fee, usually from the value of the work or the number of trades. Ask for it as its own line in the proposal.' },
    ],
    related: [
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
        { label: 'Tub-to-shower conversion cost', to: '/guides/tub-to-shower-conversion-cost-florida/' },
        { label: 'Cost to add a bathroom', to: '/guides/cost-to-add-a-bathroom-florida/' },
        { label: '$7,500 permit exemption', to: '/guides/florida-7500-permit-exemption/' },
        { label: 'Permits by city and county', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
    ],
};
