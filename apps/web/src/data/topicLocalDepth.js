const FBC = 'https://www.floridabuilding.org/c/default.aspx?menu=Building_Codes';
const S553 = 'https://www.flsenate.gov/Laws/Statutes/2025/553.79';
const FEMA = 'https://www.fema.gov/floodplain-management';
const HCFL = 'https://hcfl.gov/businesses/permits-and-records/permits';
const ACCELA = 'https://aca-prod.accela.com/TAMPA/Default.aspx';
const PINAPP = 'https://pinellas.gov/applying-for-a-building-permit/';
const STPETE = 'https://www.stpete.org/business/building_permitting/building_permits.php';
const SARA = 'https://www.sarasotafl.gov/Department-Pages/Development-Services/Building-Permitting';
const TAMPA_ADU = 'https://www.tampa.gov/city-planning/accessory-dwelling-units';

export const localDepth = {
    '/services/cabinet-refacing/tampa/': {
        sections: [
            {
                h2: 'How a Tampa measure actually runs',
                blocks: [
                    { p: ['We count openings, not linear feet guessed from the curb. Each door, each drawer, and each end panel is written down, including the ones a filler hides. Hinges are checked closed and open. A door that springs back is a box problem, not a hardware shopping problem. The sink base is opened. If the floor of that box is soft, or the stile is swollen past square, that run is a replacement and the rest of the kitchen can still be a reface. Mixing the two in one proposal is normal in Seminole Heights and in South Tampa ranches, because the dishwasher steam hits one cabinet and leaves the others alone. The city-or-county question is settled the same day, from the parcel, so the proposal does not say ', { t: 'Accela', href: ACCELA }, ' when the lot is actually ', { t: 'HillsGovHub', href: HCFL }, '.'] },
                    { p: 'Block walls are the other Tampa fact. A hood that has to vent, or a window that is being replaced over the sink while the doors are off, is an opening in concrete block. That opening needs a lintel and a product approval if it is glazing. It is no longer a cosmetic reface, and Fla. Stat. § 553.79 is why the permit exists. We do not order doors for a layout that still has to move. Doors are ordered after the boxes that are staying have been accepted in writing, so a swollen base is not discovered the morning the fronts arrive.' },
                    { p: 'Condo and association rules change the calendar, not the specification. A high-rise near Bayshore may allow the work only on weekdays and may require the dumpster, if one is even allowed, in a specific stall. A Carrollwood house with no board can take the doors whenever the boxes are ready. Both get the same hinge specification for the exposure they actually have. Closeout is the two-year workmanship warranty under CGC1542451, the door manufacturer\'s papers, and a list of what was replaced versus refaced. Financing through Service Finance, Ygrene, Renew Financial, and GreenSky remains subject to credit approval and is not a reason to skip the measure.' },
                ],
            },
        ],
    },
    '/services/accessory-dwelling-units/tampa/': {
        sections: [
            {
                h2: 'From the map to the inspections',
                blocks: [
                    { p: ['The first drawing is not a floor plan. It is the parcel on the city\'s current ADU materials, starting at the ', { t: 'planning page', href: TAMPA_ADU }, '. If the lot is outside the eligible area, the conversation becomes an extended family residence or a stop, not a cottage we hope the reviewer will like. If the mail says Tampa and the lot is county, the city map is the wrong document and the county zoning desk is the right one. Only after that answer do we talk about a one-room unit or a one-bedroom unit, the 950-square-foot ceiling in the city\'s general guide, the parking space, and whether a meter can be set. Setbacks are read from the guide that matches the zoning district, including the larger rear and side setbacks the guide states when the unit is more than 15 percent of the lot.'] },
                    { p: ['The building permit is a separate stack: foundation, framing, electrical, plumbing, and mechanical, filed on Accela inside the city. Under the Florida Building Code, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), as the ', { t: 'commission\'s code page', href: FBC }, ' describes. A detached unit gets a foundation designed for that soil and that wind speed. Tampa is outside the high-velocity hurricane zone, and that does not make the tie-downs optional. If the survey shows a flood zone, the floor and the equipment follow that zone. ', { t: 'FEMA\'s floodplain page', href: FEMA }, ' is the frame the local reviewer uses. We do not put a water heater on the slab of a flood-zone unit because the backyard "looked high."'] },
                    { p: 'Utilities are often the long lead. A backyard unit needs water, a drain, and power that the existing house service may not have. Those extensions are lines in the proposal, not allowances discovered after the slab is poured. A garage conversion that is truly a dwelling is still an ADU for zoning purposes and still a building permit, and it is not automatically cheaper once insulation, egress, a kitchen, and a bath are real. The two-year workmanship warranty covers the construction we perform under CGC1542451. It does not cover a zoning denial, and it does not cover an association that forbids a second kitchen. Those are read before the permit fee is paid.' },
                ],
            },
        ],
    },
    '/services/outdoor-kitchens/sarasota/': {
        sections: [
            {
                h2: 'Gas, power, water, and the cover',
                blocks: [
                    { p: ['A Sarasota outdoor kitchen is three utilities and a structure, not a catalog grill. Gas is sized for the burners and run so it can be shut off. Power is a dedicated circuit with the protection a wet location requires, not an extension cord under a screen door. A sink needs a drain that actually falls, which on a flat lanai slab is the thing that gets missed. The City of Sarasota describes how building applications are filed on its ', { t: 'permitting page', href: SARA }, ', including the code edition. County lots use the county portal. We do not start the gas until we know which of those two will inspect it.'] },
                    { p: ['Salt air on Siesta, Lido, and the bayfront is a materials problem. Fasteners, door pulls, and the grill cabinet itself are specified for that exposure. A powder-coated indoor island will pit. The counter is a material that can take sun and a hose. The cover, if it is new, is a Florida Building Code structure: design pressure, product approvals if it is glazed, and a connection that does not rely on a tired screen beam. The ', { t: 'code page', href: FBC }, ' is where the edition is published. If the existing lanai is the cover, we say whether it can stay. A "maybe" is not a structural note.'] },
                    { p: 'Associations add a calendar. Mainland communities and key associations often want the elevation, the screen color, and the grill location before they will sign. That review is not the building permit, and the building permit is not the association. Flood zones on the keys can lift the equipment. We do not set a grill and a refrigerator at grade in a mapped flood hazard area and call it a finish. The proposal lists gas, electric, plumbing, the cabinet, the counter, and the cover as separate lines. There is no single outdoor-kitchen allowance hiding the cover. Warranty is two years on the workmanship, CGC1542451, and the grill maker\'s warranty is the maker\'s.' },
                ],
            },
        ],
    },
    '/services/kitchen-remodeling/palm-harbor/': {
        sections: [
            {
                h2: 'What the county inspects in a Palm Harbor kitchen',
                blocks: [
                    { p: ['Pinellas County\'s residential path is the ', { t: 'application page', href: PINAPP }, '. A Palm Harbor kitchen that moves plumbing or electrical is that kind of record, not a town permit. The inspector sees the rough plumbing and the rough electrical before the rock and the cabinets cover them. That is why the sink location is decided before the boxes are ordered. Leaving the sink on its center keeps the slab closed. Moving it opens the slab, and the patch has to be ready before the cabinet is set on it. Waterfront houses in Ozona and Crystal Beach add the flood question. If the kitchen work is large enough to be a substantial improvement of a flood-zone house, the elevation rules can reach beyond the cabinets. We say that before demo, not after the floor is gone.'] },
                    { p: ['Inland communities such as Lansbrook and Highland Lakes usually fail in a different place: an architectural board that wants work hours and a dumpster plan, and a kitchen that is large enough that the island is the actual project. An island with power is an electrical permit. An island with a sink is a slab question even in a 1990s house. Under the Florida Building Code, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026). A new window over the sink is a product approval and a design pressure, even though Pinellas is outside the high-velocity hurricane zone. The ', { t: 'code editions', href: FBC }, ' are the state list. We do not treat a kitchen window as trim.'] },
                    { p: 'The Sarasota market figures on this page are benchmarks for defined projects, printed so a homeowner can see what a published Florida number includes. They are not a Palm Harbor bid and they are not adjusted by a made-up local multiplier. Your number is the lines: cabinets, counters, appliances, the slab if it opens, the permit fee, and what is excluded. Closeout is the two-year workmanship warranty under CGC1542451 and the manufacturer papers. Financing, if used, is Service Finance, Ygrene, Renew Financial, or GreenSky and is subject to credit approval.' },
                ],
            },
        ],
    },
    '/services/home-additions/st-petersburg/': {
        sections: [
            {
                h2: 'The tie-in, the setback, and the flood package',
                blocks: [
                    { p: ['An addition in St. Petersburg starts with the lot that is left. Old Northeast and Kenwood lots are small. The rear yard is often the only legal place to grow, and the existing eave, the neighbor\'s light, and the alley or the garage already consume part of it. The city\'s ', { t: 'building permits page', href: STPETE }, ' is where the application is described. The drawings show the connection: a block opening with a lintel, or a wood bungalow with a connection that does not depend on plaster. Conditioned space also pulls in the energy code. We do not add a room and leave it uninsulated because the old house was.'] },
                    { p: ['Canal lots are a flood conversation before they are a floor-plan conversation. Shore Acres and Snell Isle have seen surge. ', { t: 'FEMA floodplain management', href: FEMA }, ' is why a survey exists. If the city\'s flood reviewer treats the project as a substantial improvement, the new room does not get to sit at the old floor just because the old floor is what the family is used to. We will not write a proposal that ignores that. The city\'s small-job exemption does not rescue it. The exemption the permits page describes excludes structural work and flood-hazard properties.'] },
                    { p: 'Wind is the other drawing. The addition and the existing house have to act together. St. Petersburg is outside the high-velocity hurricane zone, and the Florida Building Code wind speed for the site still applies to the new walls and the new openings. Product approvals go in the permit set, not in a folder after the windows arrive. The two-year workmanship warranty under CGC1542451 covers the construction. It does not cover a setback the survey already violated, which is why the survey comes first. The Sarasota addition figures cited above stay labeled as Sarasota defined projects. They are context, not the St. Petersburg contract.' },
                ],
            },
        ],
    },
    '/services/stucco/tampa/': {
        sections: [
            {
                h2: 'What we look at before a Tampa wall is coated',
                blocks: [
                    { p: ['The bottom of the wall tells the truth. If the weep screed is buried in mulch or was never installed, water that enters at a window has nowhere to go and it shows up as a stain at grade. We photograph that before we talk about color. Window heads and ledger lines are the next place, because flashing that was lapped backward dumps water into the paper. A South Tampa wall and a Seminole Heights wall get the same inspection. Salt changes the fasteners. It does not change the drainage. If the repair means opening the wall back to the lath, the permit is part of the proposal and it is filed on ', { t: 'Accela', href: ACCELA }, ' or through ', { t: 'HillsGovHub', href: HCFL }, ', whichever owns the parcel.'] },
                    { p: ['New stucco is coats and cure time, not a single visit. The scratch and the brown coats have to firm up before the finish. Florida humidity slows that, and painting the finish the same afternoon is how the wall cracks in a month. Control joints are laid out for the length of the wall, not added where a crack already chose. Around a new window or an addition, the flange and the flashing are inspected before the brown coat covers them. Under the Florida Building Code, applications filed through December 30, 2026 use the 8th Edition (2023), and applications filed from December 31, 2026 use the 9th Edition (2026), published through the ', { t: 'commission', href: FBC }, '. Tampa is outside the high-velocity hurricane zone. Wind-driven rain is still the load that matters for a cladding.'] },
                    { p: 'Color is an allowance until it is chosen, and on an old wall it is a blend, not a disappearance. We say that in the proposal. Associations that publish a palette get that palette. Condo exteriors wait for the association. The two-year workmanship warranty under CGC1542451 covers the installation we perform. It does not cover a later irrigation head aimed at the base of the wall, which is why the proposal tells you to keep soil and sprinklers off the weep.' },
                ],
            },
        ],
    },
    '/services/flooring/tampa/': {
        sections: [
            {
                h2: 'The slab test and the order of the rooms',
                blocks: [
                    { p: 'A Tampa floor starts on the concrete, not in the showroom. We look for old patch, paint, and adhesive, and we look for the places a slab has cracked or cupped. Moisture is tested before a plank is locked or a tile is set. A number we have not measured is not a reason to skip the membrane. Large-format tile needs the slab flat. Lippage is a prep failure, not a grout problem. Luxury vinyl can go down faster, and it still fails if the slab is wet or the floor is not flat enough for the click. Laminate is the product we talk people out of when the room has seen a leak.' },
                    { p: ['Rooms are sequenced. A kitchen floor waits until the cabinet boxes that are staying are known, so the floor can run under them or stop at them on purpose. A bathroom floor outside the shower waits until the pan is waterproof and inspected, when that bath is a permitted remodel under ', { t: 'Fla. Stat. § 553.79', href: S553 }, '. The city or the county is the inspector, on Accela or HillsGovHub. The floor finish itself, when nothing else is changing, is usually not its own permit. Transitions at tile-to-plank and at sliders are lines in the proposal. Baseboards come off and go back, or they are replaced if they are swollen. We do not caulk a swollen base and call it paint-grade.'] },
                    { p: 'Condos add the underlayment the documents name, and they add hours. A single house adds the dumpster and the acclimation time for any wood product, in the air-conditioned space, not in the garage. There is still no price per square foot. The Sarasota kitchen figure that includes a resilient floor is a kitchen, and using it as a flooring bid would be false. Warranty is two years on the installation, CGC1542451, plus the product warranty. A flood-damaged house gets the wet floor out and the slab dry before any of that starts.' },
                ],
            },
        ],
    },
    '/services/painting/tampa/': {
        sections: [
            {
                h2: 'Prep on stucco, block, and old wood',
                blocks: [
                    { p: ['Exterior paint in Tampa is a wall repair that happens to end in color. We wash, we let it dry, and we read the chalk on the existing coating. A coating that powders onto your hand will not hold the next one unless it is cleaned and primed. Stucco cracks are sorted into dry hairline cracks that can be sealed and damp cracks that belong on the stucco page. Wood trim at eaves and at windows is probed. Rotted wood is cut out. Paint over rot is how the trim looks fine for a season and fails at the joint. South Tampa sun and salt need a coating made for that exposure. An inland stucco wall needs the same prep and less salt, not a thinner coat.'] },
                    { p: ['Interior work is the steam rooms and the stains. A bathroom ceiling that has ghosted a leak is primed after the leak is fixed, not before. Kitchen walls near the range get a coating that can be washed. Colors are chosen in daylight on the actual wall, because a Tampa porch and a north bedroom are not the same chip. If the house is old enough that the existing coating may contain lead, we do not dry-sand it through the house. The permit question stays the one in the statute: painting sound surfaces is not an alteration of the structure or the systems. The moment the job is tied to a window, a stucco repair, or an addition, it is inside that permit with the ', { t: 'city', href: ACCELA }, ' or the ', { t: 'county', href: HCFL }, '.'] },
                    { p: 'Associations get the palette in writing before the first gallon is tinted. Condo exteriors wait. The proposal lists prep, primer, finish coats, colors, and what is excluded, including any stucco that turned out to be wet. Height changes the hours, which is why a one-story Seminole Heights house and a two-story South Tampa house are not the same bid. The workmanship warranty is two years under CGC1542451. A manufacturer warranty on the coating, when the product has one, is handed over with the extras. Financing, if someone uses it, is subject to credit approval and is not a reason to skip the wash.' },
                ],
            },
        ],
    },
};
