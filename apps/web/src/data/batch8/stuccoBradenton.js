import { DATE, DBPR, FBC, S553_79, byline } from '../batch5/sources.js';
import { BRADENTON, MANATEE } from '../batch2/sources.js';

const sources = [
    { href: BRADENTON, label: 'City of Bradenton' },
    { href: MANATEE, label: 'Manatee County' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const stuccoBradentonPage = {
    path: '/services/stucco/bradenton/',
    kind: 'city',
    date: DATE,
    h1: 'Stucco Repair in Bradenton, FL',
    metaTitle: 'Stucco Repair in Bradenton, FL | Brothers Remodelers',
    metaDescription: 'Stucco repair in Bradenton and Manatee County. Three-coat on block, hairline cracks versus structural cracks, weeping screeds. CGC1542451.',
    serviceType: 'Stucco repair',
    serviceName: 'Stucco',
    defaultCity: 'Manatee County',
    image: '/images/stucco-texture.webp',
    imageAlt: 'Textured stucco on a Florida house wall',
    photo: '/images/stucco-arch.webp',
    photoAlt: 'A stucco arch and wall on a residential exterior',
    crumbs: [
        { label: 'Stucco', to: '/services/stucco' },
        { label: 'Bradenton' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who repairs stucco in Bradenton?',
    answer: 'Brothers Remodelers repairs stucco in Bradenton and Manatee County under CGC1542451. Hairline shrinkage and structural cracks differ on three-coat block and on wood-frame lath. Weeping screeds and elastomeric coatings go where the wall calls for them. City of Bradenton and Manatee County are different permit desks. The written proposal after the walk-through is the price.',
    stats: [
        { num: 'Block or frame', label: 'The repair matches the wall that is actually there' },
        { num: 'Crack type', label: 'Hairline shrinkage is not a structural crack' },
        { num: 'Two desks', label: 'City of Bradenton or Manatee County, from the parcel' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'Block walls and the few frame walls',
            blocks: [
                { p: ['The parent service is ', { t: 'stucco', to: '/services/stucco/' }, '. Most Bradenton houses are concrete block with a three-coat stucco: scratch, brown, and finish. The repair has to be those coats, bonded to sound stucco or to block, not a skim of finish over a hollow spot. Wood-frame walls with metal lath show up on additions, gables, and some upper floors. Lath that is loose or rusted is replaced before a new coat goes on. A finish coat on a drum-tight hollow is a patch you will see fail.' ] },
                { p: 'Hairline shrinkage cracks are common in a cement finish that cured in the sun. They are sealed and coated when the body of the wall is still hard. A crack that is open, offset, or running from a corner of a window in a stair-step through the block joints can be the wall moving. That crack is not a paint job. We say which one we are looking at. Structural movement can need an engineer before anyone patches.' },
                { p: 'A weeping screed at the bottom of a framed stucco wall lets water out of the assembly. Buried in soil, mulch, or a later slab, it stops working and the paper and lath stay wet. On a block wall the base detail is different, and paint or stucco carried down over the slab edge can trap water. The proposal names the base condition we found, and the repair includes clearing or resetting that detail when it is part of the leak.' },
            ],
        },
        {
            h2: 'Elastomeric coatings and which desk reviews the work',
            blocks: [
                { p: 'An elastomeric coating can bridge hairline cracks and shed water when the manufacturer lists that use on a cement stucco wall. It is a thick film. It is the wrong product on a wall that needs to dry through the coating, or on a detail the product sheet does not allow. Acrylic masonry coatings are the other common finish after a repair. The proposal names the product, the number of coats, and the color. Color match to faded stucco is a sample on the wall, in daylight, not a chip from a phone.' },
                { p: ['A color change by itself usually needs no building permit. Rebuilding a field of stucco, replacing lath, or repairing a crack that opened the wall can. Addresses inside the City of Bradenton are the city. The rest of the urban area people call Bradenton is often ', { t: 'Manatee County', href: MANATEE }, '. The city site is ', { t: 'cityofbradenton.com', href: BRADENTON }, '. The code edition, when a permit is filed, is the one in effect on the application date under section 553.79, through the ', { t: 'Florida Building Commission', href: FBC }, '.'] },
                { p: 'Windows, penetrations, and the joint between stucco and a dissimilar material are recaulked as part of a repair that is supposed to keep water out. A bead over a failed joint that was not cut out fails again. Primer goes on bare patches. Finish coats go on a dry wall. Pressure washing comes first, then dry time, then the repair. Coating a chalky wall is why a new finish peels in one rainy season.' },
                {
                    table: {
                        caption: 'Bradenton stucco repairs by what the wall is doing',
                        columns: ['What you see', 'Likely wall', 'Repair', 'Permit note'],
                        rows: [
                            ['Hairline map cracks', 'Sound three-coat on block', 'Seal and a coating the sheet allows', 'Often no building permit'],
                            ['Stair-step at a window', 'Block joints moving', 'Investigate before a skim', 'Engineer if the offset is structural'],
                            ['Hollow finish at a gable', 'Frame and lath', 'New lath where it is loose, then coats', 'City or county if the wall is rebuilt'],
                            ['Stain at the base', 'Buried screed or a bridged slab edge', 'Clear the detail, then patch', 'The leak path is the scope'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'How the price is written',
            blocks: [
                { p: 'The proposal lists elevations, whether the work is a crack seal, a patch, or a recoat, the product, and whether paint of the whole wall is included so a patch does not flash. Scaffolding for a two-story west of downtown is a line. An association in a Manatee subdivision can require a color approval that is separate from the county permit. That approval is in hand before the finish color is ordered.' },
                { p: 'Workmanship is warranted for two years under CGC1542451. The coating manufacturer warranty is the product sheet in the closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. A crack that opens again because the footing is moving is not a coating failure. The proposal keeps that distinction.' },
                { sources },
            ],
        },
        {
            h2: 'What the walk-through is looking for',
            blocks: [
                { p: 'We tap the wall. A hollow spot near a window head or a gable is marked before anyone talks about color. On block, a hollow finish coat can be sounded and cut back to a solid brown coat. On frame, a hollow often means the lath has left the studs, and the patch is larger than the stain.' },
                { p: 'Kickout flashing at a roof-to-wall, even when the roof itself is not our trade, tells us why a wall is wet. If the flashing is missing, the stucco repair waits on that correction or the patch will stain again. We name that condition. The roof edge is a separate trade when the contract is only the wall. The wall scope stays with us.' },
                { p: 'Control joints and casing beads that have pulled out are reset. Stucco feathered over a loose bead cracks at the same line. Rusted beads are replaced. The new finish stops at a straight edge you can see from the sidewalk, which is how a Bradenton ranch reads from the street.' },
                { p: 'Scaffold and plant protection matter on smaller lots east of the river and on downtown streets with a narrow side yard. Irrigation heads and a neighbor fence are in the walk-through. A boom on a city street may need a right-of-way note the county lot does not. The proposal says which access we priced.' },
                { p: 'Color is brushed out on the wall and looked at in morning and afternoon light if the association or the owner is particular. A white that looked warm in the store reads blue on a west wall in Manatee sun. The sample is the record. The rest of the wall is coated to that sample.' },
                { p: 'Cure time on new stucco is respected before an elastomeric goes on. Coating a brown coat that is still green traps moisture. The schedule includes that wait. Humidity off the river does not shorten the manufacturer clock.' },
                { p: 'At the end, the wall is sounded again at the patches, the base is clear, and the coating is continuous at penetrations. Two years of workmanship covers the repair we contracted. It does not cover a new roof leak or a footing that an engineer later says is moving. You can confirm CGC1542451 on the DBPR record below. The Tampa stucco page is a different city. This page is Bradenton and Manatee County.' },
                { p: 'West of the river, a 1950s block house and a 2000s framed gable can sit on the same street. The block wall gets a bond coat to sound masonry. The gable gets lath where it has left the studs. Pricing them as one "stucco patch" is how the gable fails first. We list the elevations. If only the street face is in the contract, the side walls are named as excluded so a later crack there is not treated as a missed spot. Manatee sun on a west wall is also why the sample is looked at in the afternoon, not only in the shade of the lanai.' },
                { p: 'Owners often ask for a whole-house coat when they called about one crack. That can be the right scope if the field is chalked and the color has faded unevenly, and it is a different price from a patch. We write both if you want the choice. A patch-only price does not quietly become a full elevation. Caulk, primer, and the named coating are still required on the patch, or the repair flashes and then peels. The city parcel and the county parcel use the same specification. Only the desk on the card changes when a permit is actually required.' },
            ],
        },
    ],
    quoteHeading: 'Get a Bradenton stucco price',
    quoteText: 'Tell us whether the house is in the city or in Manatee County, and whether the cracks are hairline or open. We look at the wall and send a line-item proposal.',
    cta: 'Request a stucco estimate',
    faqs: [
        { q: 'Do you repair stucco in Bradenton?', a: 'Yes, under CGC1542451, in the City of Bradenton and in unincorporated Manatee County. The proposal names the wall type and the coating.' },
        { q: 'What is three-coat stucco?', a: 'Scratch, brown, and finish coats, the usual cement stucco on Florida block. A repair cuts back to a sound coat. A paint film is not a new coat of stucco.' },
        { q: 'Is a hairline crack structural?', a: 'Usually it is shrinkage. A crack that is offset, wide, or stair-stepped through block joints can be movement. We say which, and an engineer is the next step when the wall is moving.' },
        { q: 'What is a weeping screed?', a: 'The base flashing on a framed stucco wall that lets water leave the assembly. Buried in soil or a slab, it keeps the wall wet. The repair includes that detail when it is part of the leak.' },
        { q: 'Do you use elastomeric paint?', a: 'When the product sheet allows it on that wall, for hairline cracks. It is not the coating for every surface. The proposal names the product.' },
        { q: 'City or county?', a: 'City of Bradenton if the parcel is inside the city. Manatee County for the unincorporated area. The mailing city is not the test.' },
        { q: 'Does a color change need a permit?', a: 'Usually no. Rebuilding stucco or replacing lath can. We separate those scopes.' },
        { q: 'Can an HOA pick the color?', a: 'Yes. Association approval is separate from the building permit. We wait for it before the finish color is ordered.' },
        { q: 'Do you repair wood-frame gables?', a: 'Yes. Loose or rusted lath is replaced, then the coats. A finish skim over a hollow frame wall is not the repair.' },
        { q: 'Will the patch flash in the sun?', a: 'A small patch on a faded wall will, unless the field is coated. The proposal says whether the whole elevation is recoated.' },
        { q: 'Do you wash the wall first?', a: 'Yes. Chalk and dirt come off, the wall dries, then the repair and the coating. Paint over chalk peels.' },
        { q: 'What if water is coming from the roof edge?', a: 'Missing kickout flashing is named. The roof edge is a separate trade. The stucco repair follows that correction so the patch stays dry.' },
        { q: 'How long before the wall can be coated?', a: 'New stucco cures for the time the coating manufacturer requires. River humidity does not shorten that wait.' },
        { q: 'What warranty covers the repair?', a: 'Two years on workmanship under CGC1542451, plus the coating warranty in the product sheet. A moving footing is a different scope.' },
        { q: 'Can the repair be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
    ],
    related: [
        { label: 'Stucco', to: '/services/stucco/' },
        { label: 'Stucco in Tampa', to: '/services/stucco/tampa/' },
        { label: 'Stucco repair in Sarasota', to: '/services/stucco/sarasota/' },
        { label: 'Painting', to: '/services/painting/' },
        { label: 'Home additions', to: '/services/home-additions/' },
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
    ],
};
