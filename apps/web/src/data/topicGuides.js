const CVV = 'https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/';
const CVV_METHOD = 'https://www.jlconline.com/cost-vs-value/2025/methodology/';
const CVV_MEANING = 'https://www.jlconline.com/cost-vs-value/2025/what-the-numbers-mean/';
const STATUTE = 'https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0700-0799/0713/Sections/0713.135.html';
const DATE = '2026-12-01';

const byline = 'By Brothers Remodelers · Updated December 2026 · Florida CGC1542451';
const bylineNote = 'Dollar figures on this page are the 2025 Cost vs. Value Report\'s Sarasota, Florida market, published by the Journal of Light Construction. Each figure is that report\'s price for one defined project. It is not a bid for your house. Your price is the line-item proposal after a visit.';

const sources = [
    { href: CVV, label: '2025 Cost vs. Value Report, Sarasota, Florida market, Journal of Light Construction' },
    { href: CVV_METHOD, label: '2025 Cost vs. Value methodology, Journal of Light Construction' },
    { href: CVV_MEANING, label: 'What the Cost vs. Value numbers mean, Journal of Light Construction' },
    { href: STATUTE, label: 'Florida Statutes § 713.135, notice of commencement' },
];

export const guidePages = [
    {
        path: '/guides/kitchen-remodel-cost/',
        kind: 'guide',
        date: DATE,
        h1: 'Kitchen Remodel Cost in Tampa Bay',
        metaTitle: 'Kitchen Remodel Cost in Tampa Bay | Brothers Remodelers',
        metaDescription: 'The 2025 Cost vs. Value Sarasota market prices a minor kitchen at $28,579 and a major one at $81,115. Your proposal is written. License CGC1542451.',
        serviceType: 'Kitchen remodeling',
        serviceName: 'Kitchen remodeling',
        defaultCity: 'Hillsborough County',
        image: '/images/kitchen.webp',
        imageAlt: 'Remodeled kitchen with light cabinets',
        photo: '/images/project-kitchen-island.webp',
        photoAlt: 'Kitchen island in a remodeled Tampa Bay kitchen',
        crumbs: [
            { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
            { label: 'Kitchen remodel cost' },
        ],
        hero: 'National averages for three defined kitchen projects, and the Florida conditions that move a Tampa Bay price off those averages.',
        byline,
        bylineNote,
        answerHeading: 'How much does a kitchen remodel cost?',
        answer: 'In the 2025 Cost vs. Value Report, the Sarasota, Florida market prices a minor kitchen remodel at $28,579, a midrange major kitchen remodel at $81,115, and an upscale major kitchen remodel at $161,192. Sarasota is the Gulf Coast market that report publishes inside the counties we serve. Those three figures are fixed specifications, not a quote for a house in Tampa, Venice, St. Petersburg, or Bradenton. On a slab house here, moving the sink, opening a block wall, or replacing exterior openings moves the price off that specification.',
        stats: [
            { num: '$28,579', label: 'Minor kitchen, Sarasota market, 2025' },
            { num: '$81,115', label: 'Major midrange kitchen, Sarasota market, 2025' },
            { num: '$161,192', label: 'Upscale major kitchen, Sarasota market, 2025' },
            { num: 'CGC1542451', label: 'Florida certified general contractor' },
        ],
        sections: [
            {
                h2: 'What is the average cost of a kitchen remodel?',
                blocks: [
                    { p: 'The average depends on which project you mean. The Cost vs. Value Report prices three kitchens, each about 200 square feet, and the gap between them is the scope.' },
                    {
                        table: {
                            caption: '2025 Sarasota, Florida kitchen remodel costs from the Cost vs. Value Report',
                            columns: ['Project', 'Sarasota job cost', 'Cost recouped', 'What that project includes'],
                            rows: [
                                ['Minor kitchen, midrange', '$28,579', '104.4%', 'Boxes along 30 linear feet stay. New Shaker fronts and hardware, a new range and refrigerator, a midpriced sink and faucet, new laminate counters, paint, and new resilient flooring.'],
                                ['Major kitchen, midrange', '$81,115', '49.7%', 'A new layout with 30 linear feet of semi-custom wood cabinets, a 3-by-5-foot island, laminate counters, a double-tub sink, range, ventilation, microwave, dishwasher, disposal, lighting, flooring, and paint.'],
                                ['Major kitchen, upscale', '$161,192', '35.6%', 'Custom cabinets, stone counters, a tile backsplash, an undermount sink, a built-in refrigerator, a commercial-style cooktop and hood, a wall oven, a microwave, and wood-look flooring.'],
                            ],
                        },
                    },
                    { p: ['The minor project is closer to ', { t: 'cabinet refacing', to: '/services/cabinet-refacing/' }, ' plus new appliances and counters than to a gutted kitchen. The major projects replace the cabinet run. In the Sarasota market the minor kitchen is the only one of the three that the report shows recouping more than its cost, at 104.4 percent. The report\'s own note is that a defined project is not a prediction for one address.'] },
                ],
            },
            {
                h2: 'What is the kitchen renovation cost in Tampa Bay?',
                blocks: [
                    { p: 'The Sarasota table is a benchmark for one defined kitchen, not a Tampa Bay price list. A kitchen in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota is then priced from the house. The same cabinet specification costs more when the sink moves, because most of these homes are on a concrete slab and the drain is in that slab.' },
                    { p: ['Keeping the sink, the refrigerator, and the range on their current centers is the decision that holds a ', { t: 'kitchen remodel', to: '/services/kitchen-remodeling/' }, ' closer to the minor-project idea. Moving any of them adds plumbing or a new circuit, and that work is permitted. An island with a sink is new plumbing. An island that is only cabinets and a top is not.'] },
                    { p: 'Wind-rated windows and exterior doors come into the kitchen price only when those openings are part of the job. Flood-zone homes can face the substantial-improvement rule on a large renovation. Check that before the cabinet order, using the FEMA guide linked below. Permit fees are the city\'s or the county\'s, and they are named in the proposal rather than buried in a cabinet allowance.' },
                ],
            },
            {
                h2: 'What drives a kitchen remodel price in Florida?',
                blocks: [
                    { ul: [
                        'Whether the cabinet boxes stay or the whole run is replaced.',
                        'Whether the sink, dishwasher, or range move. A move through the slab is demolition, new pipe, and a patch.',
                        'Counter material. Laminate is the surface in the report\'s midrange projects. Stone is specified in the upscale project and is an allowance until you choose it.',
                        'Appliances. The report\'s packages include specific appliances. A different package changes the number.',
                        'Block walls. Opening a concrete-block wall for a wider kitchen needs an engineered lintel.',
                        'The permit path. Inside a city, the city reviews it. In unincorporated Hillsborough, Pinellas, Pasco, Manatee, or Sarasota, the county does.',
                    ] },
                    { p: ['When the direct contract is greater than $5,000, a notice of commencement has to be recorded and a copy filed with the building department before the first inspection (', { t: 'Fla. Stat. § 713.135', href: STATUTE }, '). You sign it. We record it and file the copy.'] },
                ],
            },
            {
                h2: 'How Brothers Remodelers prices a kitchen',
                blocks: [
                    { p: 'We measure the room, mark what stays and what moves, and send a line-item written proposal. Allowances cover finishes you have not chosen. A change is a written change order before the work. The workmanship warranty is two years, plus the manufacturer warranties on the products that are installed. License CGC1542451.' },
                    { p: ['Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. Read the ', { t: 'financing page', to: '/financing/' }, ' for how that is offered, and the ', { t: 'Tampa Bay cost guide', to: '/guides/remodeling-cost-tampa-bay/' }, ' for the rest of what moves a remodel price.'] },
                ],
            },
            {
                h2: 'Sources for the kitchen figures',
                blocks: [{ sources }],
            },
        ],
        quoteHeading: 'Get a kitchen price for your house',
        quoteText: 'The Sarasota market figures above are a map for one defined kitchen, not your number. Tell us the city and whether the layout stays. We will visit and send a line-item proposal.',
        cta: 'Request a kitchen estimate',
        faqs: [
            { q: 'How much does a kitchen remodel cost?', a: '$28,579, $81,115, and $161,192. Those are the 2025 Sarasota, Florida market figures in the Cost vs. Value Report for a minor kitchen, a midrange major kitchen, and an upscale major kitchen. A house in our five counties is priced from its own layout after a visit.' },
            { q: 'What is the average cost of a kitchen remodel?', a: 'There is no single average. The same report\'s Sarasota minor project, which keeps the cabinet boxes, is $28,579. Its Sarasota midrange major project, which replaces the cabinets and adds an island, is $81,115.' },
            { q: 'Does cabinet refacing cost the same as a kitchen remodel?', a: 'No. Refacing replaces doors and drawer fronts on boxes that stay. The report\'s $28,579 Sarasota minor kitchen also includes appliances, counters, a sink, paint, and flooring. Refacing alone is a smaller scope and is priced from the boxes we measure.' },
            { q: 'Why do Tampa kitchens cost more when the sink moves?', a: 'Most Tampa Bay houses are on a concrete slab. Moving the sink means cutting that slab, rerouting the drain, and patching it. Leaving the sink on its current center avoids that work.' },
            { q: 'Do I need a permit for a kitchen remodel in Florida?', a: 'Yes, when the work changes plumbing, electrical, gas, or walls. A door-and-counter refresh that leaves the pipes and the structure alone often does not. The proposal says which one the job is.' },
            { q: 'Who files the kitchen permit?', a: 'Brothers Remodelers files it. Inside city limits the city is the reviewer. In unincorporated areas the county is the reviewer. We name the desk for the address before the cabinet order.' },
            { q: 'Is the Cost vs. Value number a quote from Brothers Remodelers?', a: 'No. Those figures are the Journal of Light Construction report\'s Sarasota market costs for defined projects. Our price is a written line-item proposal for your house, under license CGC1542451.' },
            { q: 'What warranty covers the kitchen?', a: 'A two-year workmanship warranty, plus the manufacturer warranties on the installed products. Both are in the closeout package.' },
        ],
        related: [
            { label: 'Kitchen remodeling', to: '/services/kitchen-remodeling/' },
            { label: 'Cabinet refacing', to: '/services/cabinet-refacing/' },
            { label: 'Kitchen remodeling in Venice, FL', to: '/services/kitchen-remodeling/venice/' },
            { label: 'Bathroom remodel cost', to: '/guides/bathroom-remodel-cost/' },
            { label: 'What affects remodeling costs', to: '/guides/remodeling-cost-tampa-bay/' },
            { label: 'Remodeling permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
        ],
        extraSources: sources,
    },
    {
        path: '/guides/bathroom-remodel-cost/',
        kind: 'guide',
        date: DATE,
        h1: 'Bathroom Remodel Cost in Tampa Bay',
        metaTitle: 'Bathroom Remodel Cost in Tampa, FL | Brothers Remodelers',
        metaDescription: 'The 2025 Cost vs. Value Sarasota market prices a midrange bath at $26,113 and an upscale bath at $80,449. Your proposal is written. License CGC1542451.',
        serviceType: 'Bathroom remodeling',
        serviceName: 'Bathroom remodeling',
        defaultCity: 'Hillsborough County',
        image: '/images/service-bathroom.webp',
        imageAlt: 'Remodeled bathroom',
        photo: '/images/project-bath.webp',
        photoAlt: 'Freestanding soaking tub and a vanity in a bright bathroom',
        crumbs: [
            { label: 'Remodeling costs', to: '/guides/remodeling-cost-tampa-bay' },
            { label: 'Bathroom remodel cost' },
        ],
        hero: 'National averages for three defined bathroom projects, and what changes the number in a Tampa slab house.',
        byline,
        bylineNote,
        answerHeading: 'How much does a bathroom remodel cost?',
        answer: 'In the 2025 Cost vs. Value Report, the Sarasota, Florida market prices a midrange bathroom remodel at $26,113, a universal-design bathroom remodel at $41,630, and an upscale bathroom remodel at $80,449. Those are three specified rooms in the only Gulf Coast market that report publishes inside our counties. A bathroom in Tampa, St. Petersburg, or Venice then depends on whether the drains stay, how the shower is waterproofed, and which tile and glass you choose.',
        stats: [
            { num: '$26,113', label: 'Midrange bath, Sarasota market, 2025' },
            { num: '$41,630', label: 'Universal-design bath, Sarasota market, 2025' },
            { num: '$80,449', label: 'Upscale bath, Sarasota market, 2025' },
            { num: '2 years', label: 'Workmanship warranty' },
        ],
        sections: [
            {
                h2: 'What is the average bathroom remodel cost?',
                blocks: [
                    { p: 'Use the project, not a single average. The Cost vs. Value Report prices a modest hall-bath update, a wheelchair-accessible update of that same small room, and an expanded primary bath. The three are not interchangeable.' },
                    {
                        table: {
                            caption: '2025 Sarasota, Florida bathroom remodel costs from the Cost vs. Value Report',
                            columns: ['Project', 'Sarasota job cost', 'Cost recouped', 'What that project includes'],
                            rows: [
                                ['Bath remodel, midrange', '$26,113', '73.8%', 'A 5-by-7-foot bathroom. Ceramic tile floor, a 30-by-60-inch tub with a ceramic tile surround, a new toilet, a solid-surface vanity top with an integral sink, and a recessed medicine cabinet.'],
                                ['Bath remodel, universal design', '$41,630', '56.2%', 'A wheelchair-accessible update of a 5-by-7-foot bathroom, including a zero-threshold shower. The report states the rest of the specification with the project.'],
                                ['Bath remodel, upscale', '$80,449', '38.2%', 'Expands a 35-square-foot bathroom to about 100 square feet. Large tile, in-floor heat, a neo-angle shower with frameless glass, a freestanding tub, and a custom double vanity with a stone top.'],
                            ],
                        },
                    },
                    { p: 'The midrange project still has a tub. A tub-to-shower conversion is a different scope, because the pan, the valve, and the waterproofing change. The universal-design project is the report\'s accessible room, with a zero-threshold shower, and it is $41,630 in the Sarasota market.' },
                ],
            },
            {
                h2: 'What does a bathroom remodel cost in Tampa, FL?',
                blocks: [
                    { p: 'The Florida Gulf Coast market in that report is Sarasota. South Tampa block houses, Seminole Heights bungalows, and New Tampa primaries fail in different places, so the Tampa price is the line-item proposal after the visit. The Sarasota figures are the benchmark, and the visit is still the price.' },
                    { p: ['A hall bath that keeps the toilet, the lavatory, and the tub or shower on their existing centers stays closer to a fixture-and-finish project. A ', { t: 'tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' }, ' that recesses the slab for a linear drain is more work, and it needs a plumbing permit. A primary bath that relocates the shower means saw-cutting the slab.'] },
                    { p: ['Addresses inside the City of Tampa are permitted through Accela Citizen Access. A Tampa mailing address in Carrollwood, Town \'n\' Country, Westchase, or Lake Magdalene is often unincorporated Hillsborough County, and that permit is not a city permit. The parcel decides. Read the ', { t: 'permits guide', to: '/guides/remodeling-permits-tampa-bay-sarasota/' }, ' before you budget the review time.'] },
                ],
            },
            {
                h2: 'What changes the price of a bathroom remodel?',
                blocks: [
                    { ul: [
                        'Plumbing that stays put versus plumbing that moves through the slab.',
                        'The waterproofing. A shower is a membrane and a slope, inspected before tile. That assembly is in the price, not an extra discovered at tile day.',
                        'Tile, glass, and the vanity. A stock vanity and a framed enclosure are a different allowance from stone and frameless glass.',
                        'A curbless or zero-entry shower. The floor has to accept the slope. If it cannot, the design changes before anyone orders glass.',
                        'A walk-in tub. The unit, the door swing, and the supply and drain locations are their own line.',
                        'What is behind the old tile. Rot or a failed pan is priced in writing when it is opened, before the repair continues.',
                    ] },
                    { p: ['On a permitted job over $5,000, Florida requires the notice of commencement copy before the first inspection (', { t: 'Fla. Stat. § 713.135', href: STATUTE }, '). Full bathroom rebuilds on our ', { t: 'bathroom remodeling', to: '/services/bathroom-remodeling/' }, ' page are the wider service this cost sits inside.'] },
                ],
            },
            {
                h2: 'How to read a bathroom proposal',
                blocks: [
                    { p: 'Compare the same scope. One bid may include the membrane, the permit, and a realistic tile allowance. Another may leave them out and look cheaper. Ask where the drains stay. Ask who files the permit. Ask for the two-year workmanship warranty in the closeout, under license CGC1542451.' },
                    { p: ['The ', { t: 'kitchen remodel cost guide', to: '/guides/kitchen-remodel-cost/' }, ' uses the same Sarasota market report for kitchens. The ', { t: 'Tampa Bay cost guide', to: '/guides/remodeling-cost-tampa-bay/' }, ' covers slab plumbing, block walls, wind, and flood zones for the whole house.'] },
                ],
            },
            {
                h2: 'Sources for the bathroom figures',
                blocks: [{ sources }],
            },
        ],
        quoteHeading: 'Get a bathroom price for your house',
        quoteText: 'Bring the room you have: tub or shower, and whether anyone in the house needs a low step. We measure, then send the line-item proposal.',
        cta: 'Request a bathroom estimate',
        faqs: [
            { q: 'How much does it cost to remodel a bathroom?', a: '$26,113 for the report\'s Sarasota midrange 5-by-7-foot bath, $41,630 for its universal-design bath, and $80,449 for its upscale expanded bath. Those are 2025 Sarasota market figures. Your bathroom is priced after we see the drains and the floor.' },
            { q: 'What is the average bathroom remodel cost?', a: 'The Cost vs. Value Report\'s Sarasota midrange bathroom, which keeps a tub, is $26,113. That is the closest figure to a straightforward hall-bath update. It is not the price of a curbless primary shower.' },
            { q: 'What is a bathroom remodel cost in Tampa, FL?', a: 'The report\'s Florida figure for a defined bath is the Sarasota market, not a Tampa flat price. City of Tampa permits go through Accela. Many Tampa mailing addresses outside the city limits are Hillsborough County permits. The proposal names which one, and it is the price.' },
            { q: 'Does a tub-to-shower conversion cost the same as a new tub?', a: 'No. The report\'s midrange bath still installs a tub. Taking the tub out and building a waterproofed shower is a different scope, with its own pan, valve, and inspection.' },
            { q: 'Why isn\'t there one Tampa bathroom price?', a: 'A Seminole Heights hall bath and a Davis Islands primary suite are different rooms. The Sarasota market figures are the Florida benchmark in the report. The visit produces your number.' },
            { q: 'Do I need a permit to remodel a bathroom in Tampa?', a: 'Yes, when plumbing, electrical, or walls change. A new valve, a fan vented outdoors, or a new pan is that kind of work. We file the permit and book the inspections.' },
            { q: 'Are the Cost vs. Value figures your quote?', a: 'No. The Journal of Light Construction publishes them for defined projects in the Sarasota market. Brothers Remodelers quotes the bathroom in front of us, in writing, under CGC1542451.' },
            { q: 'What warranty comes with the bathroom?', a: 'Two years on workmanship, and the manufacturer warranties on the fixtures, tile, and glass that are installed. You receive them at closeout.' },
        ],
        related: [
            { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
            { label: 'Tub to shower conversion', to: '/services/bathroom-remodeling/tub-to-shower-conversion/' },
            { label: 'Walk-in showers', to: '/services/bathroom-remodeling/walk-in-showers/' },
            { label: 'Walk-in tubs', to: '/services/bathroom-remodeling/walk-in-tubs/' },
            { label: 'Bathroom remodeling in Venice, FL', to: '/services/bathroom-remodeling/venice/' },
            { label: 'Kitchen remodel cost', to: '/guides/kitchen-remodel-cost/' },
        ],
        extraSources: sources,
    },
];
