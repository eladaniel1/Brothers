import { DATE, DBPR, FBC, FEMA_MSC, HILLS, S553_79, S713, TAMPA, byline } from '../batch5/sources.js';

const ACCELA = 'https://aca-prod.accela.com/TAMPA/Default.aspx';

const sources = [
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: S713, label: 'Florida Statutes section 713.135' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const wholeHomeTampaPage = {
    path: '/services/whole-home-remodeling/tampa/',
    kind: 'city',
    date: DATE,
    h1: 'Whole-Home Remodel in Tampa, FL',
    metaTitle: 'Whole-Home Remodel in Tampa, FL | Brothers Remodelers',
    metaDescription: 'Whole-home remodel in Tampa for South Tampa, Hyde Park, Seminole Heights, and New Tampa. City or county permit, one coordinator. CGC1542451.',
    serviceType: 'Whole-home remodeling',
    serviceName: 'Whole-home remodeling',
    defaultCity: 'Hillsborough County',
    image: '/images/whole-home.webp',
    imageAlt: 'A renovated living area with large windows',
    photo: '/images/hero-great-room.webp',
    photoAlt: 'A bright great room after a whole-house renovation',
    crumbs: [
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling' },
        { label: 'Tampa' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who remodels a whole house in Tampa?',
    answer: 'Brothers Remodelers remodels whole houses in Tampa as one permitted sequence. City lots go through Accela. A Tampa mailing address in unincorporated Hillsborough goes through the county. Licensed specialty trade partners do plumbing, electrical, and HVAC. Rough inspections have to pass before insulation and drywall.',
    stats: [
        { num: 'Accela', label: 'City of Tampa permit portal when the lot is inside the city' },
        { num: 'County', label: 'Unincorporated Hillsborough, even with a Tampa mailing address' },
        { num: 'One permit set', label: 'Trades sequenced so inspections are not stacked by accident' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'City of Tampa or Hillsborough County',
            blocks: [
                { p: ['The parent service is ', { t: 'whole-home remodeling', to: '/services/whole-home-remodeling/' }, '. If the lot is inside the city limits, plans go through the City of Tampa Construction Services Center on ', { t: 'Accela', href: ACCELA }, '. If the lot has a Tampa mailing address but sits in unincorporated Hillsborough, including much of Carrollwood, Town and Country, Westchase, and Lake Magdalene, the county reviews it. Start at ', { t: 'tampa.gov', href: TAMPA }, ' or ', { t: 'Hillsborough County', href: HILLS }, ' only after the parcel map agrees.'] },
                { p: 'South Tampa and Hyde Park bring older block houses, tight side yards, and sometimes a historic or architectural review before the permit is treated as routine. Seminole Heights has the same age of house with its own street character. New Tampa is newer stock and often an association on top of the county or the city. The proposal names the reviewer. It does not treat every 336 zip code as one building department.' },
                { p: 'A whole-home remodel here means kitchens, baths, floors, and the systems behind them in one sequence. It is not three separate contracts that book the same week. Plumbing, electrical, and HVAC are licensed specialty trade partners. Brothers Remodelers coordinates them under CGC1542451 so the rough inspections happen before the drywall.' },
            ],
        },
        {
            h2: 'Flood zones and the 50 percent test',
            blocks: [
                { p: ['Low parts of South Tampa and shoreline streets can be in a Special Flood Hazard Area. The panel is on the ', { t: 'FEMA Flood Map Service Center', href: FEMA_MSC }, '. A whole-house scope can cross a substantial-improvement threshold against the building value. When that happens, the official can require more of the house to meet current flood rules. The plain-language explanation is the ', { t: 'FEMA 50 percent rule guide', to: '/guides/fema-50-percent-rule/' }, '. We price the path the official describes, not a guess from a neighbor story.'] },
                { p: 'Interior-only work on a high lot in New Tampa or Westchase may never touch that test. The same dollar amount of work in a flood zone can. The parcel, not the finish level, decides. If elevation or flood vents become part of the permit, they are lines in the proposal before demolition starts.' },
                { p: 'Additions inside a whole-home project follow the addition rules: setbacks, structure, and the same flood test. A rear family room and a second bath are not free of zoning because the rest of the house is also being renovated.' },
                {
                    table: {
                        caption: 'Tampa-area whole-home contexts that change the permit',
                        columns: ['Place', 'Typical house', 'Reviewer to confirm', 'Extra issue to check'],
                        rows: [
                            ['Hyde Park and South Tampa', 'Older block, close lots', 'City of Tampa if inside the limits', 'Flood zone and any architectural district'],
                            ['Seminole Heights', 'Early block houses', 'Usually the city', 'Level floors and old wiring in the same walls'],
                            ['Carrollwood and Westchase', 'Often unincorporated', 'Hillsborough County', 'Association rules in master-planned sections'],
                            ['New Tampa', 'Newer subdivision stock', 'City or county by parcel', 'Association plus the mechanical systems original to the house'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Sequence, draws, and closeout',
            blocks: [
                { p: 'The sequence on a Tampa whole-home job is permit in hand, demolition, rough plumbing and electrical and mechanical, inspections, insulation where it is in the scope, drywall, finishes, and finals. Each draw in the proposal matches a milestone you can walk. A draw that asks for finishes before rough inspections have passed is the wrong schedule.' },
                { p: 'When the direct contract is over $5,000, the notice of commencement under section 713.135 is recorded and a copy is filed before the first inspection. You sign it. We record it and file the copy. Change orders are written before the extra work. A whole-home job without written changes becomes an argument. The document prevents that.' },
                { p: 'Workmanship is warranted for two years. Product warranties are in the closeout binder with the permits and the inspection record. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. You can read license CGC1542451 on the DBPR record in the source list. The code edition is the one in force on the application date, under section 553.79.' },
                { sources },
            ],
        },
        {
            h2: 'Rooms, allowances, and a house you can still recognize',
            blocks: [
                { p: 'A whole-home scope in Tampa is a list of rooms, not a mood. Kitchen, each bath, floors, openings, and whether the electrical service is original are lines. An allowance for tile or for cabinets is a dollar and a specification, so a Hyde Park house and a New Tampa house can be compared. An open allowance with no spec is how bids look similar and build differently.' },
                { p: 'Older South Tampa wiring and plumbing are often the reason the project became whole-home instead of one room. Cloth wiring, a galvanized water line, and a cast-iron drain under the slab show up when walls open. The sewer cost guide is the drain conversation if the camera says the lateral is done. That scope is written when the camera or the open wall shows it, not added in week eight as if it had been included.' },
                { p: 'Flooring on a Tampa slab needs a moisture conversation before the material is ordered. Tile and plank are different pages. A whole-home proposal names the floor by room, including the transition at a slider. Covering a wet slab with a vapor-tight floor is a failure we can avoid by testing, not by hoping.' },
                { p: 'Kitchens and baths drive the schedule because they drive the trades. Cabinet installation and countertop templating happen after the boxes can be set on finished drywall. A tub-to-shower conversion in the hall bath is its own wet-area sequence inside the larger job. The dates stack. They are not all the same week.' },
                { p: 'Temporary cooking, a bathroom that stays, and where the owner sleeps are part of planning when the house stays occupied. If it cannot stay occupied, we say so. Storage of furniture and protection of floors that are not being replaced are lines. A dumped living room with no plan is not a professional sequence.' },
                { p: 'Selections are frozen on a date in the schedule. Changing a cabinet layout after rough plumbing is a change order with a cost and a time effect. We would rather have that conversation in week two. The written change is how the original proposal stays a document you can still read at the end.' },
                { p: 'Closeout is as-built notes where the plan changed, warranty letters, paint colors, and the permit card signed off. A Tampa buyer a year later should be able to see what was permitted. That packet is part of the job, not an extra. Two years of workmanship starts at substantial completion, and the proposal defines that date.' },
                { p: 'Neighborhoods change the logistics more than the license. A narrow South Tampa street, a Seminole Heights oak root, and a New Tampa association trailer rule are all real. The crew plan respects them. The license does not change. CGC1542451 is the same qualifier whether the lot is in the city or in the county. Selections for tile, cabinets, and plumbing fixtures are dated in the schedule so a Hyde Park gut and a New Tampa update do not drift. When a wall opens and the cast-iron drain or the panel is worse than the walk-through showed, the change order is priced before that work proceeds. The original proposal stays readable because the new scope is attached to it, not scribbled over it. Neighbors on a tight South Tampa lot also get a note about dumpster placement and work hours before the first demo day, which keeps the permit job from becoming a code-enforcement side issue. If the house is in a flood zone, the same walk records the lowest floor and the panel number so the 50 percent conversation happens before demolition pricing is treated as final. Allowances for cabinets, counters, and plumbing fixtures are dated, with a named specification, so the Tampa proposal can be compared with another bid without guessing what was included.' },
            ],
        },
    ],
    quoteHeading: 'Get a whole-home price in Tampa',
    quoteText: 'Tell us the neighborhood and whether the house has flooded. We walk it, name the city or the county, and send a line-item proposal.',
    cta: 'Request a whole-home estimate',
    faqs: [
        { q: 'Do you remodel whole houses in Tampa?', a: 'Yes. Brothers Remodelers coordinates the project under CGC1542451. Plumbing, electrical, and HVAC are licensed specialty trade partners in that sequence.' },
        { q: 'City or county permit?', a: 'City of Tampa, through Accela, when the lot is inside the city. Hillsborough County when the lot is unincorporated, even if the mail says Tampa.' },
        { q: 'Is Hyde Park permitted like New Tampa?', a: 'Only if both lots are in the same jurisdiction and neither has an extra district review. Older South Tampa houses often have flood or architectural issues a newer New Tampa lot does not.' },
        { q: 'What is Accela?', a: 'The City of Tampa online portal for permit applications. County lots do not use that city portal.' },
        { q: 'Does the FEMA 50 percent rule apply to every Tampa remodel?', a: 'No. It is a flood-zone substantial-improvement test. High, inland lots may never trigger it. The map and the building value decide. The guide on this site explains the idea. The official decides the file.' },
        { q: 'Can the house stay occupied?', a: 'Sometimes, if the work can be phased. A full gut with one kitchen usually cannot. The proposal says which rooms are offline and when.' },
        { q: 'How are draws structured?', a: 'Against inspections and visible milestones, written in the proposal. Finishes are not drawn before the rough inspections that have to pass first.' },
        { q: 'What is a notice of commencement?', a: 'On a direct contract over $5,000, Florida requires it recorded and a copy filed before the first inspection. You sign it. We handle the recording and the filing.' },
        { q: 'Do you include additions?', a: 'When they are in the scope. Setbacks and flood rules still apply. An addition is not hidden inside a finish allowance.' },
        { q: 'Who pulls the trade permits?', a: 'The licensed specialty trade partners pull their permits. Brothers Remodelers keeps the schedule so those inspections happen in order.' },
        { q: 'Which code edition applies?', a: 'The Florida Building Code edition in effect on the permit application date, under section 553.79.' },
        { q: 'What warranty covers the remodel?', a: 'Two years on workmanship, plus manufacturer warranties on the products we install, collected at closeout.' },
        { q: 'Can a whole-home remodel be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'Is Carrollwood a city permit?', a: 'Often no. Much of Carrollwood is unincorporated Hillsborough. We confirm the parcel before the application is filed.' },
        { q: 'Where is the cost guide for an addition?', a: 'On the home addition cost page. A whole-home remodel that also adds a room should read both.' },
    ],
    related: [
        { label: 'Whole-home remodeling', to: '/services/whole-home-remodeling/' },
        { label: 'Home additions in Tampa', to: '/services/home-additions/tampa/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Drywall repair in Tampa', to: '/services/drywall/tampa/' },
        { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
    ],
};
