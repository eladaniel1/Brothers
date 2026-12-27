import { DATE, DBPR, HILLS, S553_79, TAMPA, byline } from '../batch5/sources.js';

const sources = [
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const drywallTampaPage = {
    path: '/services/drywall/tampa/',
    kind: 'city',
    date: DATE,
    h1: 'Drywall Repair in Tampa, FL',
    metaTitle: 'Drywall Repair in Tampa, FL | Brothers Remodelers',
    metaDescription: 'Drywall repair in Tampa for humidity, water damage, popcorn ceilings, and Level 4 or Level 5 finishes. City or county parcel. CGC1542451.',
    serviceType: 'Drywall repair',
    serviceName: 'Drywall',
    defaultCity: 'Hillsborough County',
    image: '/images/service-drywall.webp',
    imageAlt: 'Pink insulation being fitted between wall studs before drywall',
    photo: '/images/hero-great-room.webp',
    photoAlt: 'A finished interior with smooth walls after drywall and paint',
    crumbs: [
        { label: 'Drywall', to: '/services/drywall' },
        { label: 'Tampa' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who repairs drywall in Tampa?',
    answer: 'Brothers Remodelers repairs drywall in Tampa, including water damage, texture match, and Level 4 or Level 5 finishes. Greenboard and purple board are for wet rooms, not a slogan. The city or the county is confirmed from the parcel. A stain is not painted until the water source is stopped.',
    stats: [
        { num: 'Level 4 or 5', label: 'The finish level is named before the board is hung' },
        { num: 'Wet rooms', label: 'Greenboard or glass-mat board where the assembly calls for it' },
        { num: 'Leak first', label: 'A stain is not painted until the water source is stopped' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'Humidity, not just a hole in the wall',
            blocks: [
                { p: ['The parent service is ', { t: 'drywall', to: '/services/drywall/' }, '. Tampa houses sweat. A closet on an exterior block wall, a bath without a working fan, and a garage ceiling under a bedroom all show it. Standard paper-faced board in a shower area is the wrong board. Moisture-resistant greenboard and glass-mat boards often sold as purple board belong where the assembly and the manufacturer say they belong. They are not a waterproof shower. The shower membrane is a different trade and a different page.'] },
                { p: 'A small hole from a doorknob and a ceiling that fell from a supply-line leak are different proposals. The small hole is tape, mud, and texture. The ceiling is dry-out, a look at the insulation, replacement of soft board, and a match to the old texture. If the texture is a sprayed popcorn ceiling, matching a patch is harder than replacing the field. The proposal says which one you are buying.' },
                { p: 'Level 4 is the common smooth-enough finish under flat paint: taped joints, two coats on joints, and a skim on fastener heads. Level 5 adds a skim coat over the whole field. It is what a critical light or a dark gloss paint will show if you skip it. We name the level. A Level 4 wall under a west window with semi-gloss paint will telegraph joints. That is a specification miss, not a mystery.' },
            ],
        },
        {
            h2: 'Water damage, texture, and permits',
            blocks: [
                { p: 'Hurricane seepage, a failed angle stop, and a condensate line in an attic are the usual Tampa sources. The board comes out to where it is dry and solid, not to a neat rectangle that leaves wet paper in the wall. Insulation that held water is replaced. The plumbing or HVAC partner who owns the leak finishes that repair before new board goes up. Painting the stain is the painting scope, after a stain-blocking primer, and only after the leak is stopped.' },
                { p: 'Texture matching is orange peel, knockdown, or a skip-trowel common in 1990s and 2000s Hillsborough houses. Popcorn ceilings are a removal question as much as a patch question. Removal makes dust and may involve a test if the house is old enough that the spray could contain asbestos. We do not scrape a ceiling from the 1960s without that question asked. If a test is required, it is a line in the proposal before the work.' },
                { p: ['A patch in a room that is not otherwise being permitted usually needs no building permit of its own. New board that closes a plumbing or electrical rough waits for those inspections. On a permitted remodel the board goes up after the inspection the city or the county lists. City of Tampa and unincorporated Hillsborough are different desks. A Tampa mailing address in Carrollwood is often the county. Confirm at ', { t: 'tampa.gov', href: TAMPA }, ' or ', { t: 'Hillsborough County', href: HILLS }, '. Section 553.79 is the permit statute for the alteration when a permit exists.'] },
                {
                    table: {
                        caption: 'Drywall scopes in a Tampa house',
                        columns: ['Scope', 'Board', 'Finish', 'What has to happen first'],
                        rows: [
                            ['Doorknob hole', 'Patch in the existing board', 'Match the texture', 'Nothing structural'],
                            ['Bath wall outside the shower', 'Moisture-resistant or glass-mat as specified', 'Level 4 or 5 as named', 'Fan and the wet-wall detail'],
                            ['Ceiling from a leak', 'New board to dry framing', 'Match or retexture the field', 'The leak stopped and wet insulation out'],
                            ['Popcorn removal', 'Existing ceiling if it is sound', 'Smooth or a new texture', 'Age of the spray considered before scraping'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'How the price is written',
            blocks: [
                { p: 'The proposal lists rooms, the approximate sheet count or the patch sizes, the finish level, the texture, and whether paint is included. Paint can be this crew or the painting scope. A whole-home remodel in Tampa that includes new board is sequenced on that page, not priced as a bag of mud. Brothers Remodelers coordinates the work under CGC1542451.' },
                { p: 'Workmanship is warranted for two years. Board and compound follow ordinary material warranties. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. A stain that returns because a pipe is still leaking is not a drywall warranty event. The leak was the scope that had to be finished first.' },
                { sources },
            ],
        },
        {
            h2: 'Dust, dry time, and a finish you can light',
            blocks: [
                { p: 'Drywall dust is the part of the job people remember. We isolate the room, protect returns so the air handler does not distribute dust through a Tampa house, and clean as we go. A whole-home gut is a different containment plan than a single ceiling. The proposal says which. Sanding between coats is why a one-day patch is rarely a one-day finish if the level is higher than a simple tape.' },
                { p: 'Compound has to dry in humid weather. August in Hillsborough is slower than January. Fans help. Painting a joint that is still wet telegraphs forever. If paint is in our scope, we schedule it after the mud is actually dry, not after a calendar hope. If paint is someone else, we leave the wall at the level named and say so in writing.' },
                { p: 'Corner bead, archways, and a window return are where a repair looks amateur if the bead is wavy. We replace bead that is rusted or loose rather than mud over it. A bathroom window return that has swollen from condensation is often a cut-out, not a skim. The wood or the vinyl behind it is checked so we are not finishing over rot.' },
                { p: 'Ceilings with a texture from the 1990s can be matched in a can for a small patch. A long crack at a truss uplift, common when seasons swing, may need a control joint instead of a patch that cracks again. We will say if the ceiling is moving. Mud is not a structural repair.' },
                { p: 'Water-damaged insulation in an attic above a bedroom is pulled back to dry framing. A licensed HVAC partner looks at a condensate pan if that was the source. A licensed plumbing partner looks at a supply line. New board goes up after those trades sign off in the field, not only on a text message. The sequence protects the new ceiling.' },
                { p: 'Garage ceilings under living space are a favorite leak path when an air handler sits there. The board, the access panel, and the texture around the equipment need a plan so the unit can still be serviced. The filter door stays reachable. If the garage is being cooled or the lid is being improved, that scope is written separately from a stain cover.' },
                { p: 'At punch we look at the wall in raking light, the way a Tampa afternoon sun will. Holidays in the texture, a proud screw, and a corner that is open get fixed before paint or before we hand the wall to the painter. The two-year workmanship warranty covers that finish. It does not cover a new roof leak or a new pipe leak. Those are different trades, and the proposal keeps them distinct. In a permitted Tampa remodel the board also waits for the insulation or rough inspection the city or county listed, so a fast hang does not have to be opened back up for an inspector the next morning. Texture is then shot or rolled to the sample the owner approved, not to a default orange peel that fights the rest of a Seminole Heights or South Tampa house.' },
            ],
        },
    ],
    quoteHeading: 'Get a Tampa drywall price',
    quoteText: 'Tell us the neighborhood and whether the damage is a hole or a leak. We look at the board and send a line-item proposal with the finish level.',
    cta: 'Request a drywall estimate',
    faqs: [
        { q: 'Do you repair drywall in Tampa?', a: 'Yes, under CGC1542451, in the city and in unincorporated Hillsborough. The proposal names the finish level and whether the texture is matched or replaced.' },
        { q: 'What is Level 5?', a: 'A skim coat over the whole field after the joints are finished. It is the level for critical light and for paint that will show every joint. Level 4 is the ordinary smooth wall under flat paint.' },
        { q: 'Is greenboard a shower wall?', a: 'No. Moisture-resistant board is for areas that get humid. A shower still needs a waterproofing system. That system is a bathroom scope, not a drywall patch.' },
        { q: 'What is purple board?', a: 'A glass-mat gypsum board sold for moisture resistance. It goes where the assembly specifies it. It is not a marketing word for every wall in the house.' },
        { q: 'Can you match popcorn?', a: 'A small patch can sometimes be blended. A large area is often cleaner if the field is removed or fully retextured. On an older ceiling we ask the asbestos question before scraping.' },
        { q: 'Do you remove popcorn ceilings?', a: 'Yes when the ceiling is a candidate and any required test is done first. Dust control and furniture protection are in the proposal.' },
        { q: 'What if the ceiling stain is from the air conditioner?', a: 'A licensed HVAC specialty trade partner stops the condensate problem. New board and paint come after that. Painting a live leak does not hold.' },
        { q: 'Do I need a permit for a patch?', a: 'A patch in an otherwise untouched room usually does not. Board that closes a permitted rough-in waits for the inspection the city or the county requires.' },
        { q: 'City or county?', a: 'City of Tampa if the parcel is inside the city. Hillsborough County if it is unincorporated. Carrollwood is often the county even when the mail says Tampa.' },
        { q: 'Can you texture a whole room to hide patches?', a: 'Yes. Sometimes retexturing the field is cheaper and cleaner than chasing a perfect blend on one patch. The proposal says which way we are going.' },
        { q: 'Is paint included?', a: 'When the line says so. Prime and paint can sit in this scope or with the painting service. A stain blocker is used on water stains after the leak is fixed.' },
        { q: 'How fast is a small repair?', a: 'Mud has to dry between coats. A small hole is still more than one visit if the finish has to be sanded and textured. The schedule is written for the level you chose.' },
        { q: 'What warranty covers the repair?', a: 'Two years on workmanship under CGC1542451. A new stain from a pipe that was not repaired is the plumbing scope, not a drywall failure.' },
        { q: 'Can the repair be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Small patches are often paid without it.' },
        { q: 'Where does a whole-house gut go?', a: 'On the whole-home remodel in Tampa page. New board there is part of the sequence after rough inspections, not a standalone patch.' },
    ],
    related: [
        { label: 'Drywall', to: '/services/drywall/' },
        { label: 'Whole-home remodel in Tampa', to: '/services/whole-home-remodeling/tampa/' },
        { label: 'Painting in Tampa', to: '/services/painting/tampa/' },
        { label: 'Painting', to: '/services/painting/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Plumbing', to: '/services/plumbing/' },
    ],
};
