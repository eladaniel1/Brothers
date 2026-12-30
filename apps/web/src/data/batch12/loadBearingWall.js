import { HILLS_ALTERATIONS, HILLS_EXEMPT, bylineNote, notOurPrice } from '../batch10/sources.js';
import { DBPR, S553_79, byline } from '../batch5/sources.js';
import { wallRemovalPrices } from '../marketPrices.js';
import { CHECKED, OLD_HOUSE_WALL, TAMPA_ALTERATION } from './sources.js';

const sources = [
    { href: OLD_HOUSE_WALL, label: 'This Old House, how to know if a wall is load-bearing' },
    { href: HILLS_ALTERATIONS, label: 'Hillsborough County, residential alterations and renovations' },
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: TAMPA_ALTERATION, label: 'City of Tampa, permit application guide for residential alterations (2026)' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const loadBearingWallPage = {
    path: '/guides/load-bearing-wall/',
    kind: 'guide',
    date: CHECKED,
    h1: 'How to Tell If a Wall Is Load-Bearing',
    metaTitle: 'How to Tell If a Wall Is Load-Bearing, and Removal Cost',
    metaDescription: 'Check joist direction, what sits above and below, and the roof type. Then see what removing a load-bearing wall costs and which Florida permits apply.',
    serviceType: 'Load-bearing wall removal',
    serviceName: 'Wall removal and open-plan remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/hero-great-room.webp',
    imageAlt: 'Open living and dining room with no wall between them',
    photo: '/images/hero-carpenter.webp',
    photoAlt: 'Carpenter in a helmet and face shield working on lumber',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Load-bearing walls' },
    ],
    hero: 'The signs you can check yourself, the ones that mislead people in Florida houses, and what it costs to take the wall out.',
    byline,
    bylineNote,
    answerHeading: 'How can you tell if a wall is load-bearing?',
    answer: 'A wall is probably load-bearing if it is an outside wall, if the ceiling or floor joists cross it at a right angle, or if another wall or beam lines up with it above or below. A wall that runs parallel to the joists is usually a partition. These are clues, not proof. Have a structural engineer confirm it before anyone cuts a stud.',
    stats: [
        { num: '$1,200–$15,000', label: 'Published national range to remove a load-bearing wall, across two guides' },
        { num: '$300–$1,000', label: 'Published price for an engineer to look at the wall' },
        { num: 'Permit', label: 'Hillsborough County requires one to cut or remove a load-bearing support' },
    ],
    sections: [
        {
            h2: 'Signs to check, and how much each one tells you',
            blocks: [
                { p: 'Start with the original plans if you have them. If not, look in the attic with a flashlight and work through this list. Stay on the framing, not on the drywall between it.' },
                {
                    table: {
                        caption: 'Signs that a wall is or is not load-bearing',
                        columns: ['What you see', 'What it suggests', 'How sure'],
                        rows: [
                            ['It is an outside wall', 'Load-bearing', 'Treat it as certain'],
                            ['Joists cross it at a right angle', 'Load-bearing', 'Likely'],
                            ['Two sets of joists overlap on top of it', 'Load-bearing', 'Very likely'],
                            ['A wall, post or beam lines up above or below it', 'Load-bearing', 'Very likely'],
                            ['Roof braces come down and rest on it', 'Load-bearing', 'Very likely'],
                            ['It is made of concrete block', 'Load-bearing', 'Assume so until an engineer says otherwise'],
                            ['It runs parallel to the joists', 'Partition', 'Likely, but check for a beam or brace above'],
                            ['It stops short of the ceiling', 'Partition', 'Very likely'],
                        ],
                    },
                },
                { p: ['Joist direction is the most useful single check. ', { t: 'This Old House', href: OLD_HOUSE_WALL }, ' notes that joists usually run at a right angle to the roof ridge, so you can often guess the direction from the street before you go up.'] },
                { p: 'Knocking on the wall tells you where the studs are. It does not tell you whether they carry anything. Neither does the thickness of the wall, because plumbing walls are often built thicker.' },
            ],
        },
        {
            h2: 'What is different about Florida houses',
            blocks: [
                { p: 'Most advice online tells you to look in the basement. Most houses here sit on a concrete slab, so the evidence is overhead instead.' },
                { p: 'Look at the roof framing first. A house with roof trusses, which are the triangles held together by metal plates, is often designed so the trusses span from one outside wall to the other. In that case many inside walls carry nothing. But some trusses are designed to rest on an inside wall, and the only way to know is the truss drawing or an engineer. Never cut a truss to find out.' },
                { p: 'Older houses may have rafters and ceiling joists that were cut and nailed on site. In those, the wall down the middle of the house very often holds up the ceiling and part of the roof.' },
                { p: 'Two more local points matter. A wall can help the house resist sideways wind even if it holds no weight from above, so an engineer checks both. And a new post in the middle of a room needs something solid under it. A plain slab may not be thick enough, which can mean cutting it and pouring a footing.' },
                { p: 'Additions hide surprises. If a room was added on, the wall between it and the original house used to be an outside wall. It is usually still holding up the old roof.' },
            ],
        },
        wallRemovalPrices,
        {
            h2: 'Why one wall costs far more than another',
            blocks: [
                { p: 'The beam itself is rarely the biggest part of the bill. What surrounds the wall decides the price.' },
                {
                    table: {
                        caption: 'What changes the price of removing a wall',
                        columns: ['What is found', 'What it adds'],
                        rows: [
                            ['Switches, outlets or a thermostat in the wall', 'An electrician to move the wiring'],
                            ['A drain, vent or water line in the wall', 'A plumber, and sometimes a boxed-in chase that stays'],
                            ['An air duct or return', 'A new route through the attic'],
                            ['A long opening', 'A deeper beam, larger posts and more temporary support'],
                            ['A beam that must be hidden in the ceiling', 'More framing than a beam that shows below it'],
                            ['Different floors on each side', 'Patching, or new flooring across both rooms'],
                        ],
                    },
                },
                { p: ['Flooring surprises people most. Taking out a wall leaves a bare strip where it stood, and old tile is hard to match. If the kitchen is changing anyway, price it as one job with the ', { t: 'kitchen remodel cost guide', to: '/guides/kitchen-remodel-cost/' }, '.'] },
            ],
        },
        {
            h2: 'Permits for removing a wall in Tampa Bay',
            blocks: [
                { p: ['Hillsborough County lists removing or cutting “any structural beam or load-bearing support” as work that needs a permit. It also says that cutting away any wall or partition is not a minor repair, so ask before removing a partition too. The list is on the ', { t: 'county’s permit exemption page', href: HILLS_EXEMPT }, '.'] },
                { p: ['For the application, the ', { t: 'county’s alteration checklist', href: HILLS_ALTERATIONS }, ' asks for structural details of any change to inside bearing walls, beams and columns. Plans have to be signed and sealed by a Florida architect or engineer. The ', { t: 'City of Tampa’s 2026 guide', href: TAMPA_ALTERATION }, ' asks for a scaled floor plan and, where the structure changes, framing plans and wall sections.'] },
                { p: ['Other cities and counties have their own forms. Our ', { t: 'permit guide', to: '/guides/remodeling-permits-tampa-bay-sarasota/' }, ' shows which office covers your address. If you live in a condominium, ask the association first, because the structure usually belongs to all of the owners.'] },
            ],
        },
        {
            h2: 'How the work is done',
            blocks: [
                { p: 'The engineer sizes the beam and the posts, and the permit is issued. The crew then builds temporary walls on both sides to hold the ceiling. Only after that do the old studs come out.' },
                { p: 'The new beam goes in on its posts, and the inspector sees the framing before it is covered. Then the temporary walls come down, and the drywall, paint and floor are finished.' },
                { p: ['You may not need to remove the whole wall. A wide opening with a short piece of wall left at each end can hide the posts and give you somewhere to keep the switches. Brothers Remodelers brings in the engineer, files the permit and manages the licensed trades under one contract, with a two-year workmanship warranty. See ', { t: 'whole-home remodeling', to: '/services/whole-home-remodeling/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Find out what your wall is holding up',
    quoteText: 'Send us the city, the age of the house and a photo of the wall. We look at the framing, bring in an engineer where it is needed, and send a line-item proposal.',
    cta: 'Request a wall removal estimate',
    faqs: [
        { q: 'How much does it cost to remove a load-bearing wall?', a: 'Angi lists $1,200 to $5,000 in a single-story house and $3,000 to $10,000 in a house with more than one floor. HomeGuide is higher, at $4,000 to $10,000 and $9,000 to $15,000. All of these are national figures.' },
        { q: 'Can I remove a load-bearing wall myself?', a: 'It is a poor choice for a do-it-yourself job. The ceiling has to be held up during the work, the beam has to be sized by an engineer, and in Hillsborough County the work needs a permit with sealed plans.' },
        { q: 'Do I need a permit to remove a non-load-bearing wall?', a: 'Ask your building department first. Hillsborough County says cutting away any wall or partition is not a minor repair, and moving the wiring in it is permit work too.' },
        { q: 'Are interior walls load-bearing in a house with trusses?', a: 'Often not, because many trusses span between the outside walls. Some are designed to rest on an inside wall, so check the truss drawings or ask an engineer.' },
        { q: 'Who can tell me if a wall is load-bearing?', a: 'A structural engineer can give you a written answer. Angi lists $200 to $1,400 for that work, and HomeGuide lists $300 to $1,000.' },
        { q: 'What happens if you remove a load-bearing wall without support?', a: 'The ceiling can sag, doors can stick, drywall can crack, and in the worst case part of the roof or floor can come down. The damage can take weeks to show.' },
        { q: 'Can you put in a beam that does not show?', a: 'Often, yes. The beam is set up inside the ceiling and the joists hang from its sides. It takes more labor than a beam that sits below the ceiling.' },
        notOurPrice,
    ],
    related: [
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
        { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
        { label: 'Second-story addition cost', to: '/guides/second-story-addition-cost-florida/' },
        { label: 'Remodeling permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
        { label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/' },
    ],
};
