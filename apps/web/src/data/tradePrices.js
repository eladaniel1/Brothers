// Published market prices for the trade-by-city pages. Each figure was read at the
// source in marketPrices.js. They are never Brothers Remodelers' own prices.
import { SRC } from './marketPrices.js';

const COLUMNS = ['Job', 'Published price', 'Area'];

const tampaNote = (city) => (city.slug === 'tampa'
    ? 'The Tampa rows are averages for the whole city, so an older house or a hard-to-reach job can land above them.'
    : `Tampa is the closest market with its own published figures here, so read them as a starting point for ${city.name}, not a ${city.name} average.`);

const sarasotaNote = (city) => (city.slug === 'sarasota'
    ? 'The Cost vs. Value figures are for the Sarasota market itself.'
    : `Sarasota is the Gulf Coast market we use from the Cost vs. Value Report, so read these as a starting point for ${city.name}, not a ${city.name} average.`);

const prices = {
    'ac-repair': {
        question: 'What does AC repair cost',
        answer: 'Published AC repair prices in Tampa average $768, and most jobs run $163 to $1,409.',
        rows: [
            ['AC repair, all jobs', '$163 to $1,409, average $768', 'Tampa'],
            ['Diagnostic visit', 'About $180', 'Tampa, 2023'],
            ['Refrigerant recharge', 'About $500', 'Tampa, 2023'],
            ['Evaporator coil replacement', 'About $2,000', 'Tampa, 2023'],
        ],
        note: tampaNote,
        sources: [SRC.angiAcRepair, SRC.hvacCom],
        guides: [['AC replacement cost guide', '/guides/ac-replacement-cost-florida/']],
    },
    plumbing: {
        question: 'What does plumbing work cost',
        answer: 'It depends on the job. Replacing a tank water heater averages $1,216 in Florida, and a new sewer line averages $3,118 in Tampa.',
        rows: [
            ['Tank water heater replacement', '$1,216 average', 'Florida'],
            ['Water heater repair', '$506 average', 'Florida'],
            ['Tankless water heater, installed', '$1,333 to $3,721, average $2,527', 'National'],
            ['Sewer line installation', '$1,732 to $4,586, average $3,118', 'Tampa'],
        ],
        note: tampaNote,
        sources: [SRC.homeServe, SRC.bobVila, SRC.angiSewer],
        guides: [
            ['Water heater cost guide', '/guides/water-heater-replacement-cost-florida/'],
            ['Sewer line cost guide', '/guides/sewer-line-replacement-cost-florida/'],
        ],
    },
    'kitchen-remodeling': {
        question: 'What does a kitchen remodel cost',
        answer: 'A minor kitchen remodel is priced at $28,579 and a full midrange remodel at $81,115 in the 2025 Cost vs. Value Report for the Sarasota market. New cabinet doors alone run $4,250 to $14,300 in Tampa.',
        rows: [
            ['Cabinet refacing', '$4,250 to $14,300', 'Tampa'],
            ['Minor remodel, cabinet boxes stay', '$28,579', 'Sarasota market'],
            ['Midrange remodel, new cabinets and layout', '$81,115', 'Sarasota market'],
            ['Upscale remodel, custom cabinets and stone', '$161,192', 'Sarasota market'],
        ],
        note: sarasotaNote,
        sources: [SRC.costVsValue, SRC.angiRefacing],
        guides: [['Kitchen remodel cost guide', '/guides/kitchen-remodel-cost/']],
    },
    'bathroom-remodeling': {
        question: 'What does a bathroom remodel cost',
        answer: 'A midrange 5-by-7-foot bathroom is priced at $26,113 in the 2025 Cost vs. Value Report for the Sarasota market. An accessible version with a zero-threshold shower is $41,630.',
        rows: [
            ['Midrange 5-by-7-foot bathroom, keeps a tub', '$26,113', 'Sarasota market'],
            ['Accessible 5-by-7-foot bathroom, zero-threshold shower', '$41,630', 'Sarasota market'],
            ['Bathroom expanded to about 100 square feet', '$80,449', 'Sarasota market'],
        ],
        note: sarasotaNote,
        sources: [SRC.costVsValue],
        guides: [['Bathroom remodel cost guide', '/guides/bathroom-remodel-cost/']],
    },
    'garage-doors': {
        question: 'What does a new garage door cost',
        answer: 'Published prices run from $900 to $2,600 for a single door and $1,500 to $3,900 for a double door in Tampa. An insulated 16-by-7-foot steel door is $5,302 in the 2025 Cost vs. Value Report.',
        rows: [
            ['Single door, 8 by 7 feet', '$900 to $2,600', 'Tampa'],
            ['Double door, 16 by 7 feet', '$1,500 to $3,900', 'Tampa'],
            ['Insulated steel double door, opener reused', '$5,302', 'Sarasota market'],
        ],
        note: (city) => `Neither source prices a door for a coastal wind rating. A ${city.name} door has to carry the design pressure for its address, which can add to these figures.`,
        sources: [SRC.angiGarageDoor, SRC.costVsValue],
        guides: [['Garage door cost guide', '/guides/garage-door-replacement-cost-florida/']],
    },
    electrical: {
        question: 'What does electrical work cost',
        answer: 'Replacing an electrical panel averages $1,355 in Tampa, and most homeowners pay $580 to $2,140. A whole-house generator runs $7,000 to $15,000 installed.',
        rows: [
            ['Electrical panel replacement', '$580 to $2,140, average $1,355', 'Tampa'],
            ['Extensive panel upgrade', 'Up to $4,200', 'Tampa'],
            ['Whole-house generator, installed', '$7,000 to $15,000', 'National'],
        ],
        note: tampaNote,
        sources: [SRC.angiPanel, SRC.powerOutage],
        guides: [['Whole-house generator cost guide', '/guides/whole-house-generator-cost-florida/']],
    },
    windows: {
        question: 'What do impact windows cost',
        answer: 'Impact windows run $700 to $2,875 each in national published prices, with labor of $100 to $300 per window. A standard replacement window, which is not impact-rated, averages $900 in Tampa.',
        rows: [
            ['Impact window, per window', '$700 to $2,875', 'National'],
            ['Labor for an impact window', '$100 to $300, up to $600 if hard to reach', 'National'],
            ['Standard window, per window', '$900 average', 'Tampa'],
            ['Standard window project', '$4,720 to $13,960, average $9,330', 'Tampa'],
        ],
        note: tampaNote,
        sources: [SRC.angiImpact, SRC.angiWindows],
        guides: [['Window replacement cost guide', '/guides/window-replacement-cost-florida/']],
    },
    pools: {
        question: 'What does pool work cost',
        answer: 'Resurfacing a pool runs $4,000 to $10,000 in Tampa, and a pool remodel averages $9,681. A new inground pool averages $69,451.',
        rows: [
            ['Pool resurfacing', '$4,000 to $10,000', 'Tampa'],
            ['Retiling a pool', '$3,000 to $16,000', 'Tampa'],
            ['Pool remodel, all kinds', '$5,419 to $14,595, average $9,681', 'Tampa'],
            ['New vinyl liner pool', '$40,000 to $75,000', 'Tampa'],
            ['New fiberglass pool', '$55,000 to $100,000', 'Tampa'],
            ['New concrete pool', '$65,000 to $120,000', 'Tampa'],
        ],
        note: tampaNote,
        sources: [SRC.angiPoolRemodel, SRC.angiPool],
        guides: [
            ['Inground pool cost guide', '/guides/inground-pool-cost-florida/'],
            ['Pool resurfacing cost guide', '/guides/pool-resurfacing-cost-florida/'],
        ],
    },
    hvac: {
        question: 'What does AC replacement cost',
        answer: 'AC replacement in Tampa averages $5,552, with projects from $4,100 to $7,003. A second guide puts a central system at $4,500 to $9,500 and a heat pump at $5,000 to $12,500.',
        rows: [
            ['AC replacement, all types', '$4,100 to $7,003, average $5,552', 'Tampa'],
            ['Central split-system air conditioner', '$4,500 to $9,500', 'Tampa'],
            ['Air-source heat pump', '$5,000 to $12,500', 'Tampa'],
            ['Duct repair or partial replacement', '$1,500 to $5,000 extra', 'Tampa'],
        ],
        note: tampaNote,
        sources: [SRC.angiAc, SRC.homeGuideAc],
        guides: [['AC replacement cost guide', '/guides/ac-replacement-cost-florida/']],
    },
    solar: {
        question: 'What do solar panels cost',
        answer: 'Solar panels in Tampa cost about $2.02 per watt installed. A 15.17 kW system averages $30,649 before incentives.',
        rows: [
            ['Average 15.17 kW system', '$30,649', 'Tampa'],
            ['Typical range for that size', '$26,052 to $35,246', 'Tampa'],
            ['Price per watt, installed', '$2.02', 'Tampa'],
        ],
        note: (city) => `${tampaNote(city)} The same source says the federal tax credit for homeowners who buy a system expired at the end of 2025.`,
        sources: [SRC.energySage],
        guides: [],
    },
    'epoxy-flooring': {
        question: 'What does an epoxy garage floor cost',
        answer: 'An epoxy floor runs $3 to $12 per square foot installed in national prices. A polyaspartic coating for a two-car garage runs $1,500 to $4,000 in Tampa.',
        rows: [
            ['Epoxy floor, per square foot', '$3 to $12', 'National'],
            ['Polyaspartic coating, two-car garage', '$1,500 to $4,000', 'Tampa'],
            ['Surface grinding and crack repair', '$400 to $900 extra', 'Tampa'],
        ],
        note: tampaNote,
        sources: [SRC.oldHouseEpoxy, SRC.blockGarage],
        guides: [['Epoxy garage floor cost guide', '/guides/epoxy-garage-floor-cost-florida/']],
    },
    fencing: {
        question: 'What does a new fence cost',
        answer: 'A vinyl fence averages $3,673 in Tampa, with a range of $2,206 to $5,188. Nationally, wood runs $20 to $50 per linear foot installed and aluminum $25 to $75.',
        rows: [
            ['Vinyl fence, whole project', '$2,206 to $5,188, average $3,673', 'Tampa'],
            ['Vinyl privacy fence, per linear foot', '$25 to $60', 'Tampa'],
            ['Wood fence, per linear foot', '$20 to $50', 'National'],
            ['Aluminum fence, per linear foot', '$25 to $75', 'National'],
        ],
        note: tampaNote,
        sources: [SRC.angiVinylFence, SRC.homeGuideFence],
        guides: [],
    },
    driveways: {
        question: 'What does a new driveway cost',
        answer: 'A concrete driveway in Tampa averages $16.30 per square foot, or $8,148 for 500 square feet. Concrete pavers run $12 to $25 per square foot in Florida.',
        rows: [
            ['Concrete, per square foot', '$9.78 to $19.24, average $16.30', 'Tampa'],
            ['Concrete, 500 square foot driveway', '$8,148 average', 'Tampa'],
            ['Concrete pavers, per square foot', '$12 to $25', 'Florida'],
        ],
        note: tampaNote,
        sources: [SRC.handoff, SRC.flooringClarity],
        guides: [['Driveway cost guide', '/guides/driveway-cost-florida/']],
    },
};

export const getTradePrices = (tradeSlug, city) => {
    const entry = prices[tradeSlug];
    if (!entry) return null;
    return {
        question: `${entry.question} in ${city.name}?`,
        answer: entry.answer,
        note: entry.note(city),
        table: { caption: `Published prices, ${entry.question.replace(/^What (does|do) /, '').replace(/ cost$/, '')}`, columns: COLUMNS, rows: entry.rows },
        sources: entry.sources,
        guides: entry.guides,
    };
};
