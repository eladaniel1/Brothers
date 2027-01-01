import { HILLS_EXEMPT } from '../batch10/sources.js';
import { DBPR, byline } from '../batch5/sources.js';
import { CHECKED, HB803_SUMMARY, PINELLAS_7500, S553_79_2026, SARASOTA_7500 } from './sources.js';

const sources = [
    { href: S553_79_2026, label: 'Florida Statutes section 553.79 (2026), paragraph (1)(g)' },
    { href: HB803_SUMMARY, label: 'Florida Senate, bill summary for HB 803 (2026)' },
    { href: HILLS_EXEMPT, label: 'Hillsborough County, work exempt from permits' },
    { href: PINELLAS_7500, label: 'Pinellas County, permit exemptions for work under $7,500' },
    { href: SARASOTA_7500, label: 'Sarasota County building bulletin on the exemption (June 10, 2026)' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const permitExemptionPage = {
    path: '/guides/florida-7500-permit-exemption/',
    kind: 'guide',
    date: CHECKED,
    h1: 'Florida’s $7,500 Permit Exemption: What It Covers',
    metaTitle: 'Florida $7,500 Permit Exemption (HB 803): What It Covers',
    metaDescription: 'Since July 2026, some house work under $7,500 needs no permit in Florida. See what is left out, how to ask, and how Tampa Bay and Sarasota counties differ.',
    serviceType: 'General contracting',
    serviceName: 'Remodeling and permits',
    defaultCity: 'Hillsborough County',
    image: '/images/garage-section.webp',
    imageAlt: 'White house with board siding and a wide garage door',
    photo: '/images/plans-table.webp',
    photoAlt: 'Hands drawing house plans at a table',
    crumbs: [
        { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
        { label: '$7,500 permit exemption' },
    ],
    hero: 'What the 2026 law lets you do without a permit, what it leaves out, and why the same job gets a different answer across a county line.',
    byline,
    bylineNote: 'This is general information from the statute and the county pages linked below, not legal advice. The building department for your address makes the decision.',
    answerHeading: 'What work under $7,500 is exempt from a permit in Florida?',
    answer: 'Since July 1, 2026, work on a single-family house valued under $7,500 can be done without a permit if it involves no electrical, plumbing, structural, mechanical or gas work and the property is not in a flood hazard area. It is not automatic. You or your contractor must send the building department a written request first, with the contract or other proof of the price.',
    stats: [
        { num: '$7,500', label: 'The whole job must be valued under this' },
        { num: 'July 1, 2026', label: 'The date the exemption took effect' },
        { num: '5 trades', label: 'Electrical, plumbing, structural, mechanical and gas work are all left out' },
    ],
    sections: [
        {
            h2: 'The four tests',
            blocks: [
                { p: ['The rule is paragraph (1)(g) of ', { t: 'section 553.79', href: S553_79_2026 }, ', added by House Bill 803. Your job has to pass every one of these.'] },
                {
                    table: {
                        caption: 'Who and what qualifies under section 553.79(1)(g)',
                        columns: ['Test', 'Passes', 'Fails'],
                        rows: [
                            ['The home', 'A single-family house, with the owner or the owner’s contractor asking', 'A condominium building or a commercial property'],
                            ['The value', 'Under $7,500 for the whole job', '$7,500 or more, or a larger job split into smaller ones'],
                            ['The work', 'Nothing electrical, plumbing, structural, mechanical or gas', 'Any one of those five'],
                            ['The location', 'Outside a flood hazard area', 'In a flood hazard area'],
                        ],
                    },
                },
                { p: 'The location test removes many houses near the coast. Check your flood zone before you plan around the exemption.' },
            ],
        },
        {
            h2: 'Your county may read it differently',
            blocks: [
                { p: 'The law does not say whether a window or a door counts as structural work. The counties here have answered that in different ways.' },
                {
                    table: {
                        caption: 'How local building departments describe the exemption, checked January 1, 2027',
                        columns: ['Department', 'Examples it gives', 'How you ask'],
                        rows: [
                            ['Hillsborough County', 'Siding, soffit, exterior window and door replacement, and non-structural roof work may qualify', 'Apply through HillsGovHub with the contract'],
                            ['Pinellas County, unincorporated', 'Doors, garage doors, siding, soffit and fascia, stucco and roofs. Windows are not among its examples', 'Written request and signed contract, approved before work starts'],
                            ['Sarasota County', 'Exterior windows and doors do not qualify, because the county treats them as structural', 'RES-EXEMPT record in Accela'],
                        ],
                    },
                },
                { p: ['These are from the ', { t: 'Hillsborough', href: HILLS_EXEMPT }, ', ', { t: 'Pinellas', href: PINELLAS_7500 }, ' and ', { t: 'Sarasota County', href: SARASOTA_7500 }, ' pages. We did not find a page with this much detail for the City of Tampa, Pasco County or Manatee County, so call before you rely on it there. Cities have their own building departments. Our ', { t: 'permits guide', to: '/guides/remodeling-permits-tampa-bay-sarasota/' }, ' shows how to tell whose rules apply to your address.'] },
            ],
        },
        {
            h2: 'Common jobs, and where they land',
            blocks: [
                {
                    table: {
                        caption: 'Typical home projects under the exemption',
                        columns: ['Job', 'Can the exemption apply?'],
                        rows: [
                            ['Patching or recoating stucco', 'Often, if the wall behind it is sound and the price is under the limit'],
                            ['Replacing siding or soffit panels', 'Often, on the same conditions'],
                            ['New garage door', 'Pinellas County lists it. Ask elsewhere, and a new opener circuit is electrical work'],
                            ['One or two replacement windows', 'Hillsborough County says it may. Sarasota County says no'],
                            ['Bathroom or kitchen remodel', 'Not if it touches pipes, wiring, a fan or a wall that carries load'],
                            ['Water heater or air conditioner', 'No. Those are plumbing, electrical or mechanical work'],
                            ['Removing a wall', 'Not if it is structural. Ask first even when you think it is not'],
                        ],
                    },
                },
                { p: ['Paint, tile, floor coverings and cabinets were already exempt in many places, whatever they cost. Hillsborough County’s list says so directly. Those jobs do not need the new rule. For bathrooms, see ', { t: 'which bathroom jobs need a permit', to: '/guides/bathroom-remodel-permit-florida/' }, '.'] },
            ],
        },
        {
            h2: 'How to ask for it',
            blocks: [
                { p: 'Find out which department covers the address. Then send a written request with the contract, or another document that shows what the work is and what it costs. Labor and materials both belong in the price.' },
                { p: 'Wait for the answer. Pinellas County says the exemption has to be approved before work starts and kept at the house, and that missing paperwork can lead to a stop work order.' },
                { p: 'If the price grows past the limit, or the crew finds rotten framing or bad wiring, the job no longer fits. Stop and apply for the permit then.' },
            ],
        },
        {
            h2: 'What you give up without a permit',
            blocks: [
                { p: 'The building code still applies. What goes away is the inspector. Pinellas County says it does not inspect exempt work, and the statute says the local government owes you no legal duty for it. You and your contractor carry that.' },
                { p: 'For windows, doors and garage doors, we think a permit is often worth having even where you could skip it. The product still has to match the wind pressure at your address, and a passed inspection is useful proof for an insurer or a buyer later.' },
                { p: 'If you do use the exemption, keep the approval, the contract, photos of the work and the product approval numbers together.' },
                { p: 'The exemption does not change who may do the work. A job that needs a licensed contractor still needs one. Your homeowners association can also still review the exterior, although the same bill says it may not demand a building permit before it does.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Not sure if your job qualifies?',
    quoteText: 'Send us the address and what you want done. We tell you which department covers it and whether the proposal should include a permit.',
    cta: 'Ask about your project',
    faqs: [
        { q: 'Do I still have to tell the building department?', a: 'Yes. The law requires a written request with the contract or other proof of the work and its value. Starting without one means you do not have the exemption.' },
        { q: 'Does the $7,500 include materials?', a: 'Plan on it. The law looks at the value of the work, and Sarasota County describes it as the full scope of the project.' },
        { q: 'Can I split a bigger job into two small ones?', a: 'No. The statute says a project may not be divided to get under the limit.' },
        { q: 'Does it apply to condos and townhouses?', a: 'The law covers an owner of a single-family dwelling. A unit in a condominium building does not fit that. For a townhouse, ask your building department.' },
        { q: 'Can I replace windows without a permit in Florida now?', a: 'It depends on the county. Hillsborough County lists window replacement as work that may qualify. Sarasota County treats windows as structural, so they still need a permit there.' },
        { q: 'Is my house in a flood hazard area?', a: 'Search your address on the FEMA flood map. Zones that start with A or V are special flood hazard areas, and the exemption does not apply there.' },
    ],
    related: [
        { label: 'Permits by city and county', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
        { label: 'Bathroom remodel permits', to: '/guides/bathroom-remodel-permit-florida/' },
        { label: 'FEMA 50% rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Stucco repair cost', to: '/guides/stucco-repair-cost-florida/' },
        { label: 'Garage doors', to: '/services/garage-doors/' },
        { label: 'General contracting', to: '/services/general-contracting/' },
    ],
};
