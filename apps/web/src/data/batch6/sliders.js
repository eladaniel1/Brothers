import { DATE, DBPR, FBC, S553_79, byline } from '../batch5/sources.js';
import { S627 as WIND } from '../batch1/sources.js';

const sources = [
    { href: FBC, label: 'Florida Building Commission, including product approval' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: WIND, label: 'Florida Statutes section 627.0629, windstorm mitigation' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const sliderPage = {
    path: '/services/doors/impact-sliding-glass-doors/',
    kind: 'service',
    date: DATE,
    h1: 'Impact Sliding Glass Doors in Tampa Bay & Sarasota',
    metaTitle: 'Impact Sliding Glass Doors in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Impact sliding glass doors in Tampa Bay and Sarasota: Florida Product Approval, panels, and sill pans. HVHZ is a different region. CGC1542451.',
    serviceType: 'Impact sliding glass door installation',
    serviceName: 'Doors',
    defaultCity: 'Hillsborough County',
    image: '/images/patio-sliders.webp',
    imageAlt: 'Sliding glass doors on a house',
    photo: '/images/service-doors.webp',
    photoAlt: 'An exterior door opening on a house',
    crumbs: [
        { label: 'Doors', to: '/services/doors' },
        { label: 'Impact sliding glass doors' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'What is an impact sliding glass door here?',
    answer: 'An impact sliding glass door in Tampa Bay and Sarasota is a tested panel and frame with a Florida Product Approval for the design pressure of that wall. Brothers Remodelers installs it under CGC1542451. Miami-Dade and Broward are the High Velocity Hurricane Zone. Our counties are outside it. The written proposal after the opening is measured is the price.',
    stats: [
        { num: 'Outside HVHZ', label: 'Hillsborough, Pinellas, Pasco, Manatee, and Sarasota are not the High Velocity Hurricane Zone' },
        { num: 'FL#', label: 'Florida Product Approval for the design pressure, named in the proposal' },
        { num: 'Sill pan', label: 'Water at the threshold is a detail, not a trim item' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'Wind-borne debris region, and what HVHZ means',
            blocks: [
                { p: ['Most of the houses we work on sit in a wind-borne debris region under the Florida Building Code. Opening protection is required for those walls. The High Velocity Hurricane Zone is Miami-Dade and Broward. Hillsborough, Pinellas, Pasco, Manatee, and Sarasota are outside that zone. A Miami-Dade Notice of Acceptance can still appear on a product file. The approval that has to match this address is the one the ', { t: 'Florida Building Commission', href: FBC }, ' product-approval path accepts for the design pressure on this wall. A brochure wind speed is not that approval.'] },
                { p: ['The parent page is ', { t: 'doors', to: '/services/doors/' }, '. Windows on the same wall are ', { t: 'windows', to: '/services/windows/' }, ', and the impact-window install page is separate. A shutter over a non-impact slider is a code path we can compare. We install the impact door. We do not install shutters. Insurance credits under section 627.0629 are the carrier filing, not a percent we print. The statute is ', { t: 'section 627.0629', href: WIND }, '.'] },
                { p: 'The opening is measured, including the buck, the existing sill, and whether the wall is block or frame. A door that was tested at one size is not approved at a larger size just because the glass looks the same. The proposal lists the product approval number, the design pressure, and the panel count.' },
            ],
        },
        {
            h2: 'Panels, pockets, and frames',
            blocks: [
                { p: 'A two-panel slider is the common replacement for a single patio door. Three-panel and four-panel units show up on wider lanai walls. A pocket door slides into the wall. A bypass stack slides past itself. Each one needs a different rough opening and a different structural header. The old door width is not the new door order until the buck is measured.' },
                { p: 'Frames are aluminum or vinyl, and on the coast the finish and the fasteners matter as much as the glass. Aluminum is common on large sliders. Vinyl is common on smaller openings. The approval is for the assembly, frame and glass together, not for a glass package dropped into an untested frame. Coastal corrosion at the sill screws is a specification item.' },
                { p: 'The sill pan and the flashing are how water that gets past the track gets back out, instead of into the slab or the wood buck. A door set on a flat mortar bed with no pan is a leak waiting for the first wind-driven rain. Interior flooring stops at a line that lets the pan work. That detail is drawn before the door is ordered.' },
                {
                    table: {
                        caption: 'Sliding door choices for a Tampa Bay or Sarasota opening',
                        columns: ['Configuration', 'Where it fits', 'What must be in the approval', 'Water detail'],
                        rows: [
                            ['Two-panel', 'A standard patio opening', 'Size, design pressure, and product approval number', 'Sill pan and end dams'],
                            ['Three- or four-panel', 'A wide lanai wall', 'The tested width, not a field-built wider unit', 'Continuous pan under every panel'],
                            ['Pocket', 'When the panel must disappear into a wall', 'The pocket structure and the approval for that configuration', 'Pan that still drains with the panel parked'],
                            ['Non-impact plus shutter', 'A code path we can describe', 'Not the product we install', 'A different trade and a different proposal'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Permit, install, and closeout',
            blocks: [
                { p: ['Replacing the door is an alteration of the opening and is permitted under section 553.79. The code edition is the one in effect on the application date. The city or the county that owns the parcel reviews it. The product approval and the installation instructions go with the permit. You can confirm the contractor license on the ', { t: 'DBPR record', href: DBPR }, '.'] },
                { p: 'The old frame comes out to the buck the new approval requires. A retrofit fin that leaves a rotten buck in the wall is not a completed install. Stucco or siding is patched to the flange. The interior casing is a finish line, not the water line. Operation, locks, and the screen or the meeting stile are checked before we call it done.' },
                { p: 'Workmanship is warranted for two years. The door manufacturer warranty is in the closeout with the product approval. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. A whole-wall package of doors and windows is priced as the openings we measured, not as a per-opening guess.' },
                { sources },
            ],
        },
        {
            h2: 'The opening, the buck, and the first rain',
            blocks: [
                { p: 'We measure the masonry opening or the framed opening, the existing buck, and how far out of square the old door has racked. A door ordered to the day-one brochure width will not fit a buck that has settled. Shims are a limited tool. Beyond that, the buck is repaired or replaced so the new frame is in plane. A twisted install leaks and binds, and the product approval assumes a square install.' },
                { p: 'Stucco is cut back far enough to flash the flange, then patched. A bead of caulk as the only weather seal is not the detail. The sill pan turns up at the ends. Interior flooring, especially a thick tile, is held back so the pan is not buried. If the interior floor is being replaced in the same remodel, the door and the floor trades are sequenced so the pan wins.' },
                { p: 'Screens and multi-point locks are checked on the punch. A panel that rolls hard was set out of plane or the track is full of stucco dust. We clean and adjust before we leave. The owner gets the adjustment instructions and the approval label location so an inspector and a future buyer can find the number without a scavenger hunt.' },
                { p: 'A house with three sliders is not three copies of the smallest price. North, south, and a wide lanai wall can be three different design pressures and three different sizes. Each opening is a line. Combining them into one allowance hides the custom unit. The window cost guide explains the same idea for windows. Doors follow it.' },
                { p: 'Condos on the Sarasota bayfront and towers in downtown Tampa add association approval, elevator reservations, and sometimes a board engineer. Those reviews sit on top of the building permit. A slider that changes the exterior appearance is often an architectural application even when the unit is impact rated. The proposal says whether that packet is in our scope.' },
                { p: 'Lead time on impact glass is real. A permit can be in hand while the door is still in the factory. The old door stays until the new one is on site, unless the owner has accepted a boarded opening. Living with plywood through a holiday weekend is a schedule choice we write down, not a surprise.' },
                { p: 'The first hard rain is the test the owner notices. We would rather find a pan issue on install day. If a callback is a clogged weep, we clear it. If it is a missing end dam, we fix the pan. The two-year workmanship warranty covers that installation. The glass warranty is the manufacturer document in the closeout. If several openings are replaced together, each approval number is listed so a later insurance inspection can match the door in the wall to the door on the permit without a second site visit. Coastal houses in Pinellas and on the Sarasota keys also get the sill fasteners called out for salt air, so the approval and the hardware list describe the same opening. The threshold height is also checked against the interior floor so a thick tile does not block the sliding panel.' },
            ],
        },
    ],
    quoteHeading: 'Get an impact slider price for this opening',
    quoteText: 'Tell us the city and how many panels. We measure the buck and the design pressure, then send a line-item proposal with the product approval.',
    cta: 'Request a door estimate',
    faqs: [
        { q: 'Do you install impact sliding glass doors in Tampa Bay?', a: 'Yes, in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, under CGC1542451. The proposal names the Florida Product Approval and the design pressure for that wall.' },
        { q: 'Are these counties in the High Velocity Hurricane Zone?', a: 'No. The HVHZ is Miami-Dade and Broward. Our counties are outside it. They are still commonly in a wind-borne debris region, so opening protection still applies.' },
        { q: 'What is a Florida Product Approval number?', a: 'The state approval for a tested assembly. The number on the proposal has to match the size and the design pressure of the door we install, not a similar door in a catalog.' },
        { q: 'What is an NOA?', a: 'A Miami-Dade Notice of Acceptance. It is an HVHZ document. It is not a substitute for checking the approval path that applies outside that zone.' },
        { q: 'Two-panel or four-panel?', a: 'The opening decides. A wider lanai wall may need three or four panels. The tested configuration is the order. A wider door is not built in the field from a smaller approval.' },
        { q: 'What is a pocket slider?', a: 'The panel slides into a pocket in the wall. The rough opening and the structure of that pocket are different from a standard two-panel frame.' },
        { q: 'Aluminum or vinyl frame?', a: 'Whichever assembly is approved for the size and the pressure. Large coastal sliders are often aluminum. The approval is for the whole unit.' },
        { q: 'Why does the sill pan matter?', a: 'Wind-driven rain gets into tracks. The pan sends that water back out. A door set without a pan leaks into the slab or the buck.' },
        { q: 'Do you install shutters instead?', a: 'No. A shutter is a code path we can explain. The product we install on this page is the impact door.' },
        { q: 'Will this lower my insurance?', a: 'Maybe, under section 627.0629, if the carrier credits that opening protection. The percent is the carrier filing, not a number on this page.' },
        { q: 'Do I need a permit?', a: 'Yes. Replacing the exterior door is an alteration of the opening. The building department is the one that owns the parcel.' },
        { q: 'How long does one opening take?', a: 'A sound buck and a stocked door is a shorter day than a rotten buck and a custom size. The schedule is written after the measure.' },
        { q: 'What warranty covers the door?', a: 'Two years on workmanship, plus the manufacturer warranty on the door, both in the closeout with the approval.' },
        { q: 'Can the door be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'Where are the windows priced?', a: 'On the window replacement cost guide and the impact-window installation page. A slider is a door, with its own approval.' },
    ],
    related: [
        { label: 'Doors', to: '/services/doors/' },
        { label: 'Windows', to: '/services/windows/' },
        { label: 'Impact windows', to: '/services/windows/impact-windows/' },
        { label: 'Window replacement cost', to: '/guides/window-replacement-cost-florida/' },
        { label: 'Shutters vs impact windows', to: '/services/windows/hurricane-shutters-vs-impact-windows/' },
        { label: 'Sunroom addition cost', to: '/guides/sunroom-lanai-addition-cost-florida/' },
    ],
};
