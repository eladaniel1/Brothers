import { STPETE_EXEMPT } from '../batch10/sources.js';
import { DBPR, byline } from '../batch5/sources.js';
import { BEHR_CRACK, BOWLSBY, CHECKED, DEP_SINKHOLE, QUIKRETE_STUCCO, S95_11, SIKA_REPAIR } from './sources.js';

const sources = [
    { href: BOWLSBY, label: 'IIBEC, review of published stucco crack criteria (2010)' },
    { href: SIKA_REPAIR, label: 'Sika, procedures for repairing stucco (technical bulletin)' },
    { href: BEHR_CRACK, label: 'Behr, how to repair a crack on a stucco surface' },
    { href: QUIKRETE_STUCCO, label: 'Quikrete, repairing stucco' },
    { href: DEP_SINKHOLE, label: 'Florida Geological Survey, sinkhole questions' },
    { href: S95_11, label: 'Florida Statutes section 95.11 (2026), time limits for claims' },
    { href: STPETE_EXEMPT, label: 'City of St. Petersburg, list of exempted permits (revised January 1, 2014)' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const stuccoCracksPage = {
    path: '/guides/stucco-cracks-florida/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Cracks in Stucco: Which Ones Matter and How to Fix Them',
    metaTitle: 'Stucco Cracks in Florida: When to Worry and How to Repair',
    metaDescription: 'Most stucco cracks under 1/16 inch are normal. See how to measure a crack, which shapes mean water or movement, and the right repair for each width.',
    serviceType: 'Stucco repair',
    serviceName: 'Stucco',
    defaultCity: 'Hillsborough County',
    image: '/images/stucco-texture.webp',
    imageAlt: 'Close view of a textured stucco wall',
    photo: '/images/paint-roller.webp',
    photoAlt: 'Painter on a ladder coating a tall white exterior wall',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: 'Stucco cracks' },
    ],
    hero: 'Measure the crack, look at its shape, and match the repair to both.',
    byline,
    bylineNote: 'The widths on this page come from published industry guidance, linked below. No one can judge a wall from a web page, so have an open, growing or wet crack looked at in person.',
    answerHeading: 'Are cracks in stucco normal?',
    answer: 'Yes. Stucco is a cement product, and thin cracks are expected, especially at the corners of windows and doors. As a rule of thumb, a crack under 1/16 inch is a cosmetic repair. Look closer if it is wider than that, steps through the block joints, keeps growing, or has a stain, a bulge or a hollow sound around it.',
    stats: [
        { num: '1/32 inch', label: 'Up to this width, a coating can usually cover the crack' },
        { num: '1/16 inch', label: 'The width at which trade guidance generally says to repair it' },
        { num: '1/4 inch', label: 'Past this, find out why before anyone fills it' },
    ],
    sections: [
        {
            h2: 'How to measure a stucco crack',
            blocks: [
                { p: 'You need something thin and a pencil. The edge of a credit card is about 1/32 inch thick. Two cards together are about 1/16 inch. If one card will not go in, the crack is a hairline.' },
                { p: 'Mark both ends of the crack with a short pencil line and the date. Take a photo with a coin next to it. Look again each month for three months, and after a long dry spell or heavy rain. A crack that has stopped can be filled. One that runs past your marks is still moving.' },
                { p: ['Experts do not all agree on the limits. ', { t: 'One review of published guidance', href: BOWLSBY }, ' found sources that accept cracks up to about 1/32 inch without repair and others that accept them up to 1/16. All of them change the answer when water can get in.'] },
            ],
        },
        {
            h2: 'What the shape tells you',
            blocks: [
                {
                    table: {
                        caption: 'Stucco crack patterns and what they usually mean',
                        columns: ['Pattern', 'Usual cause', 'How worried to be'],
                        rows: [
                            ['A fine web across the wall', 'The top coat dried too fast', 'Low. It is a finish problem'],
                            ['Short diagonal line from a window or door corner', 'Stress at the corner of the opening', 'Low if thin and dry. Check the sealant around the window'],
                            ['Straight line, level or upright, across a framed wall', 'A missing or badly placed joint, or movement in the sheathing behind', 'Medium. It tends to come back if only filled'],
                            ['Level line between the first and second floors', 'The block wall and the wood wall above move differently', 'Medium. Water can enter here'],
                            ['Stair-steps that follow the block joints', 'The block or the footing has moved', 'High. Find the cause first'],
                            ['One side sits further out than the other', 'Movement, or stucco coming loose', 'High'],
                            ['Any crack with a brown stain, a bulge or a hollow sound', 'Water or loose stucco behind it', 'High, whatever the width'],
                        ],
                    },
                },
                { p: 'Knock along the crack with your knuckles. Solid stucco sounds dull. Loose stucco sounds like a drum.' },
            ],
        },
        {
            h2: 'The repair for each width',
            blocks: [
                { p: ['These steps follow a ', { t: 'stucco maker’s repair bulletin', href: SIKA_REPAIR }, '. Other makers differ, so follow the label on what you buy.'] },
                {
                    table: {
                        caption: 'Stucco crack repair by width, for cracks that are not moving',
                        columns: ['Width', 'Repair'],
                        rows: [
                            ['Up to 1/32 inch', 'Two coats of elastomeric coating over the whole wall, or up to a natural break'],
                            ['1/32 to 1/16 inch', 'Press in a flexible textured filler, then coat. Or bed a strip of mesh in base coat and refinish'],
                            ['1/16 to 1/4 inch', 'Cut the crack out to 1/4 inch, fill it in two layers, let each dry, then coat'],
                            ['Over 1/4 inch, or still moving', 'No filler yet. Have someone find out why'],
                        ],
                    },
                },
                { p: 'Elastomeric coating is a thick, stretchy paint. It bridges thin cracks. It does not fix loose stucco, and it can hold water in a wall that is already wet, so deal with the leak first.' },
            ],
        },
        {
            h2: 'How to fix a small crack yourself',
            blocks: [
                { p: 'A thin, dry crack you can reach from the ground is a fair weekend job.' },
                { p: ['Brush out dust and loose bits. ', { t: 'Behr', href: BEHR_CRACK }, ' suggests opening a narrow crack slightly with a painter’s tool so the patch has something to grip. Fill a small crack with paintable exterior caulk. Use stucco patch on a wider one, in layers no thicker than 1/4 inch.'] },
                { p: ['Match the texture before the last layer sets, by dabbing with a sponge or a float. For a broken spot with cement stucco, ', { t: 'Quikrete', href: QUIKRETE_STUCCO }, ' says to undercut the edges, keep the area damp for 12 hours first, and tear off and rebuild anything larger than two square feet.'] },
                { p: 'Smooth silicone is the usual mistake. Paint will not stick to most of it, and it shines on a rough wall. Work on a dry day, out of direct sun.' },
            ],
        },
        {
            h2: 'Block walls, framed walls and why it matters here',
            blocks: [
                { p: 'Many houses here are block downstairs and wood frame upstairs. Find out which one the crack is on.' },
                { p: 'On block, the stucco is stuck straight to the masonry. Rain that gets through a thin crack can often dry out again. On a framed wall, the stucco hangs on metal lath over a water barrier and wood sheathing. If the barrier has failed, the wood stays wet where you cannot see it.' },
                { p: 'So the same thin crack deserves more attention upstairs than down. Ask for a moisture reading on a framed wall before you pay to coat it.' },
            ],
        },
        {
            h2: 'Could it be a sinkhole?',
            blocks: [
                { p: 'Rarely. Ordinary settling and drying explain far more cracks. Take it seriously if several signs show up together: stair-step cracks inside and out, doors that begin to stick, floors that slope, or a dip in the yard.' },
                { p: ['If a hole opens near the house and the walls are sinking, sagging or cracking, the ', { t: 'Florida Geological Survey', href: DEP_SINKHOLE }, ' says to stay out, and to report it to your insurer right away. Call 911 if anyone is in danger. A licensed engineer decides whether the house is safe. For slower movement, see ', { t: 'foundation repair cost', to: '/guides/foundation-repair-cost-florida/' }, '.'] },
            ],
        },
        {
            h2: 'Cracks in a newer house',
            blocks: [
                { p: ['Write to the builder before you repair anything, and keep photos. Florida limits how long you have to make a claim over construction defects. Under ', { t: 'section 95.11', href: S95_11 }, ' it is generally four years, with an outside limit of seven. The start date depends on the paperwork, so ask a Florida construction lawyer early.'] },
                { p: 'A patch before the builder or an inspector has looked can hide the evidence.' },
            ],
        },
        {
            h2: 'Cost, permits and who to call',
            blocks: [
                { p: ['Prices are in our ', { t: 'stucco repair cost guide', to: '/guides/stucco-repair-cost-florida/' }, ', with published figures for Tampa. Filling cracks rarely needs a permit. Replacing stucco on a framed wall can. ', { t: 'St. Petersburg', href: STPETE_EXEMPT }, ', for example, exempts stucco on block but not over lath.'] },
                { p: ['Brothers Remodelers looks for the cause first, then repairs the wall, the stucco and the paint under one contract. Workmanship is covered for two years. See ', { t: 'stucco', to: '/services/stucco/' }, '.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Have someone look at the crack',
    quoteText: 'Send a photo with a coin beside it, tell us the city, and say whether that wall is block or framed. We check for water and movement, then price the repair.',
    cta: 'Request a stucco estimate',
    faqs: [
        { q: 'When should I worry about stucco cracks?', a: 'When the crack is wider than 1/16 inch, follows the block joints in steps, keeps growing, or has a stain, a bulge or a hollow sound beside it.' },
        { q: 'Can I just paint over stucco cracks?', a: 'Ordinary paint will not hide them for long. Elastomeric coating can cover cracks up to about 1/32 inch. Wider ones need filling first.' },
        { q: 'What do I fill stucco cracks with?', a: 'Paintable exterior caulk or a textured stucco filler for thin cracks, and stucco patch for wider ones. Avoid plain silicone, because paint does not stick to it.' },
        { q: 'Why do stucco cracks come back?', a: 'The wall is still moving, or the filler was too stiff. A crack that returns in the same line needs a joint, mesh or a repair to what is behind it.' },
        { q: 'Do hairline cracks let water in?', a: 'They can, above all in wind-driven rain. Block walls usually dry out. On a framed wall, the water barrier behind the stucco has to do the work.' },
        { q: 'Are cracks in new stucco normal?', a: 'Thin ones are, as the cement dries. Photograph them and tell the builder in writing before any repair.' },
    ],
    related: [
        { label: 'Stucco repair cost', to: '/guides/stucco-repair-cost-florida/' },
        { label: 'Stucco', to: '/services/stucco/' },
        { label: 'Stucco in Tampa', to: '/services/stucco/tampa/' },
        { label: 'Stucco repair in Sarasota', to: '/services/stucco/sarasota/' },
        { label: 'Foundation repair cost', to: '/guides/foundation-repair-cost-florida/' },
        { label: 'Painting', to: '/services/painting/' },
    ],
};
