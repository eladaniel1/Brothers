import {
    DATE, DBPR, DOE_GUIDE, DOE_TANKLESS, ESTAR_UEF, FBC, FBC_REPORT, ICC_WH,
    PINELLAS, S553, SARASOTA_CITY, TAMPA, USGS_SPRING, byline,
} from './sources.js';

const sources = [
    { href: DOE_GUIDE, label: 'U.S. Department of Energy, Building America measure guideline, Transitioning to a Tankless Water Heater (September 2012)' },
    { href: DOE_TANKLESS, label: 'U.S. Department of Energy, Building America: Tankless Gas Water Heater Performance' },
    { href: ESTAR_UEF, label: 'ENERGY STAR, What is Uniform Energy Factor and why does it matter (April 29, 2024)' },
    { href: USGS_SPRING, label: 'U.S. Geological Survey, Floridan aquifer discharge temperatures on the Florida Gulf Coast' },
    { href: ICC_WH, label: '2026 Florida Building Code, Residential, Ninth Edition, Chapter 28, Water Heaters' },
    { href: S553, label: 'Florida Statutes § 553.73, Florida Building Code adoption' },
    { href: FBC_REPORT, label: 'Florida Building Commission annual report, FY 2025–2026' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const tanklessPage = {
    path: '/guides/tankless-water-heater-cost-florida/',
    kind: 'guide',
    date: DATE,
    h1: 'Tankless Water Heater Cost in Florida: Installed Prices for Tampa Bay & Sarasota',
    metaTitle: 'Tankless Water Heater Cost in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Tankless water heater cost in Tampa Bay and Sarasota: gas versus electric, warm inlet water, gas-line or panel work, and permits. The bid is written. CGC1542451.',
    serviceType: 'Tankless water heater installation',
    serviceName: 'Plumbing',
    defaultCity: 'Hillsborough County',
    image: '/images/plumbing-valve.webp',
    imageAlt: 'Hands turning a brass plumbing valve beside a water heater tank and supply piping',
    photo: '/images/odessa-house.webp',
    photoAlt: 'One-story Florida stucco house with a palm, pines, and an attached garage',
    crumbs: [
        { label: 'Plumbing', to: '/services/plumbing' },
        { label: 'Tankless water heater cost' },
    ],
    hero: 'What a tankless water heater actually costs to install on a Gulf Coast house, once the gas line or the electric service is part of the sentence.',
    byline,
    bylineNote: 'Published efficiency figures below are federal research and ENERGY STAR ratings. They are not a Brothers Remodelers bid. A 2012 Department of Energy comparison of equipment cost is labeled with that year on purpose. Your installed price is the line-item proposal after a licensed plumbing specialty trade partner sees the gas piping, the vent path, and the panel.',
    answerHeading: 'How much does a tankless water heater cost installed in Tampa Bay?',
    answer: 'The honest installed price is the written proposal, not a national carton price. A tankless unit heats water only while a tap is open, so it does not keep a tank hot all day. That can cut operating cost. On a house in Tampa, St. Petersburg, Clearwater, Bradenton, or Sarasota the install often grows past the unit itself: a gas model may need a larger gas line, and an electric model may need a larger panel and new circuits. Brothers Remodelers coordinates that work. A licensed plumbing specialty trade partner installs the heater and the gas or water piping. A licensed electrical specialty trade partner does any new circuit or service change. License CGC1542451.',
    stats: [
        { num: '0.82–0.94', label: 'Gas tankless energy factor in a 2012 DOE guide, not a 2026 bid' },
        { num: 'About 12%', label: 'Upper end of electric tankless energy savings vs an electric tank, same 2012 guide' },
        { num: '70–72°F', label: 'Floridan aquifer discharge on the Gulf Coast north of Tampa Bay, USGS' },
        { num: 'CGC1542451', label: 'Florida certified general contractor coordinating the permit' },
    ],
    sections: [
        {
            h2: 'What you are buying when you say tankless',
            blocks: [
                { p: 'A tankless water heater, also called a demand heater, starts when flow opens and stops when the tap closes. There is no 40- or 50-gallon tank standing in the garage. The limit is flow. Two showers plus a dishwasher can outrun a unit that was sized for one bathroom. Sizing is gallons per minute at a temperature rise, not a tank sticker.' },
                { p: ['The U.S. Department of Energy Building America program published a measure guideline in September 2012 on moving from a tank to a tankless heater. In that new-construction comparison, tankless equipment was modeled at about one and a half to two times the initial cost of a tank heater. Depending on fuel and efficiency, annual operating cost ran about 5 to 40 percent lower than a tank using the same fuel. Those ratios are from that 2012 study. They are not a 2026 Tampa Bay invoice. Read the guideline itself: ', { t: 'Transitioning to a Tankless Water Heater', href: DOE_GUIDE }, '.'] },
                { p: ['This page is only the tankless question. Choosing among a tank, a heat-pump tank, and a tankless unit is the ', { t: 'water heater replacement cost guide', to: '/guides/water-heater-replacement-cost-florida/' }, '. The plumbing service that coordinates the work is ', { t: 'plumbing', to: '/services/plumbing/' }, '.'] },
                {
                    figure: {
                        src: '/images/stock/water-heater-laundry.webp',
                        alt: 'White storage water heater standing beside a washing machine in a laundry closet',
                        width: 1600,
                        height: 960,
                        caption: 'A storage tank in a laundry closet. A tankless unit does not look like this and does not store 40 gallons. Photo: Alex Tyson / Pexels.',
                    },
                },
            ],
        },
        {
            h2: 'Gas tankless versus electric tankless on the Gulf Coast',
            blocks: [
                { p: ['The 2012 DOE guideline separates the fuels. Gas-fired tankless units in that write-up typically showed an energy factor of about 0.82 to 0.94, against about 0.57 to 0.70 for common gas tanks of that era. Electric tanks were already high, about 0.88 to 0.95, and electric tankless units about 0.98 to 1.00. The same guide said an electric tankless heater could save, at best, about 12 percent in energy cost versus an electric tank. Gas is where the operating gap was wider. ENERGY STAR later described Uniform Energy Factor, which replaced energy factor in 2017, and gave a range of about 0.63 to 0.95 for most traditional water heaters, with a tankless gas unit or a standard electric tank as examples that might land near 0.93. That explanation is dated April 29, 2024: ', { t: 'What uniform energy factor means', href: ESTAR_UEF }, '.'] },
                {
                    table: {
                        caption: 'Gas versus electric tankless for a Tampa Bay or Sarasota house',
                        columns: ['Question', 'Gas tankless', 'Electric tankless'],
                        rows: [
                            ['What the 2012 DOE guide emphasized', 'Larger operating-cost gap versus a gas tank', 'Smaller gap versus an electric tank, about 12 percent at the top of that guide'],
                            ['House-side upgrade that shows up on bids', 'Gas line size, sometimes the meter, and a vent or intake path', 'Panel space, breaker size, and often a service change'],
                            ['Power during an outage', 'Most fan-assisted units still need a receptacle for controls, so a dark house is a cold shower unless that circuit is backed up', 'The heater is entirely electric, so it stops when the service stops'],
                            ['Where it tends to fit', 'Houses that already have gas and a path for the vent', 'Houses with no gas, if the panel can actually feed the amperage'],
                            ['Who installs it', 'Licensed plumbing specialty trade partner for the heater, water, and gas', 'Same plumbing partner for the water side, plus a licensed electrical specialty trade partner for the circuits'],
                        ],
                    },
                },
                { p: 'We do not tell you gas is always the winner. A Clearwater house with a 100-amp panel and no gas meter is a different project from a Sarasota house that already has a gas range and a gas dryer. The proposal names the fuel after we see the meter and the panel, not after a phone call.' },
            ],
        },
        {
            h2: 'Why warm Florida inlet water changes the math',
            blocks: [
                { p: ['A tankless unit raises incoming water by a set number of degrees. Colder inlet water means less flow at the shower temperature you want. Northern ratings assume cold groundwater. The U.S. Geological Survey reported Floridan aquifer discharge along the Gulf Coast north of Tampa Bay at a consistent 70 to 72 degrees Fahrenheit. That is spring and coastal discharge, not a promise that every kitchen tap in Brandon reads 72. Municipal water sits in pipes and moves with the season. It is still a warmer start than a northern winter well. The USGS publication is ', { t: 'Detection of coastal and submarine discharge on the Florida Gulf Coast', href: USGS_SPRING }, '.'] },
                { p: ['Warmer inlet water is why a unit that looks undersized on a northern chart can still serve a Gulf Coast house, and why copying a northern gallons-per-minute chart without the temperature rise is sloppy. It does not mean every fixture can run at once. A Building America performance note found that tankless gas efficiency tracks the size of each draw. Savings were closer to the rated efficiency on draws around 10 gallons and larger, and the largest daily savings in that monitoring showed up near about 50 gallons a day. Short, constant draws waste more of the heat left in the exchanger. The note is ', { t: 'Tankless Gas Water Heater Performance', href: DOE_TANKLESS }, '.'] },
                { p: 'Hard water is the other local fact. Mineral scale coats the heat exchanger and the shower heads. We do not print a grain count for your street. If the fixtures already scale up, the proposal can include a scale-reduction step the manufacturer requires to keep the unit warranty. Skipping that step to make the bid look smaller is how a heat exchanger fails early.' },
            ],
        },
        {
            h2: 'The gas line, the panel, and the vent',
            blocks: [
                { p: 'The unit on the shelf is not the job. Gas tankless heaters draw more gas at full fire than the tank they replace. The existing half-inch line that fed a tank often cannot feed the tankless at full fire. Upsizing the line from the meter, and sometimes asking the utility to look at the meter, is a real line on the proposal. So is the vent. A non-condensing unit uses a stainless vent and a chase that can take the heat. A condensing unit can use a plastic vent the manufacturer lists, and it makes condensate that has to drain. We do not mix those vents because a big-box aisle showed both in white boxes.' },
                { p: 'Electric tankless heaters are the opposite problem. The water side is simple and the electric side is not. Whole-house electric tankless equipment asks for a large share of the service. If the panel is full, or the service is 100 or 150 amps and the air conditioner already owns a large breaker, the electrical specialty trade partner prices a panel or a service change before anyone promises endless hot water. A point-of-use electric unit at one sink is a smaller circuit and a different product. We name which one you are buying.' },
                { p: 'Combustion air and clearance come from the listing, not from a guess. A garage install has to respect the ignition-source rules that apply to that model. A closet that cannot breathe is a bad place for a unit that needs intake air. If the only wall that works faces a window or an intake we cannot use, we say so and pick another location before the unit is ordered.' },
            ],
        },
        {
            h2: 'Permits, the 2026 code date, and who is allowed to install',
            blocks: [
                { p: ['Replacing a water heater is plumbing work. A licensed plumbing specialty trade partner pulls the plumbing permit and sets the unit. Brothers Remodelers coordinates the scope, the city or county desk, and the schedule. We do not claim a plumbing license under the general contractor number. You can verify CGC1542451 on the ', { t: 'DBPR license detail', href: DBPR }, '.'] },
                { p: ['The Florida Building Commission annual report for fiscal year 2025–2026 states that the approved changes for the Florida Building Code, 9th Edition (2026), become effective December 31, 2026. Florida Statutes section 553.73(7)(d) says the edition in effect on the date of the permit application governs the permitted work for the life of that permit. Section 553.73(7)(e) says an update takes effect no sooner than six months after the updated code is published. A tankless permit filed before the effective date is reviewed under the edition in force that day. The statute is ', { t: 'section 553.73', href: S553 }, ', and the commission report is on ', { t: 'floridabuilding.org', href: FBC_REPORT }, '. The 9th Edition residential water-heater chapter, which also points installers to the fuel-gas provisions, is published by the ', { t: 'International Code Council', href: ICC_WH }, '.'] },
                { p: ['Inside the City of Tampa the building department is the city. Unincorporated Hillsborough, including much of Brandon and Riverview, is the county. St. Petersburg and Clearwater review their own city limits. Unincorporated Pinellas, including Palm Harbor, is ', { t: 'Pinellas County', href: PINELLAS }, '. The City of Sarasota and Sarasota County are different desks. Start with ', { t: 'tampa.gov', href: TAMPA }, ' or ', { t: 'sarasotafl.gov', href: SARASOTA_CITY }, ' only after the parcel map says the address is inside that city.'] },
            ],
        },
        {
            h2: 'Is a tankless heater worth it here, including hurricane season',
            blocks: [
                { p: 'Worth it is an operating-cost question plus an install-cost question. If the gas line and the vent are short, the 2012 finding that operating cost can run lower is the part of the story that still matters, and the premium is mostly the unit and the labor. If the bid includes a new gas line across the attic, a meter change, and a chase, the premium is the construction, and the energy savings have to be large before the extra work pays back. We do not print a payback year. Utility rates move, and your draw pattern is not the lab pattern.' },
                { p: 'Hurricane season is the other test. A tank still holds hot water for a while after the power fails. A tankless unit makes hot water only while it can fire. Electric tankless stops with the outage. Gas tankless with a fan and electronic controls also stops unless that small circuit is on a generator or another backup. If the reason you want tankless is showers during a multi-day outage, say that at the visit. The right scope may be a tank, or a tankless plus a way to power the controls, and those are different proposals.' },
                { p: 'Endless hot water is marketing. The unit delivers its rated flow at a temperature rise. A long teenage shower is fine. That shower plus the washing machine plus a second bath may not be, if the unit was sized for a smaller house. We size to the fixtures you actually open together.' },
            ],
        },
        {
            h2: 'What the proposal includes, and what it leaves out',
            blocks: [
                { p: 'The proposal lists the unit, the vent material, the gas or electric changes, the permit, the haul-off of the old tank if one is coming out, and any scale treatment. It does not include a guessed utility-bill cut. It does not include a generator unless you asked for power during an outage as part of the same contract. Condensate drains, a new receptacle, and patching the garage drywall where the old vent came through are either in the scope or named as excluded. You should be able to tell which.' },
                { p: ['Workmanship is warranted for two years. The heat exchanger and parts follow the manufacturer warranty we hand you at closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', { t: 'financing', to: '/financing/' }, '. For the tank, heat-pump, and code-pan comparison, use the ', { t: 'replacement cost guide', to: '/guides/water-heater-replacement-cost-florida/' }, ' and then come back here if tankless is the finalist.'] },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a tankless price for this house',
    quoteText: 'Tell us gas or electric, and whether a tank is already in the garage. A plumbing specialty trade partner measures the line and the vent. You get a line-item proposal, not a carton price.',
    cta: 'Request a plumbing estimate',
    faqs: [
        { q: 'How much does a tankless water heater cost to install in Florida?', a: 'The installed cost is the proposal after we see the gas line or the electric panel. A 2012 Department of Energy new-construction comparison put tankless equipment at about one and a half to two times a tank, with lower operating cost. That study is not a 2026 Tampa Bay bid. Gas-line upsizing or a panel change is what moves a local number.' },
        { q: 'Is a tankless water heater worth it in Tampa Bay?', a: 'It is worth pricing when you want to stop storing 40 or 50 gallons of hot water and the gas line or the panel can feed the unit without a second project. It is a weak buy if the only goal is hot showers during a long outage, because the unit stops when its power or its gas controls stop. We price both the unit and the upgrade, then you can see the gap.' },
        { q: 'Should I choose a gas or an electric tankless heater?', a: 'Gas showed the larger operating-cost gap versus a tank in the 2012 DOE guideline. Electric tankless savings versus an electric tank were smaller in that guide, about 12 percent at the top. Electric is the path when the house has no gas and the electrical service can carry the load. We do not pick the fuel from a zip code.' },
        { q: 'Does warm Florida water make tankless work better?', a: 'A warmer inlet means less temperature rise, so the unit can deliver more flow at shower temperature than the same unit on colder groundwater. USGS reported Floridan aquifer discharge north of Tampa Bay at 70 to 72 degrees Fahrenheit. Your tap is not a lab instrument. We still size to the fixtures you run together.' },
        { q: 'Will I need a bigger gas line?', a: 'Often, yes. Tankless gas units fire harder than the tank they replace, and the old line may be too small at full flow. The plumbing specialty trade partner measures it. Meter changes, when the utility requires them, are called out rather than discovered on install day.' },
        { q: 'Will an electric tankless heater need a new panel?', a: 'Whole-house electric models draw a large share of the service. A full panel or a small service becomes its own line, priced by a licensed electrical specialty trade partner. A single point-of-use unit at one sink is a smaller circuit and should not be sold as whole-house hot water.' },
        { q: 'Do I need a permit to install a tankless water heater?', a: 'Yes. It is plumbing work, and gas or new circuits add their own inspections. The city or the county that owns the parcel reviews it. We coordinate the filing. The plumbing specialty trade partner is the one licensed to do the piping.' },
        { q: 'Which Florida Building Code edition applies?', a: 'The edition in effect on the permit application date governs that permit, under Florida Statutes section 553.73(7)(d). The Florida Building Commission set the 9th Edition (2026) to become effective December 31, 2026. A permit filed before that date is not silently switched to the new book.' },
        { q: 'How long does a tankless installation take?', a: 'A straight swap with a usable gas line and vent is a shorter day than a line that has to be upsized across the house. We write the schedule after the measure. We do not publish one duration for every garage in Manatee and Pasco.' },
        { q: 'Who is allowed to install a tankless water heater in Florida?', a: 'A licensed plumbing contractor. Brothers Remodelers coordinates the project under CGC1542451 and brings a licensed plumbing specialty trade partner for the heater, the water, and the gas. Electrical changes are a licensed electrical specialty trade partner. We do not treat those licenses as the general contractor license.' },
        { q: 'Will a tankless heater run during a hurricane outage?', a: 'Not by itself. Electric units need the service. Most gas units still need electricity for the fan and the controls. A tank keeps already-hot water for a while after the lights go out. If outage showers are the goal, say so before you pick the equipment.' },
        { q: 'Does tankless mean I will never run out of hot water?', a: 'It means you will not empty a stored tank. You can still outrun the unit if too many fixtures open at once, or if scale has cut the flow. Sizing is gallons per minute at the temperature rise your inlet water requires.' },
        { q: 'How long does a tankless water heater last?', a: 'The 2012 DOE guideline said tankless heaters were generally considered to last up to about 20 years, with the usual caveat that water quality and maintenance change that. Scale maintenance is part of keeping a manufacturer warranty. Our workmanship warranty is two years on the installation.' },
        { q: 'Are the Department of Energy dollar figures my quote?', a: 'No. We are not even reprinting those 2012 equipment dollars as if they were current. The useful part of that study is the ratio and the fuel split. Your quote is a line-item proposal for this address.' },
        { q: 'Can I finance a tankless water heater?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Financing does not change the gas-line scope. The proposal is still the price.' },
    ],
    related: [
        { label: 'Water heater replacement cost', to: '/guides/water-heater-replacement-cost-florida/' },
        { label: 'Plumbing', to: '/services/plumbing/' },
        { label: 'Plumbing in Tampa', to: '/services/plumbing/tampa/' },
        { label: 'Electrical', to: '/services/electrical/' },
        { label: 'Financing', to: '/financing/' },
        { label: 'Remodeling permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
    ],
};
