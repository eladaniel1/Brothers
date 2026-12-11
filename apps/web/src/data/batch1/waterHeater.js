import {
    BRADENTON, CLEARWATER, DATE, DBPR, ESTAR_CRIT, ESTAR_HP, ESTAR_UEF, FBC_REPORT,
    FEMA_MSC, HILLS, ICC_WH, MANATEE, PASCO, S553, byline,
} from './sources.js';

const ICC_PLUMBING = 'https://codes.iccsafe.org/content/FLPC2026V1.0/chapter-5-water-heaters';

const sources = [
    { href: ESTAR_UEF, label: 'ENERGY STAR, Uniform Energy Factor explained (April 29, 2024)' },
    { href: ESTAR_HP, label: 'ENERGY STAR, Is a heat pump water heater right for your home' },
    { href: ESTAR_CRIT, label: 'ENERGY STAR, residential water heater key product criteria' },
    { href: ICC_WH, label: '2026 Florida Building Code, Residential, Ninth Edition, Chapter 28' },
    { href: ICC_PLUMBING, label: '2026 Florida Building Code, Plumbing, Ninth Edition, Chapter 5' },
    { href: S553, label: 'Florida Statutes § 553.73' },
    { href: FBC_REPORT, label: 'Florida Building Commission annual report, FY 2025–2026' },
    { href: FEMA_MSC, label: 'FEMA Flood Map Service Center' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: PASCO, label: 'Pasco County' },
    { href: MANATEE, label: 'Manatee County' },
    { href: CLEARWATER, label: 'City of Clearwater' },
    { href: BRADENTON, label: 'City of Bradenton' },
];

export const waterHeaterPage = {
    path: '/guides/water-heater-replacement-cost-florida/',
    kind: 'guide',
    date: DATE,
    h1: 'Water Heater Replacement Cost in Tampa Bay & Sarasota (Florida Pricing)',
    metaTitle: 'Water Heater Replacement Cost in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Water heater replacement cost in Tampa Bay and Sarasota: tank, heat pump, or tankless, plus pan, relief valve, garage, and flood rules. Written bid. CGC1542451.',
    serviceType: 'Water heater replacement',
    serviceName: 'Plumbing',
    defaultCity: 'Pinellas County',
    image: '/images/stock/water-heater-laundry.webp',
    imageAlt: 'Storage water heater in a laundry closet next to a washing machine and supply piping',
    photo: '/images/plumbing-valve.webp',
    photoAlt: 'Close view of a brass valve being turned on a water heater supply line',
    crumbs: [
        { label: 'Plumbing', to: '/services/plumbing' },
        { label: 'Water heater replacement cost' },
    ],
    hero: 'The whole replacement: tank, heat-pump, or tankless, and the Florida rules for the pan, the relief valve, the garage, and a flood-zone house.',
    byline,
    bylineNote: 'Efficiency numbers on this page are ENERGY STAR descriptions of the Uniform Energy Factor rating. They are not a price list. Brothers Remodelers does not publish a flat replacement price by gallon size. A licensed plumbing specialty trade partner prices the heater that fits the closet, the fuel, and the code edition on the permit.',
    answerHeading: 'How much does it cost to replace a water heater in Tampa Bay?',
    answer: 'Replacement cost follows the type of heater and the code work around it, not a single gallon-size chart. A like-for-like tank in the same garage spot is the smaller project. A heat-pump tank needs room air and usually a 240-volt circuit. A tankless unit is a different machine, with its own gas or electric upgrade, and that deep dive is on a separate page. In Hillsborough, Pinellas, Pasco, Manatee, and Sarasota the heater is installed by a licensed plumbing specialty trade partner. Brothers Remodelers coordinates the permit and the schedule under Florida license CGC1542451. The number you compare is the line-item proposal.',
    stats: [
        { num: '0.63–0.95', label: 'Uniform Energy Factor range ENERGY STAR gives for most traditional heaters' },
        { num: '3.3–4.1', label: 'Typical UEF range ENERGY STAR cites for certified heat-pump heaters' },
        { num: '18 in.', label: 'Garage ignition-source height in the 9th Edition residential code, unless the unit is listed otherwise' },
        { num: '2 years', label: 'Workmanship warranty on the installation' },
    ],
    sections: [
        {
            h2: 'Tank, heat pump, or tankless: pick the machine first',
            blocks: [
                { p: 'Homeowners call and ask for a replacement price before they have picked the machine. The three common machines do not share a price, a circuit, or a closet.' },
                {
                    table: {
                        caption: 'Water heater types for a Tampa Bay or Sarasota replacement',
                        columns: ['Type', 'What it is good at', 'What the house has to provide', 'Where the rest of the detail lives'],
                        rows: [
                            ['Storage tank, gas or electric', 'A straight swap when the closet, the fuel, and the vent still work', 'The same footprint, a working vent or circuit, and a plan for the pan and relief valve', 'This page'],
                            ['Heat-pump storage (hybrid)', 'Much higher rated efficiency by moving heat from room air into the tank', 'Space to breathe, a condensate drain, and usually a 240-volt circuit', 'This page'],
                            ['Tankless, gas or electric', 'Hot water on demand, no stored tank', 'Gas-line or panel capacity, plus a vent path on gas models', 'The tankless cost guide'],
                        ],
                    },
                },
                { p: ['Gas versus electric tankless sizing, warm Gulf inlet water, and the outage question are written on the ', { t: 'tankless water heater cost guide', to: '/guides/tankless-water-heater-cost-florida/' }, '. Read that page if you already know you do not want a tank. Stay here if you are still choosing, or if the old unit is a tank and you want another tank or a heat pump. The coordinating service is ', { t: 'plumbing', to: '/services/plumbing/' }, '.'] },
            ],
        },
        {
            h2: 'How to read efficiency without treating it as a bid',
            blocks: [
                { p: ['Uniform Energy Factor is the Department of Energy metric ENERGY STAR uses to compare water heaters. A higher number means more of the energy goes into hot water. ENERGY STAR wrote on April 29, 2024 that most traditional water heaters fall around 0.63 to 0.95, and that certified heat-pump water heaters are often around 3.3 to 4.1 because they move heat instead of only making it. Compare numbers inside the same usage bin. A small heater and a large one are not graded on one ladder. The article is ', { t: 'What is Uniform Energy Factor', href: ESTAR_UEF }, '.'] },
                { p: ['ENERGY STAR certification for an integrated heat-pump water heater asks for a Uniform Energy Factor of at least 3.30, a first-hour rating of at least 45 gallons, and a sealed-system warranty of at least six years. A 120-volt heat pump on a 15-amp circuit is held to a lower factor, at least 2.20, in that same criteria table. Those are certification floors, not a promise that every unit on a truck meets them, and they are not our workmanship warranty. The table is ', { t: 'ENERGY STAR key product criteria', href: ESTAR_CRIT }, '.'] },
                { p: ['Heat-pump heaters pull heat from the air around them, so a tight closet starves them. ENERGY STAR describes a practical volume of about 700 cubic feet, roughly a 10-by-10-foot room with a 7-foot ceiling, and notes that efficiency suffers in a confined closet. The same page says surrounding air of about 40 degrees or warmer is the usual expectation, which a Florida garage meets more easily than a northern basement. They also cool and dehumidify the space they sit in. Read ', { t: 'Is a heat pump water heater right for your home', href: ESTAR_HP }, ' before you tuck one into a water-heater closet that used to hold a skinny electric tank.'] },
            ],
        },
        {
            h2: 'Pan, relief valve, and expansion on a Florida permit',
            blocks: [
                { p: ['The 9th Edition (2026) Florida Building Code, Residential, Chapter 28, is the water-heater text we are quoting here. It takes effect December 31, 2026, according to the Florida Building Commission annual report. A permit application uses the edition in effect that day, under Florida Statutes section 553.73(7)(d). If your permit is filed while the 8th Edition is still the enforced book, the reviewer uses that book. We do not mix sentences from two editions in one inspection.'] },
                { p: ['Where a storage tank sits in a place where a leak would cause damage, Chapter 28 requires a pan. The pan is at least 1.5 inches deep, with a drain of at least three-quarter inch, ending either at an indirect waste or outside, not less than 6 inches and not more than 24 inches above the ground. The same section has a replacement exception: if a pan drain was never installed, a pan drain is not required on a replacement water heater. That exception is easy to misquote. It is not a free pass to set a leaking tank over a finished ceiling with no thought. The chapter is ', { t: 'Chapter 28, Water Heaters', href: ICC_WH }, '.'] },
                { p: ['Storage heaters need a temperature and pressure relief valve, or separate temperature and pressure valves. The temperature relief opens at not more than 210 degrees Fahrenheit. The discharge pipe cannot be valved off, cannot be trapped, has to fall by gravity, and has to end where people can see it. The plumbing volume of the 9th Edition says the relief valve is not the way you control thermal expansion. A house with a check valve, a pressure reducer, or a backflow preventer is a closed system. Heated water then needs a listed expansion method, which is usually an expansion tank on the cold line, sized by the plumbing partner. We do not use the relief valve as a daily drip. The plumbing chapter is ', { t: 'Chapter 5, Water Heaters', href: ICC_PLUMBING }, '.'] },
            ],
        },
        {
            h2: 'Garage, attic, closet, and flood zone',
            blocks: [
                { p: 'Most heaters we replace in this region stand in a garage or a closet on a slab. An attic tank exists in some two-story houses, and it is the one that ruins a ceiling when it fails. Access for service and replacement is a code location rule, not a favor. If the attic unit cannot be reached, or the pan cannot drain to a place you would notice, the proposal says whether we are putting the new heater back up there or moving it.' },
                { p: 'In a garage, a water heater with an ignition source has to sit so that source is at least 18 inches above the garage floor, unless the appliance is listed as flammable-vapor ignition resistant. Many modern gas tanks carry that listing and can stay on the floor. An older gas tank on blocks may be there for this rule. We do not knock the blocks out and set a non-listed unit on the slab because the new box looked shorter.' },
                { p: ['Garages in flood zones are a second height problem. A Special Flood Hazard Area can require equipment to be considered against the flood map for that parcel. We look the address up before we promise the heater stays at floor level in a house that has taken water. The map is the ', { t: 'FEMA Flood Map Service Center', href: FEMA_MSC }, '. If a larger remodel is also in play, the ', { t: 'FEMA 50 percent guide', to: '/guides/fema-50-percent-rule/' }, ' is the page for substantial improvement. A water heater swap by itself is not that analysis.'] },
                {
                    table: {
                        caption: 'Location checks on a Tampa Bay or Sarasota water heater replacement',
                        columns: ['Place', 'What usually matters', 'What we will not assume'],
                        rows: [
                            ['Garage', 'Ignition height or a flammable-vapor listing, vehicle clearance, pan if a leak hits finished space', 'That the old blocks were optional decoration'],
                            ['Interior closet', 'Pan and a drain path, combustion air on gas, door width for the new tank', 'That a heat pump will be happy in a closet built for a skinny tank'],
                            ['Attic', 'Access, pan, and a drain you would see if it ran', 'That putting the same tank back is always the safe swap'],
                            ['Flood zone garage or ground floor', 'The parcel flood map before the heater is set at floor level', 'A map result from the house next door'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Repair versus replacement, and hard water',
            blocks: [
                { p: 'A tank that is leaking from the shell is finished. Patching a rusted tank is not a repair we sell. A gas tank that will not light, or an electric tank with a failed element or thermostat, can be a repair if the shell is sound and the parts still exist. The plumbing partner says which one it is after looking. Age is a clue, not a rule we invent in an advertisement. We do not publish a magic year at which every Tampa heater must be scrapped.' },
                { p: 'Gulf Coast water leaves scale on elements and on tankless exchangers. Scale is why an electric element dies, and why a tank can rumble. Flushing helps some tanks and does nothing for a shell that is already thin. If the house has already eaten anodes and elements, the proposal can include the anode or the treatment the next heater needs. We will not promise a 12-year tank becomes a 20-year tank because the brochure said so.' },
                { p: 'Sediment and a tired anode are maintenance. A popped relief valve that drips because the expansion tank failed is a closed-system problem, not a reason to ignore the drip. Water on the garage floor from the relief pipe is a message. We read it before we sell you a larger tank.' },
            ],
        },
        {
            h2: 'Permits across the five counties',
            blocks: [
                { p: ['A water heater change-out is a plumbing permit. Gas piping and a new circuit are inspected with it. Brothers Remodelers coordinates the paperwork. The licensed plumbing specialty trade partner does the heater. A new 240-volt circuit for a heat pump is a licensed electrical specialty trade partner. Verify the general contractor license, CGC1542451, on the ', { t: 'DBPR record', href: DBPR }, '.'] },
                { p: ['The desk depends on the parcel. Unincorporated Hillsborough, Pasco, and Manatee use the county. Clearwater and Bradenton review work inside those cities. Largo reviews Largo. Lakewood Ranch can fall in Manatee or Sarasota depending on the lot, so the mailing address is not the permit. Useful starting points: ', { t: 'Hillsborough County', href: HILLS }, ', ', { t: 'Pasco County', href: PASCO }, ', ', { t: 'Manatee County', href: MANATEE }, ', ', { t: 'Clearwater', href: CLEARWATER }, ', and ', { t: 'Bradenton', href: BRADENTON }, '. The ', { t: 'permits guide', to: '/guides/remodeling-permits-tampa-bay-sarasota/' }, ' walks through how those desks differ on larger remodels.'] },
                { p: 'Condo and HOA buildings add a shutoff window. We do not drain a shared riser because the unit arrived early. The association tells us when the water can be off. That wait is part of the schedule in a St. Petersburg or Sarasota tower, and it is written down.' },
            ],
        },
        {
            h2: 'What a fair replacement proposal shows',
            blocks: [
                { p: 'Compare the same machine. One bid may be a 40-gallon electric tank in the same spot with a new pan and a new expansion tank. Another may be a heat pump that also needs a circuit and a condensate pump. A third may be tankless with a gas line. The cheapest header is often the smallest scope. Ask where the relief pipe ends. Ask whether the pan drain exists. Ask who pulls the permit.' },
                { p: 'Our proposal names the model family, the fuel, the permit, the haul-off, the pan and expansion scope, and any electrical or gas change. Allowances are labeled. A change after the old unit is open, such as a vent that is crushed in the wall, is a written change before the work continues. Workmanship coverage is two years. The tank or heat-pump parts warranty is the manufacturer document in the closeout, which is separate from the six-year sealed-system floor ENERGY STAR uses for certification.' },
                { p: ['Financing is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Details are on the ', { t: 'financing page', to: '/financing/' }, '. If the choice lands on tankless, leave this page and use the ', { t: 'tankless guide', to: '/guides/tankless-water-heater-cost-florida/' }, ' so the gas-line and electric-panel questions are not skipped.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a replacement price for this heater',
    quoteText: 'Tell us gas or electric, and whether the heater is in a garage, a closet, or an attic. The plumbing partner looks at the pan, the relief pipe, and the fuel. You get a written scope.',
    cta: 'Request a plumbing estimate',
    faqs: [
        { q: 'What does water heater replacement cost in Tampa Bay?', a: 'It costs whatever the written scope costs after the plumbing partner sees the heater. A same-spot tank is a different project from a heat pump that needs a new circuit, and both are different from tankless. We do not print a price by gallon size. The proposal is the price, under CGC1542451.' },
        { q: 'Is it cheaper to repair a water heater than replace it?', a: 'A leaking shell is a replacement. A failed electric element, thermostat, or gas igniter can be a repair when the tank is still sound and the part is available. We do not use an age cutoff from an ad. The person who looks at the heater says which path it is.' },
        { q: 'How do I choose between a tank, a heat pump, and tankless?', a: 'Choose a tank for a straight swap in a working closet. Choose a heat pump when you want the high Uniform Energy Factor and you have air volume and a condensate path. Choose tankless when you do not want stored water and the gas line or the panel can feed it. The tankless page goes deep on that third choice.' },
        { q: 'What is a heat pump water heater Uniform Energy Factor?', a: 'ENERGY STAR describes certified heat-pump heaters as often landing around 3.3 to 4.1, against about 0.63 to 0.95 for most traditional heaters. The certification floor for an integrated unit is 3.30, with a lower floor for some 120-volt models. Higher means more efficient inside the same usage bin. It is not a dollar quote.' },
        { q: 'Will a heat pump water heater work in a Florida garage?', a: 'Florida garage air is warm enough for the ambient range ENERGY STAR describes. The garage still has to give the unit air. A closet the size of the old tank is a poor match. The unit also cools the air around it and needs a condensate drain. A 240-volt circuit is typical and is priced by an electrical specialty trade partner when the old heater was plug-and-play electric.' },
        { q: 'Does a replacement water heater need a drain pan?', a: 'Chapter 28 of the 9th Edition residential code requires a pan where a leak from a storage tank would cause damage. On a replacement, if a pan drain was never installed, a pan drain is not required. That exception is in the code text. A garage slab and a closet over a finished room are not the same risk, and the proposal says which one you have.' },
        { q: 'Why does my relief valve drip?', a: 'The 9th Edition plumbing text says the relief valve is not the control for thermal expansion. On a closed system, heated water needs an expansion tank or another listed method. A drip can also mean a failed valve. The plumbing partner checks the valve and the expansion tank instead of plugging the pipe.' },
        { q: 'Do garage water heaters have to be raised?', a: 'If the unit has an ignition source and is not listed as flammable-vapor ignition resistant, the 9th Edition residential code says that source has to be at least 18 inches above the garage floor. A listed resistant unit can sit lower. We follow the listing on the unit being installed.' },
        { q: 'Can you replace an attic water heater?', a: 'Yes, when it can be reached and the pan can drain somewhere you would notice. If the attic path is unsafe or the pan has nowhere to go, we price a move to a garage or a closet instead of copying a bad location.' },
        { q: 'What if my house is in a flood zone?', a: 'We check the parcel on the FEMA map before we set a new heater on a garage floor that has flooded. Flood-zone rules are about that map, not about the neighborhood name. A heater swap is not the same analysis as a whole-house substantial improvement.' },
        { q: 'Do I need a permit to replace a water heater in Florida?', a: 'Yes. It is plumbing work. The city or the county for the parcel reviews it. Clearwater, Bradenton, Tampa, St. Petersburg, and the unincorporated counties are not interchangeable. We coordinate the permit. A licensed plumbing specialty trade partner does the installation.' },
        { q: 'Which code edition will the inspector use?', a: 'The edition in effect on the day the permit application is filed, under section 553.73. The 9th Edition (2026) is effective December 31, 2026. Do not assume a permit filed in November 2026 is judged on the book that starts at the end of December.' },
        { q: 'How long does water heater replacement take?', a: 'A same-location tank with parts on hand is a shorter visit than a heat pump that waits on a circuit, or a condo that waits on the association shutoff. The schedule is written after the visit. We do not advertise one duration for every house from Wesley Chapel to Venice.' },
        { q: 'What warranty comes with the replacement?', a: 'Two years on workmanship. The manufacturer warranty on the tank, the heat pump sealed system, or the tankless exchanger is a separate document. ENERGY STAR six-year sealed-system language is a certification minimum for labeled heat pumps, not a sentence that replaces either warranty.' },
        { q: 'Can the replacement be financed?', a: 'Service Finance, Ygrene, Renew Financial, and GreenSky can finance the work, subject to credit approval. The scope stays the scope. Financing is how the proposal is paid.' },
    ],
    related: [
        { label: 'Tankless water heater cost', to: '/guides/tankless-water-heater-cost-florida/' },
        { label: 'Plumbing', to: '/services/plumbing/' },
        { label: 'Electrical', to: '/services/electrical/' },
        { label: 'FEMA 50 percent rule', to: '/guides/fema-50-percent-rule/' },
        { label: 'Remodeling permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
        { label: 'Financing', to: '/financing/' },
    ],
};
