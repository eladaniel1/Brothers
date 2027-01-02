const DATE = '2026-12-24';

const FBC_CATEGORIES = 'https://www.floridabuilding.org/fbc/commission/FBC_1218/DEC_Statements/DS-2018-070_STAFF_ANALYSIS.htm';
const PUTNAM = 'https://www.putnam-fl.gov/wp-content/uploads/2026/03/Sunroom-Classification.pdf';
const BOAF = 'https://interpretations.boaf.net/view/7803/pdf';
const HILLSBOROUGH = 'https://hcfl.gov/businesses/hillsgovhub/residential-and-mobile-home-checklists/residential-screen-enclosure-and-glass-room-additions';
const TAMPA_SCREEN = 'https://www.tampa.gov/sites/default/files/document/2026/permit-application-guide-residential-screen-enclosure_ada.pdf';
const PINELLAS_PERMITS = 'https://pinellas.gov/residential-permits/';
const WEBSTER = 'https://www.merriam-webster.com/dictionary/lanai';

const sources = [
    { href: FBC_CATEGORIES, label: 'Florida Building Commission staff analysis DS 2018-070, quoting the sunroom definition and Categories I to V' },
    { href: PUTNAM, label: 'Putnam County, Florida, sunroom classification sheet' },
    { href: BOAF, label: 'Building Officials Association of Florida, informal interpretation 7803, on Florida rooms and habitable space' },
    { href: HILLSBOROUGH, label: 'Hillsborough County checklist for screen enclosures and glass room additions' },
    { href: TAMPA_SCREEN, label: 'City of Tampa permit guide for residential screen enclosures' },
    { href: PINELLAS_PERMITS, label: 'Pinellas County residential permit types' },
    { href: WEBSTER, label: 'Merriam-Webster, lanai' },
];

export const floridaRoomPage = {
    path: '/guides/florida-room-vs-sunroom-vs-lanai/',
    kind: 'guide',
    date: DATE,
    h1: 'Florida Room vs Sunroom vs Lanai: What Is the Difference?',
    metaTitle: 'Florida Room vs Sunroom vs Lanai | Brothers Remodelers',
    metaDescription: 'What a Florida room, a sunroom, and a lanai each are, how the Florida Building Code sorts them into five categories, and what changes when you enclose one.',
    serviceName: 'Sunroom or lanai',
    defaultCity: 'Hillsborough County',
    image: '/images/patio-sliders.webp',
    imageAlt: 'White stucco house with sliding glass doors opening onto a covered patio',
    crumbs: [
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais' },
        { label: 'Florida room vs sunroom vs lanai' },
    ],
    answer: 'A lanai is a roofed porch, usually screened in Florida. A sunroom is an enclosed room with a lot of glass. A Florida room is a local name for either one, most often a bright, enclosed room at the back of the house. The building code does not use the name. It looks at the walls, the glass, and the air conditioning.',
    stats: [
        { num: 'Lanai', label: 'A roofed porch. Screened or open, not air-conditioned' },
        { num: 'Sunroom', label: 'Enclosed, mostly glass. With or without its own cooling' },
        { num: 'Florida room', label: 'An everyday name, not a code term' },
        { num: '5 categories', label: 'How the Florida Building Code sorts sunrooms' },
    ],
    sections: [
        {
            h2: 'The three rooms side by side',
            blocks: [
                {
                    table: {
                        caption: 'Lanai, sunroom, and Florida room compared',
                        columns: ['Question', 'Lanai', 'Sunroom', 'Florida room'],
                        rows: [
                            ['What is it?', 'A porch with a roof', 'A room with walls and large areas of glass', 'Whatever the owner or the listing means by it'],
                            ['What closes the openings?', 'Nothing, or insect screen', 'Glass, or clear plastic panels in simpler versions', 'Usually windows, sometimes jalousies in older houses'],
                            ['Is it air-conditioned?', 'No', 'Some are, some are not', 'Some are, some are not'],
                            ['Does rain get in?', 'Yes, when it blows sideways', 'It should not, if the windows are rated for water', 'Depends on the windows'],
                            ['Best for', 'Evenings, grilling, a place beside the pool', 'Year-round sitting, dining, or an office', 'Ask which of the two it really is'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'What is a lanai?',
            blocks: [
                { p: ['Lanai is a Hawaiian word. ', { t: 'Merriam-Webster', href: WEBSTER }, ' defines it as a roofed porch or veranda. On the Gulf Coast it usually means the covered area behind the house, under the main roof or under its own, with a concrete or paver floor and screen between the posts.'] },
                { p: 'A patio is different because it has no roof. A pool cage is different again: it is a screened aluminum frame over the pool and deck, with screen overhead instead of a solid roof. Many houses here have all three joined together, which is why the names blur.' },
                { p: ['If your project is the screened frame around a pool, start with ', { t: 'pool enclosures and screen rooms', to: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/' }, '.'] },
            ],
        },
        {
            h2: 'What is a sunroom?',
            blocks: [
                { p: ['The Florida Building Code has its own definition. ', { t: 'As quoted by the Florida Building Commission', href: FBC_CATEGORIES }, ', a sunroom is a one-story structure attached to a house, either with glass making up more than 40 percent of its walls and roof, or with a solid panel roof and no sloped glass. The definition also takes in solariums, conservatories, and porch or patio covers and enclosures.'] },
                { p: 'So a lanai you close in can become a sunroom in the eyes of the building department, even if nobody in the family ever calls it one.' },
            ],
        },
        {
            h2: 'What is a Florida room?',
            blocks: [
                { p: 'It is what people here call the sunny room at the back of the house. In an older Tampa or St. Petersburg house it is often a porch that somebody closed in decades ago. In a newer listing it can mean a glassed-in lanai or a proper addition.' },
                { p: ['Building officials run into the same confusion. An ', { t: 'informal opinion from the Building Officials Association of Florida', href: BOAF }, ' notes that “Florida room” is not defined, and turns to the sunroom categories to answer the question.'] },
                { p: 'If you are buying a house, ask three things about the Florida room: was there a permit, is it on the same air conditioning as the house, and is it counted in the living area? The name does not answer any of them.' },
            ],
        },
        {
            h2: 'The five sunroom categories in the Florida code',
            blocks: [
                { p: 'This is the part that decides what you can do with the room. The code sorts sunrooms by whether they are closed in, whether they are heated or cooled, and whether they are open to the house.' },
                {
                    table: {
                        caption: 'Florida Building Code sunroom categories in plain words',
                        columns: ['Category', 'Walls and openings', 'Heated or cooled', 'Counts as habitable space'],
                        rows: [
                            ['Category I', 'Open, or closed with insect screen or thin plastic film', 'No', 'No'],
                            ['Category II', 'Enclosed, with plastic or glass in the openings', 'No', 'No'],
                            ['Category III', 'Like II, but the windows must also resist air and water leaks', 'No', 'No'],
                            ['Category IV', 'Enclosed and separated from the house, with its own temperature control', 'Yes', 'No'],
                            ['Category V', 'Enclosed and open to the house', 'Yes', 'Yes'],
                        ],
                    },
                },
                { p: ['The wording comes from the residential code section on sunrooms, and ', { t: 'Putnam County', href: PUTNAM }, ' publishes a one-page version. A screened lanai sits in Category I. A family room addition with a wall of glass sits in Category V. Be careful in between: a Category II room is not built to be used like a Category V room.'] },
                { p: 'The 9th Edition of the Florida Building Code applies from December 31, 2026. Ask your building department which edition will cover your application.' },
            ],
        },
        {
            h2: 'Can you turn a lanai into a sunroom?',
            blocks: [
                { p: 'Often, yes. The work depends on what is already there. These are the things we look at first:' },
                {
                    ul: [
                        'The slab. A porch slab may be thinner than a house slab, slope toward the yard, or sit a step lower than the floor inside.',
                        'The roof. A porch under the main house roof is a different job from one under a light aluminum cover.',
                        'The wind load. Screen lets wind through. Walls and glass do not, so the posts, beams, and connections have to be checked by an engineer.',
                        'The bedroom windows. If a bedroom window opens onto the lanai, closing in the lanai can affect the emergency way out.',
                        'The air conditioning. Cooling the new room brings in the energy code and a fresh look at the size of the system.',
                        'The flood zone. In a flood hazard area, extra rules apply to what you can enclose at that level.',
                    ],
                },
                { p: ['Flood rules can also turn on the total cost of the work compared with the value of the house. Our ', { t: 'guide to the FEMA 50% rule', to: '/guides/fema-50-percent-rule/' }, ' explains that part.'] },
            ],
        },
        {
            h2: 'Permits in Hillsborough, Tampa, and Pinellas',
            blocks: [
                { p: [{ t: 'Hillsborough County', href: HILLSBOROUGH }, ' uses one checklist for screen enclosures, glass rooms, sunrooms, lanais, and vinyl windbreaks. It asks for a site plan with setbacks and easements, and plans signed and sealed by a Florida architect or engineer. Adding heating or cooling means energy forms and a load calculation too.'] },
                { p: ['Inside the city, the ', { t: 'City of Tampa', href: TAMPA_SCREEN }, ' has a separate guide for residential screen enclosures. It also calls for a site plan and sealed plans. ', { t: 'Pinellas County', href: PINELLAS_PERMITS }, ' lists screen rooms and pool enclosures under aluminum structures, and lists a sun room as its own permit type.'] },
                { p: ['Cities in every county can have their own building department. The ', { t: 'remodeling permits guide', to: '/guides/remodeling-permits-tampa-bay-sarasota/' }, ' shows which office handles your address. If you have a homeowners association, get its approval before you pay for drawings.'] },
            ],
        },
        {
            h2: 'Which one should you build?',
            blocks: [
                { p: 'Keep the lanai if you want fresh air, a place to eat outside, and the smallest project. Good screen, a ceiling fan, and shade on the west side may do more for you than glass.' },
                { p: 'Choose an uncooled glass room if you mainly want to keep out rain and pollen. Be honest about August. Glass without cooling gets hot.' },
                { p: ['Choose a conditioned sunroom if you want to use the room every day of the year. Plan for it as a real addition, with insulation, rated windows, and cooling. See ', { t: 'sunrooms and lanai enclosures', to: '/services/sunrooms-lanais/' }, ' for how we build them, and ', { t: 'home additions in Tampa', to: '/services/home-additions/tampa/' }, ' if you need more than one room.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Not sure which one you have?',
    quoteText: 'Send a photo of the lanai or the room and tell us how you want to use it. We will look at the slab, the roof, and the openings, then write up the work.',
    cta: 'Talk through your lanai or sunroom',
    faqs: [
        { q: 'Is a Florida room the same as a sunroom?', a: 'Often, but not always. Florida room is an everyday name and people use it for screened porches as well as glass rooms. Sunroom is the term the Florida Building Code defines.' },
        { q: 'Is a lanai the same as a patio?', a: 'No. A lanai has a roof. A patio is an open paved area with no roof.' },
        { q: 'Does a Florida room count as living space?', a: 'Under the code’s sunroom categories, only Category V is habitable: enclosed, heated or cooled, and open to the house. How an appraiser or the county property appraiser counts the area is a separate question, so ask them.' },
        { q: 'Do I need a permit to screen in a lanai?', a: 'Plan on it. Hillsborough County and the City of Tampa both publish permit requirements for residential screen enclosures, including sealed plans. Your own city or county makes the final call.' },
        { q: 'Can I add air conditioning to a Florida room?', a: 'Yes, if the room is built for it. Cooling the room moves it to Category IV or V, which brings in requirements for the windows and the energy code.' },
        { q: 'Can I put glass in the openings of my screened lanai?', a: 'Sometimes. Glass changes the wind load on the posts, roof, and connections, so an engineer has to check the structure first. It also moves the room out of Category I.' },
    ],
    related: [
        { label: 'Sunrooms in Tampa', to: '/services/sunrooms-lanais/tampa/' },
        { label: 'Sunrooms and lanais', to: '/services/sunrooms-lanais/' },
        { label: 'Pool enclosures and screen rooms', to: '/services/sunrooms-lanais/pool-enclosures-screen-rooms/' },
        { label: 'Home additions', to: '/services/home-additions/' },
        { label: 'Garage conversions', to: '/services/garage-conversions/' },
        { label: 'Remodeling permits by city and county', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
    ],
};
