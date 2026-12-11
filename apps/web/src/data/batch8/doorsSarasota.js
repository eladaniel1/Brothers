import { DATE, DBPR, FBC, S553_79, SARASOTA_CITY, SARASOTA_CO, byline } from '../batch5/sources.js';
import { S627 as WIND } from '../batch1/sources.js';

const sources = [
    { href: FBC, label: 'Florida Building Commission, including product approval' },
    { href: WIND, label: 'Florida Statutes section 627.0629, windstorm mitigation' },
    { href: SARASOTA_CITY, label: 'City of Sarasota' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: S553_79, label: 'Florida Statutes section 553.79' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const doorsSarasotaPage = {
    path: '/services/doors/sarasota/',
    kind: 'city',
    date: DATE,
    h1: 'Door Installation in Sarasota, FL',
    metaTitle: 'Door Installation in Sarasota, FL | Brothers Remodelers',
    metaDescription: 'Door installation in Sarasota for impact entry, French, and sliding glass doors. Florida Product Approval, city or county permits. CGC1542451.',
    serviceType: 'Door installation',
    serviceName: 'Doors',
    defaultCity: 'Sarasota County',
    image: '/images/service-doors.webp',
    imageAlt: 'An exterior entry door on a Florida house',
    photo: '/images/patio-sliders.webp',
    photoAlt: 'Sliding glass doors opening toward a patio',
    crumbs: [
        { label: 'Doors', to: '/services/doors' },
        { label: 'Sarasota' },
    ],
    hero: '',
    byline,
    bylineNote: '',
    answerHeading: 'Who installs doors in Sarasota?',
    answer: 'Brothers Remodelers installs doors in Sarasota under CGC1542451: impact entry doors, French doors, and impact sliding glass doors. Each unit needs a Florida Product Approval for that opening. Fiberglass, aluminum, and steel behave differently in salt air. The City of Sarasota and Sarasota County are different permit desks. The written proposal after the openings are measured is the price.',
    stats: [
        { num: 'FL#', label: 'Florida Product Approval matched to the design pressure' },
        { num: 'Outside HVHZ', label: 'Sarasota is not Miami-Dade or Broward' },
        { num: 'Two desks', label: 'City of Sarasota or Sarasota County, from the parcel' },
        { num: 'CGC1542451', label: 'Florida certified general contractor' },
    ],
    sections: [
        {
            h2: 'Impact openings on a coast that is not the HVHZ',
            blocks: [
                { p: ['The parent service is ', { t: 'doors', to: '/services/doors/' }, '. A multi-panel patio opening is ', { t: 'impact sliding glass doors', to: '/services/doors/impact-sliding-glass-doors/' }, '. Most Sarasota houses we work on sit in a wind-borne debris region under the Florida Building Code. Glazed openings there are impact-rated or protected by an approved covering. The High Velocity Hurricane Zone is Miami-Dade and Broward. Sarasota County is outside that zone. A Miami-Dade Notice of Acceptance can still appear on a product file. The approval that has to match this address is the one the ', { t: 'Florida Building Commission', href: FBC }, ' product-approval path accepts for the design pressure on this wall.'] },
                { p: 'An entry door, a French pair, and a sliding glass door are different tests even when the brochure uses the same wind speed. The proposal lists the product approval number, the design pressure, the size, and the handing. A door that was tested at one size is not approved at a larger size because the glass looks the same. The opening is measured, including the buck, the sill, and whether the wall is block or frame.' },
                { p: ['Windstorm mitigation paperwork, when an insurer asks for it, follows ', { t: 'section 627.0629', href: WIND }, '. The form is only as good as the product that was installed and the way it was anchored. We leave the approval label where an inspector and a later buyer can find it. A brochure wind speed is not the approval.'] },
            ],
        },
        {
            h2: 'Fiberglass, aluminum, and steel in salt air',
            blocks: [
                { p: 'Fiberglass entry doors are the usual coastal choice because the skin does not rust the way a steel door does at a cut edge and at the bottom rail. Steel can still be the right door inland, or where the specification and the finish system are maintained. Aluminum sliding and French frames are light and strong and they need the finish and the fasteners the approval lists, because salt air finds a bare cut. The proposal names the material. It does not treat the three as interchangeable at one price.' },
                { p: 'The sill pan, the end dams, and the flashing are how water leaves the opening instead of entering the wall. A door set on a flat buck with caulk as the only weather line leaks on the first driving rain off the Gulf. Shims are limited. A buck that has racked is repaired so the new frame is in plane. A twisted install binds and leaks, and the product approval assumes a square opening.' },
                { p: ['Addresses inside the City of Sarasota are permitted with the city at ', { t: 'sarasotafl.gov', href: SARASOTA_CITY }, '. Unincorporated Sarasota County, including much of the area around Palmer Ranch, is ', { t: 'Sarasota County', href: SARASOTA_CO }, '. Replacing the door is an alteration of the opening and is permitted under section 553.79. The code edition is the one in effect on the application date. The product approval and the installation instructions go with the permit. An association on Siesta Key, Bird Key, or Palmer Ranch can also require a style and color approval. That review is not the permit.'] },
                {
                    table: {
                        caption: 'Sarasota door types and what the proposal has to name',
                        columns: ['Opening', 'Common material', 'Approval', 'Detail that fails first'],
                        rows: [
                            ['Entry', 'Fiberglass on the coast, steel where it is specified', 'FL number for that size and pressure', 'Sill pan and a square buck'],
                            ['French pair', 'Aluminum or fiberglass, as approved', 'The pair, not a single-door file', 'Astragal, threshold, and meeting stile'],
                            ['Sliding glass', 'Aluminum frame, impact glass', 'Panel count and design pressure', 'Sill pan and end dams'],
                            ['Inland county house', 'The spec for that wall', 'Same FL number rule', 'Association color, if any'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'How a door price is written',
            blocks: [
                { p: 'Each opening is a line: size, material, glass, hardware, product approval number, and whether the buck is reused or rebuilt. A house with eight openings is not eight times a guess. Screens, multi-point locks, and a transom are their own lines when they exist. Brothers Remodelers installs the doors under CGC1542451. You can confirm the license on the DBPR record below.' },
                { p: 'Workmanship is warranted for two years. The manufacturer warranty and the product approval are in the closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. A whole-wall package of doors and windows is priced as the openings we measured. Interior passage doors that are not in a wind-borne debris wall are a different, simpler scope and are listed that way.' },
                { sources },
            ],
        },
        {
            h2: 'Measure, install, and a label you can find',
            blocks: [
                { p: 'We measure the masonry opening or the framed opening, the existing buck, and how far out of square the old door has racked. A door ordered to a brochure width will not fit a buck that has settled. Beyond what shims can do, the buck is replaced so the new frame is in plane. The threshold height is checked against the finished floor so the door is not a step the owner did not ask for, and so water at a slider still has a path out.' },
                { p: 'Hardware is specified with the door. A smart lock, a deadbolt, and the hinges have to fit the stile the approval used. Swapping a heavier pull after the fact can void the way the door was tested. If an owner wants different hardware, it is chosen before the order, from what the manufacturer allows on that approval.' },
                { p: 'French doors need a meeting stile that latches without a gap the wind can work. The astragal and the threshold are part of the tested assembly. We do not field-cut a pair down to fit and still call it the approved size. If the opening is smaller than the tested unit, we order the size that is approved, or we rebuild the opening and permit that change.' },
                { p: 'Sliders get a pan and end dams before the frame is set. The track is cleaned of stucco dust before the panels are adjusted. A panel that rolls hard was set out of plane or the track is dirty. We adjust before we leave. The owner gets the adjustment notes and the label location.' },
                { p: 'Paint and stucco around the new frame are patched back to a paintable edge. A full elevation repaint is the painting scope, not a hidden part of a door price, unless the proposal says the wall is coated. On a key house the association color can govern that patch. The sample is approved before the finish coat.' },
                { p: 'Permits are scheduled so the inspector can see the anchor pattern the instructions require. Covering the anchors with trim before inspection means taking the trim back off. The installation instructions stay on site. The code edition does not change mid-permit because a different door became available.' },
                { p: 'Closeout is the approval numbers, the installation instructions, and the warranty. Two years of workmanship covers the setting, the flashing, and the adjustment. The door skin and the glass follow the manufacturer. A later impact is an insurance event on the product that was approved, not a reason to substitute a different door quietly. The same door service covers the rest of the five counties. This page is Sarasota salt air, the two permit desks, and the product approval on each opening.' },
                { p: 'A Siesta Key entry and a Palmer Ranch slider can share a manufacturer and still be different lines. The key door is often a single fiberglass unit with an association color and a buck that has racked in the block. The Ranch slider is a wider opening, a pan, and a county permit. Ordering them as one "door package" price hides the buck repair and the panel count. Each opening keeps its own approval number. Interior passage doors, if the owner wants them in the same visit, are listed without a wind approval because they are not in the exterior wall. The inspector still needs the exterior anchors visible when the card says so.' },
            ],
        },
    ],
    quoteHeading: 'Get a Sarasota door price',
    quoteText: 'Tell us how many openings and whether they are entry, French, or sliders. We measure the bucks and send a line-item proposal with the product approval.',
    cta: 'Request a door estimate',
    faqs: [
        { q: 'Do you install doors in Sarasota?', a: 'Yes, under CGC1542451. Entry doors, French doors, and impact sliding glass doors are each a measured line with a product approval number.' },
        { q: 'What is a Florida Product Approval?', a: 'The state approval for that door at that size and design pressure. The Florida Building Commission path is the one that has to match this wall. A brochure wind speed is not the approval.' },
        { q: 'Is Sarasota in the High Velocity Hurricane Zone?', a: 'No. The HVHZ is Miami-Dade and Broward. Sarasota is outside it. Openings can still be in a wind-borne debris region, so impact protection still applies.' },
        { q: 'Fiberglass, aluminum, or steel?', a: 'Fiberglass is the usual coastal entry door because cut steel rusts in salt air. Aluminum is common on sliders and French doors. Steel can be right where the spec says so. The proposal names the material.' },
        { q: 'Can you install impact French doors?', a: 'Yes, when the pair has an approval for that size and pressure. The astragal and threshold are part of the tested assembly. The pair is not trimmed down and still called approved.' },
        { q: 'Are sliders on this page?', a: 'Yes. The impact sliding glass door page is the longer product note. This page is the Sarasota installation: city or county, salt air, and the measured opening.' },
        { q: 'City or county?', a: 'City of Sarasota at sarasotafl.gov if the parcel is inside the city. Sarasota County at scgov.net if it is unincorporated. Palmer Ranch is largely the county.' },
        { q: 'Does an HOA approve the door?', a: 'Often, on Siesta Key, Bird Key, and Palmer Ranch. That review is separate from the building permit. We wait for the style and color before the order when the association requires it.' },
        { q: 'Do you replace a rotten buck?', a: 'Yes. Shims only go so far. A racked buck is rebuilt so the new frame is in plane. The product approval assumes a square install.' },
        { q: 'What is a sill pan?', a: 'The pan and end dams under the threshold that give water a way out. Caulk alone on a flat buck is why a new door leaks in the first storm.' },
        { q: 'Which code edition applies?', a: 'The Florida Building Code edition in effect on the permit application date. The approval and the installation instructions go with the permit.' },
        { q: 'Do interior doors need a product approval?', a: 'Not when they are not in an exterior wind-borne debris opening. They are listed as a simpler scope. Exterior glazed doors are the approval conversation.' },
        { q: 'What warranty covers the install?', a: 'Two years on workmanship under CGC1542451. The door and the glass follow the manufacturer warranty in the closeout.' },
        { q: 'Can the doors be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval.' },
        { q: 'How do I verify the license?', a: 'On the Florida DBPR record for CGC1542451, linked on this page.' },
    ],
    related: [
        { label: 'Doors', to: '/services/doors/' },
        { label: 'Impact sliding glass doors', to: '/services/doors/impact-sliding-glass-doors/' },
        { label: 'Impact windows', to: '/services/windows/impact-windows/' },
        { label: 'Painters in Sarasota', to: '/services/painting/sarasota/' },
        { label: 'Window replacement cost', to: '/guides/window-replacement-cost-florida/' },
        { label: 'Stucco repair in Sarasota', to: '/services/stucco/sarasota/' },
    ],
};
