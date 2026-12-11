import { DATE, DBPR, HILLS, S553_79, byline } from '../batch5/sources.js';
import { BSC_WATER } from '../batch4/sources.js';

const sources = [
    { href: HILLS, label: 'Hillsborough County' },
    { href: BSC_WATER, label: 'Building Science, how water moves through a house' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const drywallBrandonPage = {
    path: '/services/drywall/brandon/',
    kind: 'city',
    date: DATE,
    h1: 'Drywall Repair in Brandon, FL',
    metaTitle: 'Drywall Repair in Brandon, FL | Brothers Remodelers',
    metaDescription: 'Drywall repair in Brandon, Valrico, and Riverview for humidity and water damage. Mold-resistant board and texture match. Hillsborough County. CGC1542451.',
    serviceType: 'Drywall repair',
    serviceName: 'Drywall',
    defaultCity: 'Hillsborough County',
    image: '/images/service-drywall.webp',
    imageAlt: 'An interior wall opened for drywall repair',
    photo: '/images/hero-great-room.webp',
    photoAlt: 'A finished living room after drywall and paint',
    crumbs: [
        { label: 'Drywall', to: '/services/drywall' },
        { label: 'Brandon' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who repairs drywall in Brandon?',
    answer: 'Brothers Remodelers repairs drywall in Brandon, Valrico, and Riverview under CGC1542451. Those places are unincorporated Hillsborough County. Water is stopped before new board goes up. Mold-resistant board, Level 4 or Level 5, and a texture match are named in the scope. The written proposal after we see the wall is the price.',
    stats: [
        { num: 'County', label: 'Brandon, Valrico, and Riverview are unincorporated Hillsborough' },
        { num: 'Leak first', label: 'New board waits until the water source is stopped' },
        { num: 'Level 4 or 5', label: 'The finish is named before the mud starts' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'Humidity on a county lot, not a city patch',
            blocks: [
                { p: ['The parent service is ', { t: 'drywall', to: '/services/drywall/' }, '. The Tampa page is ', { t: 'drywall repair in Tampa', to: '/services/drywall/tampa/' }, ', and it covers city parcels and a different inspection desk. Brandon, Valrico, and Riverview are unincorporated. A mailing address that says Brandon is still ', { t: 'Hillsborough County', href: HILLS }, ' for a permit. We file there when the work is part of a permitted remodel. A small patch in a room that is not otherwise being permitted usually has no building permit of its own.'] },
                { p: 'These houses are mostly slab homes from the 1980s through the 2000s, with orange peel or knockdown texture and a bath fan that may or may not keep up with a Florida shower. Paper-faced board in a steamy bath stains at the ceiling first. Moisture-resistant board and glass-mat board belong where the assembly calls for them. They are not a waterproof shower. The membrane is a bathroom scope.' },
                { p: ['Water moves through a house in ways a paint can does not stop. ', { t: 'Building Science', href: BSC_WATER }, ' is the plain account of that. A supply leak, a condensate line, and wind-driven rain at a window are different sources, and each one is stopped by the trade that owns it before we close the wall. A licensed plumbing or HVAC specialty trade partner does that repair. Painting the ring is the last step, after a stain-blocking primer, and only on a dry board.'] },
            ],
        },
        {
            h2: 'Texture, finish level, and wet board',
            blocks: [
                { p: 'Level 4 is taped joints, coats on the joints, and a skim on the fasteners. It is the ordinary wall under flat paint. Level 5 adds a skim over the field. It is what a long hallway with a window at the end will show if you skip it. We name the level in the proposal. A Level 4 wall with semi-gloss paint in a west-facing Valrico bedroom will telegraph. That is a specification choice, and it should be made before the last coat of mud.' },
                { p: 'Knockdown and orange peel are the textures on most Brandon and Riverview production houses. A small patch can be blended. A long crack or a ceiling that was opened for a leak is often cleaner if the field is retextured. Popcorn is less common here than in older Tampa, but it shows up. On an older spray we ask whether a test is required before anyone scrapes. If a test is required, it is a line before the work.' },
                { p: 'Soft board comes out to dry, solid edges, not to a pretty rectangle that leaves wet paper in the cavity. Insulation that held water is replaced. The cavity is dry before new board goes up. Closing a wet wall to make a room look finished for a weekend is how the stain returns in a month. The schedule includes dry time. August in eastern Hillsborough is slower than a dry week in January.' },
                {
                    table: {
                        caption: 'Drywall repairs on Brandon, Valrico, and Riverview houses',
                        columns: ['Damage', 'Board', 'Finish', 'First step'],
                        rows: [
                            ['Doorknob or anchor hole', 'Patch the existing sheet', 'Match orange peel or knockdown', 'None, if the board is dry'],
                            ['Bath ceiling stain', 'Moisture-resistant or glass-mat as specified', 'Level named in the proposal', 'Fan and the leak stopped'],
                            ['Ceiling from a supply line', 'New board to dry framing', 'Retexture the field if the blend will fail', 'Plumbing partner closes the leak'],
                            ['Attic condensate stain', 'New board after the pan is fixed', 'Match the ceiling texture', 'HVAC partner owns the equipment'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'How a Brandon repair is written',
            blocks: [
                { p: 'Rooms, patch sizes or sheet count, finish level, texture, and whether paint is included. Paint can sit in this scope or with the painting service. A whole-house gut is not a drywall ticket. It is sequenced with the remodel. On a permitted job, new board waits for the rough inspection section 553.79 and the county card require. Brothers Remodelers holds CGC1542451 for that coordination.' },
                { p: 'Workmanship is warranted for two years. A stain that comes back because a pipe is still wet is the plumbing scope. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Small patches are often paid without it. The proposal is still line-item so a hole and a ceiling are not the same number.' },
                { sources },
            ],
        },
        {
            h2: 'Dust, fans, and a wall that looks even',
            blocks: [
                { p: 'We isolate the room and cover returns so the air handler does not send joint compound through a two-story Riverview house. A single ceiling is a smaller containment plan than a full floor. Sanding between coats is why a finish level above a simple tape is more than one visit. The schedule says so.' },
                { p: 'Compound dries slowly when the house is closed up in humid weather. We use air movement and we wait. Paint on damp mud telegraphs. If paint is in our scope, it is scheduled after the wall is dry. If a painter follows us, the wall is left at the named level and that handoff is written.' },
                { p: 'Corner bead that is rusted from a bath leak is replaced. Mud over rust blooms again. Window returns that have swollen are cut back to sound board, and the sill behind them is checked so we are not finishing over soft wood. A licensed carpenter detail, when the wood is rotten, is a line before the bead goes on.' },
                { p: 'Truss uplift shows up as a seasonal crack where the ceiling meets an interior wall in these production houses. A flexible bead or a control joint can be the honest repair. Filling the same crack every year with hard mud is not. We will say if the ceiling is moving. Joint compound is not a structural fix.' },
                { p: 'Garage ceilings under bedrooms, common in Brandon floor plans with the air handler in the garage, need an access panel that still opens. The texture stops at a panel you can remove. A stain around that panel is usually the condensate story, and the HVAC partner finishes that repair before new board goes up.' },
                { p: 'Two-story foyers and stair walls are where a knockdown texture looks blotchy if the gun is held at a different distance than the original. We sample a corner before we shoot a whole wall. If the sample does not blend, the proposal changes to a full-field texture rather than a patch you will see forever from the landing.' },
                { p: 'At punch we look at the wall the way a Florida afternoon will, across the surface. Proud screws, open corners, and holidays in the texture are fixed before paint. The two-year workmanship warranty covers that finish. It does not cover a new roof leak or a new pipe leak. Those trades stay named in the proposal. You can confirm the license on the DBPR record below. The office is in Tampa. The wall is in eastern Hillsborough, and the county is the desk when a permit is part of the job.' },
                { p: 'Valrico and Riverview two-story plans often have a tall foyer and a stair wall that were sprayed once, years ago, with a knockdown that has since been painted several times. A fresh patch in bare compound will not disappear under one coat of the old color. The proposal either includes prime and paint of that wall or it names the painter who will. Brandon single-story plans are simpler: a ceiling stain in a tray or a bath, and a texture that is still close to the original orange peel. We price the house we are standing in. A county inspection, when the board is closing a permitted rough-in, is on the Hillsborough County card, not a City of Tampa card with a Brandon mailing address written at the top. The same card is what a Valrico or Riverview address uses. The mailing city never moves the inspection to Tampa.' },
            ],
        },
    ],
    quoteHeading: 'Get a Brandon drywall price',
    quoteText: 'Tell us whether you are in Brandon, Valrico, or Riverview, and whether the damage is a hole or a leak. We look at the board and send a line-item proposal.',
    cta: 'Request a drywall estimate',
    faqs: [
        { q: 'Do you repair drywall in Brandon?', a: 'Yes, and in Valrico and Riverview, under CGC1542451. Those areas are unincorporated Hillsborough County.' },
        { q: 'Is Brandon a City of Tampa permit?', a: 'No. Brandon is unincorporated. When a permit is required, Hillsborough County reviews it. A small patch in an untouched room usually needs no permit.' },
        { q: 'How is this different from the Tampa drywall page?', a: 'The work is the same trade. The Tampa page includes city parcels and city inspections. This page is the county communities east of the city.' },
        { q: 'What is Level 5?', a: 'A skim coat over the whole field after the joints are finished. It is for critical light and for paint that shows every joint. Level 4 is the ordinary wall under flat paint.' },
        { q: 'Can you match knockdown texture?', a: 'A small patch often can. A large repair is frequently cleaner if the field is retextured. We sample before we commit to a blend.' },
        { q: 'What is mold-resistant board?', a: 'Moisture-resistant or glass-mat gypsum used where the assembly calls for it, such as a bath ceiling outside the shower. It is not a waterproof shower wall.' },
        { q: 'Do you fix the leak?', a: 'A licensed plumbing or HVAC specialty trade partner stops the water. New board goes up after that. Painting a live leak does not hold.' },
        { q: 'What if the insulation is wet?', a: 'Wet insulation comes out. The cavity dries. Then the board goes up. Closing wet paper into the wall brings the stain back.' },
        { q: 'Do you scrape popcorn?', a: 'When the ceiling is a candidate and any required test on an older spray is done first. Most Brandon ceilings are orange peel or knockdown, not popcorn.' },
        { q: 'Is paint included?', a: 'When the proposal says so. Prime, including a stain blocker on a repaired water stain, can sit here or with the painting service.' },
        { q: 'Why does mud take more than a day?', a: 'Coats have to dry, and Hillsborough humidity slows that. A finish above a simple tape is more than one visit. The schedule is written for the level you chose.' },
        { q: 'Can you do a whole-house hang?', a: 'Yes, as part of a remodel sequence after the rough inspections the county requires. That is a different proposal from a single-room patch.' },
        { q: 'What about a crack that comes back every summer?', a: 'Seasonal truss movement is common. A control joint or a flexible detail can be the repair. Hard mud in the same line every year is not a fix.' },
        { q: 'What warranty covers the repair?', a: 'Two years on workmanship under CGC1542451. A new stain from a pipe that was not repaired is the plumbing scope.' },
        { q: 'Can the repair be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
    ],
    related: [
        { label: 'Drywall', to: '/services/drywall/' },
        { label: 'Drywall repair in Tampa', to: '/services/drywall/tampa/' },
        { label: 'Painting', to: '/services/painting/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Plumbing', to: '/services/plumbing/' },
        { label: 'HVAC', to: '/services/hvac/' },
    ],
};
