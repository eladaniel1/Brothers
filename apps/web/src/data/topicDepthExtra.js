const S553 = 'https://www.flsenate.gov/Laws/Statutes/2025/553.79';
const PINAPP = 'https://pinellas.gov/applying-for-a-building-permit/';
const PASCO = 'https://www.pascocountyfl.gov/services/building_construction/';
const MAN = 'https://www.mymanatee.org/departments/development-services-department/building-division';
const FBC_CODES = 'https://www.floridabuilding.org/c/default.aspx?menu=Building_Codes';
const DISASTER = 'https://www.floridadisaster.org/';
const src = (href, label) => ({ href, label });

export const depthExtra = {
    '/services/outdoor-kitchens/': {
        sections: [
            {
                h2: 'How the outdoor kitchen is inspected',
                blocks: [
                    { p: ['Gas piping is pressure-tested before the cabinet closes around it. The electrical rough, including any ground-fault device the code requires in that wet location, is inspected before the counter goes down. The plumbing for a sink is tested before the slab patch or the deck board hides the trap. ', { t: 'Pasco\'s building page', href: PASCO }, ' lists counters in New Port Richey at 8661 Citizens Drive, in Land O\' Lakes on US 41, and in Dade City on 6th Street, all on weekday hours. The other counties schedule the same sequence through their own portals. We do not close a chase and then ask an inspector to take our word for what is inside it.'] },
                ],
            },
        ],
        faqs: [],
    },
    '/services/bathroom-remodeling/tub-to-shower-conversion/': {
        sections: [
            {
                h2: 'The inspection order on a conversion',
                blocks: [
                    { p: 'If the slab is cut, the underground plumbing inspection happens before the trench is closed. The rough valve and the new drain are next. The waterproofing membrane is completed and checked before any tile. Tile, glass, and the final plumbing inspection come after that. Glass is templated from the finished tile, not from the studs, because a curb height or a niche changes the panel size. The proposal lists those holds so a homeowner does not expect tile on the day the valve is set.' },
                    { p: ['Pinellas County describes residential permits, including trade work, on ', { t: 'its application page', href: PINAPP }, ', and says cosmetic work such as paint is the usual exception. A tub-to-shower conversion is not paint. It is a plumbing alteration under ', { t: '§ 553.79', href: S553 }, '. Manatee inspections are booked with the Building Division after the permit is issued. The same order holds in Hillsborough, Pasco, and Sarasota. What changes is the portal, not the sequence. Lead time on the valve and the glass is written into the schedule once you have chosen them. We do not invent a week count before those choices exist.'] },
                    { p: 'Blocking for a grab bar is installed in the open wall at the heights you can actually reach from standing and from a seat, if a seat is in the scope. The bars themselves can wait. The blocking cannot. Opening tile later to add a bar is how a waterproofed wall gets a hole. That is the aging-in-place detail that belongs in a conversion even when nobody has asked for a bar yet.' },
                ],
            },
        ],
        faqs: [
            { q: 'When is the membrane inspected?', a: 'Before tile. If the slab was cut, the underground plumbing inspection is even earlier, before the trench is closed.' },
        ],
    },
    '/services/bathroom-remodeling/walk-in-showers/': {
        sections: [
            {
                h2: 'Seats, controls, and the glass template',
                blocks: [
                    { p: 'A walk-in shower that a person will use for years needs a place to sit or a wall that can take a seat later, and controls that can be reached without standing under the full spray. We locate the valve on the entry wall when the alcove allows it. A linear drain is placed so the slope does not fight the seat. Glass is measured after the tile, including the curb if there is one. Ordering glass from the framing dimensions is how panels arrive short.' },
                    { p: ['Hot, wet air is the constant in these five counties. A shower door that does not close, or a curb that ponds, leaves water on a floor that was not meant to be wet. The membrane stops the leak inside the wall. The fan, ducted outdoors, handles the vapor in the room. Both are in the scope. ', { t: 'Manatee\'s Building Division', href: MAN }, ' inspects plumbing and electrical on county permits. The other counties do the same trades under their own permits. The two-year workmanship warranty covers the installation. The glass manufacturer covers the panel.'] },
                ],
            },
        ],
        faqs: [],
    },
    '/services/bathroom-remodeling/walk-in-tubs/': {
        sections: [
            {
                h2: 'Fill, drain, and the water heater',
                blocks: [
                    { p: 'A walk-in tub holds a full bath and then has to drain before the door opens. That cycle is slower than a standard tub because you are sitting inside while it fills and while it empties. If the water heater is small or at the end of a long Florida slab run, the fill can go lukewarm. We look at the heater and the mixing valve during selection. Replacing the heater is its own mechanical permit when it is needed. It is not assumed.' },
                    { p: 'The door seal is a maintenance item the manufacturer documents. We show you how it seats, and we leave that paperwork in the closeout with the two-year workmanship warranty. The surrounding floor has to be flat enough that the unit sits without rocking, and it has to be waterproofed at the joint so splash does not disappear under the skirt. On a slab, that joint is detailed. On a wood floor, the subfloor is stiffened first, the same way a tiled shower would require.' },
                    { p: ['Service area remains Hillsborough, Pinellas, Pasco, Manatee, and Sarasota. Pasco\'s counters and Manatee\'s Lakewood Ranch office are for the permits, not for a showroom appointment. The fixture is ordered only after the alcove, the door swing, and the drain center are measured. ', { t: '§ 553.79', href: S553 }, ' is why the plumbing connection is permitted in every one of those counties. A household that wants a shower instead should see that comparison in writing before the tub is ordered. The two scopes are not interchangeable, and the proposal shows the one you chose. If the household is deciding, both scopes are written. You are not asked to pick from a catalog photo.'] },
                ],
            },
        ],
        faqs: [],
    },
    '/services/sunrooms-lanais/': {
        sections: [
            {
                h2: 'How a lanai project is sequenced',
                blocks: [
                    { p: 'Zoning and any HOA packet come before engineering, because a cage that the board will reject should not be drawn twice. Engineering covers the posts, the anchors, and the connection to the house. The permit is filed with the jurisdiction that owns the parcel. Materials are ordered after approval, not before, so a rejected screen color is not sitting in a driveway through a summer thunderstorm. Existing cages are checked for racking before new panels are hung.' },
                    { p: ['A conditioned sunroom adds insulation, rated glass, and a mechanical system after the structure is approved. The energy code is part of that submittal. We do not set glass and then ask whether it meets the edition. ', { t: 'The Florida Building Commission', href: FBC_CODES }, ' is the code home. Storm timing matters for open-frame work. The ', { t: 'Division of Emergency Management', href: DISASTER }, ' is the state\'s hurricane desk. We schedule open structure with that season in mind and we do not leave a tie-in flashing incomplete overnight. The workmanship warranty is two years under CGC1542451, and it covers the installation, not a promise that a screen will behave like a wall in a hurricane. If the existing cage is sound, new screen and a new door can be the whole job. If the posts are leaning, the frame is the job.'] },
                ],
            },
        ],
        faqs: [],
    },
    '/services/garage-conversions/': {
        sections: [
            {
                h2: 'From empty bay to a room that can pass inspection',
                blocks: [
                    { p: 'The sequence is zoning, then drawings, then the permit, then the build. Zoning answers whether the space may be a bedroom, an office, or a dwelling. Drawings show the new wall in the vehicle opening, the egress window, the insulation, and any bath. The permit is the city or county record. Demolition of the garage door happens after the permit, not before, so the house is not left open while a reviewer asks for a revised header.' },
                    { p: 'Electrical is extended from the panel with circuits the room actually needs, including smoke alarms where the residential code requires them for a new sleeping room. If a bath is allowed, the plumbing is designed before the slab is cut. HVAC is added when the room is conditioned. The floor is leveled and protected against slab moisture before finish flooring. Closeout is the final inspection, the notice paperwork, and the two-year workmanship warranty under CGC1542451.' },
                    { p: ['Parking rules and flood elevation are checked in that same first meeting. A conversion that removes the only legal parking space, or that finishes a slab below the base flood elevation as bedrooms, is declined or redesigned. ', { t: 'Pinellas describes residential permits', href: PINAPP }, ' as the record type for interior remodels and accessory work in its jurisdiction. The other four counties use their own record types for the same change of use. Smoke alarms for a new sleeping room, the egress size of the new window, and the insulation are inspection items, not finish preferences. They are drawn before the permit, so the review is not the first time they appear. A garage that stays a garage, with storage only, is a different and smaller scope, and we will say so when that is all the structure can be. Storage that does not change the use, and does not add plumbing, is not this page. That smaller scope is declined here and pointed back to a storage conversation, not disguised as living space.'] },
                ],
            },
        ],
        faqs: [],
    },
    '/services/whole-home-remodeling/': {
        sections: [
            {
                h2: 'How the trades are ordered so inspections can happen',
                blocks: [
                    { p: 'Demolition opens the walls. Plumbing, electrical, and mechanical rough-in follow, and those inspections happen before insulation and drywall. Windows and exterior doors, when they are in the scope, are installed and flashed before the exterior is closed. Cabinets and stone come after the walls are closed and the floors are ready for them. Bath waterproofing is inspected before tile. A whole-house schedule fails when those holds are treated as suggestions. They are written into the outline you receive before demolition.' },
                    { p: 'You can often stay in the house when one bath and a temporary cooking setup remain. You usually cannot when the only kitchen and the only bath are both in the scope at the same time. We say which one this house is. Dust partitions and floor protection are part of an occupied job. They are not optional. Change orders are priced in writing before the extra work. The 14 to 22 week band for a typical 1,800 to 3,000 square foot house starts when the permits are issued, not when the first conversation happens.' },
                    { p: 'Allowances cover finishes you have not chosen: tile, fixtures, hardware, and sometimes the slab. A low allowance makes a bid look cheap and then moves at selection. We set allowances at a level you can actually buy, and we say what they include. Exclusions, such as furniture and landscaping, are written as exclusions. That is how two whole-home proposals can be compared without guessing. Payments follow completed stages. A large deposit before demolition is not how these contracts are written. The license on the permit is CGC1542451, and the two-year workmanship warranty is named in the closeout rather than left as a sentence in an email. Weekly photo updates are part of how you see the job without living on the site. The outline schedule names the inspection holds so a delay at one desk is visible before it becomes a surprise. You see the hold on the schedule before the next trade is booked. That is the whole point of writing the holds down.' },
                ],
            },
        ],
        faqs: [],
    },
    '/services/windows/impact-windows/': {
        sections: [
            {
                h2: 'Measure, flash, inspect',
                blocks: [
                    { p: 'Every opening is measured. Builder windows that look identical from the driveway often differ by a fraction at the sill. The new units are labeled to rooms before they leave the supplier. Old sashes come out only when the new units are on site, so a house is not left open to a Gulf afternoon storm. The rough opening is checked for soft wood. A rotted sill is replaced before the new window sits on it. The pan and the flashing laps are the water management. Caulk alone is not a flashing system.' },
                    { p: ['The inspector looks at the product approval that was in the submittal and at the installation. A unit that was swapped for a similar size after approval is a failed inspection waiting to happen. HOA grid patterns are matched when the recorded standards require them, and the approval still has to meet the design pressure. Historic districts add a design review. They do not waive the wind-borne debris rule. The ', { t: 'Florida Building Commission', href: FBC_CODES }, ' remains the code source. The two-year workmanship warranty covers how the window was set. The manufacturer covers the unit. Coastal sills in Pinellas and on the Sarasota keys are checked for soft wood every time. An inland sill is checked too, because a bath leak can rot a window that never saw salt air. The repair is in the scope when we find it, priced before the new unit is set.'] },
                ],
            },
        ],
        faqs: [],
    },
    '/services/home-additions/tampa/': {
        sections: [
            {
                h2: 'From the lot line to the tie-in',
                blocks: [
                    { p: 'A Tampa addition starts with the parcel, the setbacks, and the flood zone, then the structure. Footings and the new slab are inspected before they are hidden. The connection to the existing slab is detailed so it does not become a crack that takes water. Walls are anchored for the wind design of that lot. The new cover is tied into the existing wall with flashing that sends water out, not into the old sheathing. Windows in the new wall follow the wind-borne debris rule when the address is in that region.' },
                    { p: 'Insulation and the energy-code details are inspected before drywall. Mechanical, electrical, and plumbing rough-in are their own inspections. Finishes, including any kitchen or bath inside the addition, follow the same waterproofing rules as a remodel. If the addition is only a conditioned room with no wet plumbing, the bath rules simply do not apply. We do not add a shower to the scope to make the drawing look complete.' },
                    { p: 'Historic-overlay houses need the architectural certificate when the exterior changes. New Tampa HOAs need their packet when the addition is visible. Neither review replaces the building permit. You can often remain in the house for a rear addition. The schedule says when the existing wall is opened. The workmanship warranty is two years. The engineer\'s drawings stay in the closeout with the inspection record. Payments follow the inspections, not a calendar guess. If a floodplain worksheet says the addition would force the rest of the house up, you hear that before the footing is dug, and the scope is rewritten or stopped. Neighbors with a different flood zone do not set your worksheet. The office address on the permit is the one that does.' },
                ],
            },
        ],
        faqs: [],
    },
    '/services/kitchen-remodeling/venice/': {
        sections: [
            {
                h2: 'A Venice Island kitchen versus an inland one',
                blocks: [
                    { p: 'On the island, the common kitchen is a single working wall in a ranch on a slab, close enough to the Gulf that hinges and faucets see salt air. The useful question is whether the sink stays. If it stays, cabinet doors and a new top can be the job, and the permit question is whether any new circuit or hood duct is added. If the sink moves to an island, the slab is cut, the county or the city sees a plumbing inspection, and the Sarasota market minor-kitchen figure of $28,579 no longer describes the scope. That figure keeps the sink.' },
                    { p: 'Inland, the houses are newer and the associations are stricter about hours, parking, and dumpsters. The slabs are still slabs. An island sink is still plumbing. The difference is the calendar and the architectural letter, not the waterproofing of a sink base. Swollen particleboard under a sink is replaced in both places. Refacing a soft box is refused in both places.' },
                    { p: 'Appliances are coordinated, not guessed. A refrigerator that moves needs a circuit where it lands. A hood that actually vents needs a duct path that does not collide with the cabinet above the range. Those lines are on the proposal next to the cabinet price. Allowances hold the counter, the faucet, and the hardware until you choose them. The template for stone or laminate is taken after the boxes are standing. Closeout includes the two-year workmanship warranty under CGC1542451 and the product warranties.' },
                    { p: 'Plan review time is the city\'s or the county\'s, not ours. Venice has said minor reviews can be short and single-family reviews longer, and that the documents have to be clear. We submit a set that matches the scope so the review is about the kitchen, not about missing pages. Unincorporated addresses do not get a city stamp. That split is the first line of the proposal. Stone or laminate is an allowance until you choose it, and the template waits until the boxes are in. That sequence is the same on the island and inland. What changes is the permit desk and the hardware spec, not the order of the work. A hood that only recirculates is not the same as a hood with a duct to the outside, and the proposal says which one was drawn. A recirculating hood is not ductwork. The duct path is drawn before the cabinet above the range is ordered.' },
                ],
            },
        ],
        faqs: [],
    },
    '/services/bathroom-remodeling/venice/': {
        sections: [
            {
                h2: 'Island baths and inland baths are not the same job',
                blocks: [
                    { p: 'Venice Island hall baths are small, slab-built, and often still arranged around a tub. The conversion question is whether the new shower can use that drain. If it can, the alcove stays and the membrane, valve, and tile are the work. If you want the shower wider, a wall and a new trap are in the permit. Salt air means the trim and the valve finish are specified for the coast. A fan that ends in the attic is corrected, because the island humidity will find it.' },
                    { p: 'Inland active-adult houses usually have more floor area and a request for a lower entry. Curbless is offered when the slab can be recessed. When it cannot, a low curb is the buildable shower, and the proposal names the height. Grab-bar blocking is installed while the wall is open. Association hours decide the start time. They do not decide whether the membrane is inspected. It is.' },
                    { p: 'The Sarasota market figures sit beside those choices, not on top of them. $26,113 still includes a tub. $41,630 is one accessible 5-by-7 room. $80,449 expands a bath to about 100 square feet. A Venice primary that is none of those is priced from the room. City permits stay at 401 West Venice Avenue. County permits stay with Sarasota County. The warranty is two years of workmanship, and the valve, membrane, and glass keep their own warranties in the closeout package.' },
                    { p: 'Condos on the island add the association and, where the stack or the slab is common, the statutory limits on material alterations. We do not core a post-tensioned slab to chase a new drain. Many island baths are successful because the fixtures stay on their centers and the waterproofing is what changes. That is a complete project. It does not need a moved toilet to be worth doing. Tile is chosen for a wet Florida room: a surface that can be cleaned, a grout joint that is not a sponge, and a slope that actually reaches the drain. Those choices are in the allowance, with a number you can shop, not a guess that collapses at the showroom. The same allowance rule covers the vanity top. You can approve the layout while the slab choice waits. Glass, if the bath has a new window on the island, follows the wind-borne debris rule for that wall and is not assumed to be a stock window. The approval for that opening is named in the permit set. If there is no new window, that line is absent and the bath stays an interior permit. The city or the county still inspects the plumbing either way. Both inspections are scheduled.' },
                ],
            },
        ],
        faqs: [],
    },
    '/guides/kitchen-remodel-cost/': {
        sections: [
            {
                h2: 'How to use the Sarasota figures without fooling yourself',
                blocks: [
                    { p: 'Read the project description before you compare a bid to $28,579, $81,115, or $161,192. If your sink moves, your wall opens, or your glass has to be impact-rated, you are no longer looking at the report\'s minor kitchen. If your allowance for counters is a stone that the upscale project includes and the midrange project does not, compare the upscale row, not the cheaper one. The Journal of Light Construction says small scope differences change the price. That sentence is the useful part of the report for a Florida slab house.' },
                ],
            },
        ],
        faqs: [],
    },
    '/guides/bathroom-remodel-cost/': {
        sections: [
            {
                h2: 'How to use the three Sarasota bath rows',
                blocks: [
                    { p: 'Use $26,113 when the room is small and the tub stays. Use $41,630 when you are comparing a defined accessible update of that same small room, including a zero-threshold shower. Use $80,449 when the room is growing toward 100 square feet with a separate shower and a freestanding tub. A curbless remodel of a larger primary, a walk-in tub, or a tub-to-shower conversion in a Venice or Tampa alcove is none of those three drawings. Price it from the drains and the floor. The report is the benchmark. The proposal is the number you can sign.' },
                    { p: 'Resale recovery on the Sarasota rows is 73.8 percent, 56.2 percent, and 38.2 percent. That is the report\'s resale value divided by its job cost. It is not an appraisal of your house and it is not an insurance credit. Wind-mitigation credits, if an insurer offers them, come from the envelope, not from the tile.' },
                ],
            },
        ],
        faqs: [],
    },
};
