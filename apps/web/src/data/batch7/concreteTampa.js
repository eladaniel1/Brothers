import { DATE, DBPR, FBC, HILLS, S553_79, S713, TAMPA, byline } from '../batch5/sources.js';
import { BSC_FLOOR, USGS_KARST } from '../batch2/sources.js';
import { TAMPA_DRIVE, TAMPA_INSPECT } from '../batch4/sources.js';

const sources = [
    { href: USGS_KARST, label: 'USGS circular on west-central Florida mantled karst' },
    { href: BSC_FLOOR, label: 'Building Science, concrete floor problems' },
    { href: TAMPA_INSPECT, label: 'City of Tampa residential inspection information' },
    { href: TAMPA_DRIVE, label: 'City of Tampa residential driveway permits' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const concreteTampaPage = {
    path: '/services/concrete-foundations/tampa/',
    kind: 'city',
    date: DATE,
    h1: 'Concrete Contractors in Tampa, FL',
    metaTitle: 'Concrete Contractors in Tampa, FL | Brothers Remodelers',
    metaDescription: 'Concrete contractors in Tampa for slabs, stem walls, aprons, and patios. Sandy soils and karst pockets. City or county inspections. CGC1542451.',
    serviceType: 'Concrete and foundations',
    serviceName: 'Concrete',
    defaultCity: 'Hillsborough County',
    image: '/images/service-general-contracting.webp',
    imageAlt: 'Two workers in hard hats on a concrete slab with steel reinforcement',
    photo: '/images/concrete-rebar.webp',
    photoAlt: 'Reinforcing steel set before a residential concrete pour',
    crumbs: [
        { label: 'Concrete and foundations', to: '/services/concrete-foundations' },
        { label: 'Tampa' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who places concrete in Tampa?',
    answer: 'Brothers Remodelers places concrete in Tampa, including monolithic slabs, stem walls, driveway aprons, and patios. Sandy soils and karst pockets are why the subgrade and the vapor barrier are specified before the truck is ordered. City inspections apply inside the city. Unincorporated Hillsborough is a county inspection even with a Tampa mailing address.',
    stats: [
        { num: 'Slab or stem', label: 'The foundation type is named from the soil and the drawing' },
        { num: 'Vapor barrier', label: 'Under-slab moisture is a detail, not a finish coat' },
        { num: 'City or county', label: 'The parcel decides which inspector walks the steel' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'Sandy ground, and pockets the map already describes',
            blocks: [
                { p: ['The parent service is ', { t: 'concrete and foundations', to: '/services/concrete-foundations/' }, '. A crack that is already moving is the ', { t: 'foundation repair cost', to: '/guides/foundation-repair-cost-florida/' }, ' conversation, not a new pour. Tampa and the rest of west-central Florida sit on mantled karst: sand over limestone that can dissolve. The USGS circular on that geology is the regional description, not a report on your lot. A soil look and, when the drawing calls for it, a geotechnical note decide whether a monolithic slab, a stem wall, or a deeper footing is the section.'] },
                { p: 'A monolithic slab pours the footing and the floor together. It is common on stable, well-compacted sand for a simple addition. A stem wall raises the floor above grade and is the usual answer when the flood elevation, the lot slope, or the existing house already sits that way. The proposal names the section the drawing shows, including when the faster form is the wrong one.' },
                { p: ['Moisture through a slab is a known concrete-floor problem, described by ', { t: 'Building Science', href: BSC_FLOOR }, '. A vapor barrier under the slab, lapped and sealed at penetrations, is how that path is closed before the concrete hides it. The barrier is a line. So is the compaction of the subgrade. A truck on loose fill is how a patio settles next to a house that did not.'] },
            ],
        },
        {
            h2: 'Aprons, patios, and who inspects the steel',
            blocks: [
                { p: ['A driveway on private property and the apron in the right of way are different permits inside the City of Tampa. The city publishes the residential driveway path at ', { t: 'tampa.gov', href: TAMPA_DRIVE }, '. Thickness, joint layout, and how the new concrete meets the existing street are in that review. An unincorporated Hillsborough lot, including many Carrollwood and Westchase addresses that use a Tampa mailing city, is a ', { t: 'county', href: HILLS }, ' inspection instead. The parcel is confirmed before the forms are ordered.'] },
                { p: 'Patios and lanai slabs follow the same subgrade rules without the right-of-way review, unless the pour touches a sidewalk or a swale the city maintains. Reinforcement is the size and spacing on the drawing. Cover over the steel is the cover the code and the drawing require for that exposure. A number invented on site is not a specification. The inspector sees the steel before the pour when the permit says so.' },
                { p: ['Residential inspection steps for work inside the city are listed by ', { t: 'City of Tampa construction services', href: TAMPA_INSPECT }, '. The code edition is the one in effect on the application date under section 553.79, through the ', { t: 'Florida Building Commission', href: FBC }, '. On a direct contract over $5,000, the notice of commencement under section 713.135 is recorded and a copy is filed before the first inspection. You sign it. We record it and file the copy.'] },
                {
                    table: {
                        caption: 'Tampa concrete scopes and the desk that reviews them',
                        columns: ['Scope', 'Typical section', 'Desk to confirm', 'Detail that is easy to skip'],
                        rows: [
                            ['Room addition slab', 'Monolithic or stem wall', 'City or county by parcel', 'Vapor barrier and compaction'],
                            ['Stem wall at a raised house', 'Footing, wall, then slab', 'Same parcel test', 'Dowels into the existing foundation'],
                            ['Driveway and apron', 'Slab on compacted base', 'City right-of-way if the apron is public', 'Joint at the sidewalk and the thickness'],
                            ['Patio or lanai pad', 'Slab, often thickened at edges', 'Building permit if the city or county requires it', 'Slope away from the house'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'How the pour is priced',
            blocks: [
                { p: 'The proposal lists square footage, thickness, reinforcement, the vapor barrier, the finish, and whether the work includes demolition of an old slab. A broom finish, a smooth trowel, and a stamped pattern are different labor. Control joints are drawn so the slab can crack where we planned, not through the middle of a patio. Concrete strength is the mix the drawing names, confirmed on the ticket the day of the pour.' },
                { p: 'Workmanship is warranted for two years under CGC1542451. The concrete itself follows the mix design and ordinary material practice. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. A crack from a sinkhole investigation is a different scope from a new patio. The foundation repair guide on this site explains that path. This page is the new pour.' },
                { sources },
            ],
        },
        {
            h2: 'The day of the pour, and the week after',
            blocks: [
                { p: 'Forms are set to the elevation that drains away from the house. A patio that pitches toward a sliding door is a leak we would be called back to fix, so the slope is checked before the truck is on the street. South Tampa lots are tight. The pump, the chute, and where the truck parks are planned so a neighbor fence and a city tree are not the formwork.' },
                { p: 'Steel is chaired so it stays in the slab, not on the sand. A vapor barrier that is torn by chairs or by the crew is taped before concrete covers it. Penetrations for plumbing are sleeved and sealed to the barrier. A licensed plumbing specialty trade partner sets those sleeves when the slab is part of a permitted addition. The steel inspection, when required, happens before the pour, not after a photo of wet concrete.' },
                { p: 'Hot Tampa afternoons change set time. We order the mix for the weather and the finish the proposal named. A slab that is troweled too late, or sealed too early, crazes. Curing is part of the work: keep it wet or covered as the mix requires, and keep foot traffic off until it can take it. Furniture and a car do not belong on a driveway the next morning.' },
                { p: 'Joints are cut on the schedule the slab needs, while it is green enough to control the crack and hard enough to cut cleanly. A joint that is late is a crack that chose its own line. We mark those joints on the drawing you approved so a later paver or coating knows where they are.' },
                { p: 'Dowels into an existing footing are drilled and set where the new slab has to move with the house. A cold joint with no steel is how an addition floor separates from the old slab. The existing edge is cleaned. Paint, tile thinset, and soft concrete are not a bonding surface.' },
                { p: 'After the forms come off, we look at honeycombing, at the elevation against the door threshold, and at the apron where it meets the sidewalk. A trip edge at a public sidewalk is corrected before we call the pour done. The ticket, the inspection record, and the warranty note go in the closeout. Two years of workmanship covers the placement we contracted. It does not cover a later plumbing leak under the slab or a geological event the soil report did not close.' },
                { p: 'If the pour is only a patio beside a house we are not otherwise remodeling, the access, the irrigation lines, and the screen enclosure posts are still in the walk-through. Cutting a post or an irrigation main because nobody looked is a change order nobody wanted. The same license covers a city lot and a county lot. The inspector on the card is what changes. You can confirm CGC1542451 on the DBPR record linked below. The office is in Tampa. The pour is at the address on the permit.' },
            ],
        },
    ],
    quoteHeading: 'Get a Tampa concrete price',
    quoteText: 'Tell us the neighborhood and whether the pour is a slab, a stem wall, an apron, or a patio. We look at the subgrade and send a line-item proposal.',
    cta: 'Request a concrete estimate',
    faqs: [
        { q: 'Are you concrete contractors in Tampa?', a: 'Yes. The work is placed under CGC1542451 by Brothers Remodelers, a d/b/a of Republic Renovations Inc. The proposal names thickness, steel, and the vapor barrier.' },
        { q: 'What is a monolithic slab?', a: 'The footing and the floor are poured together. It fits some additions on compacted sand. A stem wall is a different section when the floor has to sit higher.' },
        { q: 'Why mention karst?', a: 'West-central Florida is mantled karst, sand over limestone, as the USGS describes for this region. That is why a soil note can change the footing. It is not a claim that your lot has a sinkhole.' },
        { q: 'Do you repair sinkholes on this page?', a: 'No. This page is new concrete. A moving foundation is the foundation repair guide, and it may need an engineer before anyone pours.' },
        { q: 'What does the vapor barrier do?', a: 'It limits moisture moving up through the slab, a documented concrete-floor problem. It is lapped and sealed. It is not a coating you add later.' },
        { q: 'Who inspects the rebar?', a: 'The City of Tampa if the parcel is inside the city, and Hillsborough County if it is unincorporated. The inspection is before the pour when the permit requires it.' },
        { q: 'Is a driveway apron a city permit?', a: 'Inside Tampa, the apron in the right of way follows the city driveway path. The pad on your lot can be a separate building item. We separate them in the proposal.' },
        { q: 'What about Carrollwood?', a: 'Many Carrollwood addresses are unincorporated Hillsborough even when the mail says Tampa. We confirm the parcel before we file.' },
        { q: 'How thick is the patio?', a: 'The thickness is what the drawing and the use require, written in the proposal. A number guessed from a neighbor slab is not a spec.' },
        { q: 'Can you match an existing broom finish?', a: 'We can place a broom, a smooth trowel, or a pattern the proposal names. An exact match to weathered concrete is not a promise. The joint layout is.' },
        { q: 'When can we drive on it?', a: 'Not the next morning. The proposal states the cure time for foot traffic and for vehicles. Hot weather and a sealer change that clock.' },
        { q: 'Do you pour pool decks?', a: 'A patio or lanai slab, yes, when it is concrete flatwork. A pool shell is a licensed pool contractor. We coordinate the deck around a pool that someone else is building if that is the contract.' },
        { q: 'What is the notice of commencement?', a: 'On a direct contract over $5,000 it is recorded and a copy is filed before the first inspection. You sign it. We record and file the copy.' },
        { q: 'What warranty covers the pour?', a: 'Two years on workmanship under CGC1542451. A later leak under the slab or a geological issue outside the contracted placement is a different scope.' },
        { q: 'Can the project be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
    ],
    related: [
        { label: 'Concrete and foundations', to: '/services/concrete-foundations/' },
        { label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/' },
        { label: 'Concrete in Sarasota', to: '/services/concrete-foundations/sarasota/' },
        { label: 'Driveway cost', to: '/guides/driveway-cost-florida/' },
        { label: 'General contractor in Tampa', to: '/services/general-contracting/tampa/' },
        { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
    ],
};
