// Trade-specific permit and payment copy for the 25 service hubs.
// Facts already used on the site: Fla. Stat. § 553.79, Florida Building Code,
// city vs unincorporated county, DBPR specialty licenses, CGC1542451,
// two-year workmanship warranty, and financing only after a written scope.

export const hubTradeCopy = {
    'kitchen-remodeling': {
        permit: [
            'A kitchen that moves a sink, a gas range, or a circuit is an alteration under Florida Statutes § 553.79. The plumbing filing covers the supply and the drain, including a slab cut when the sink leaves its center. The electrical filing covers a new circuit. A gas move is filed with the gas work, not folded into the cabinet note. Cabinets and a counter that stay on the same centers, with no system change, are a smaller scope, and the proposal says which one you are buying.',
            'Inside Tampa, St. Petersburg, Clearwater, or the City of Sarasota, the city reviews a kitchen. A Tampa mailing address in unincorporated Hillsborough is a Hillsborough County filing. The rough plumbing and the rough electrical are inspected before the boxes cover them. The final inspection is after the fixtures are set. Brothers Remodelers files that set under CGC1542451. A licensed plumbing partner and a licensed electrical partner do those trades.',
        ],
        pay: [
            'The kitchen price is a line-item proposal after the walkthrough. Cabinets and stone are allowances, not a guess. Money follows a milestone you can see on that job: the permit is in hand, the rough inspections have passed, the boxes are set, the stone is templated and installed, and the final inspection is closed.',
        ],
    },
    'bathroom-remodeling': {
        permit: [
            'A new shower valve, a new pan, or a new circuit in a bathroom is plumbing or electrical work, and § 553.79 is why that alteration is permitted. The inspection that matters in a wet room is the waterproofing, before tile covers the membrane and the slope to the drain. A bath fan that is part of the mechanical change is on the same permit path. Paint and a vanity that never open the wall are a refresh, and the proposal names them that way.',
            'The city reviews a bathroom inside Tampa, St. Petersburg, Clearwater, or Sarasota. Unincorporated Pinellas, including Palm Harbor, is a Pinellas County plumbing review. A licensed plumbing partner does the wet-wall piping. Brothers Remodelers holds CGC1542451, files the permit, and books the waterproofing inspection and the final. The two-year workmanship warranty covers how the pan and the wall were built.',
        ],
        pay: [
            'A bathroom proposal lists the pan, the valve, any slab cut, the membrane, and the tile as separate lines. Payment follows those milestones: demolition of the wet wall, the rough plumbing inspection, the waterproofing inspection, tile and glass, then the final.',
        ],
    },
    windows: {
        permit: [
            'Replacing a window is an alteration of the opening, so Florida Statutes § 553.79 requires a building permit. In a wind-borne debris region the submittal includes the Florida product approval for that wall’s design pressure, for laminated impact glass or for an approved shutter. The inspector checks the unit that was approved, not a similar size from stock. These five counties are outside the high-velocity hurricane zone. A Miami-Dade notice of acceptance is used on a house here only when that approval also covers the address.',
            'Tampa, St. Petersburg, Clearwater, and the City of Sarasota review openings inside the city. Unincorporated Sarasota County reviews a house outside the city limits, and Venice Island is not the same desk as an inland Sarasota mailing address. Brothers Remodelers files the window permit under CGC1542451. There is no mechanical permit for a window. The inspection is of the flashed opening.',
        ],
        pay: [
            'Window money follows the opening, not a room finish. The proposal is written after every unit is measured. A payment lines up with the permit that carries the product approval, with the day the openings are installed and flashed, and with the passed inspection. Impact glass and an approved shutter are different lines.',
        ],
    },
    hvac: {
        permit: [
            'Changing an air conditioner is a mechanical alteration, and § 553.79 is why a full replacement needs a mechanical permit. A licensed air-conditioning contractor does that work. Brothers Remodelers coordinates the scope and the schedule under CGC1542451 and does not claim the mechanical license. You can confirm the partner on the DBPR license search. The city or county mechanical inspector looks at a replacement before the system is left in service. A repair of a failed part is the AC repair page, not this permit.',
            'Inside city limits the mechanical desk is the city. In unincorporated Pasco it is Pasco County. Equipment in a mapped flood hazard area has to sit at the elevation that zone requires. That elevation comes from the survey. A condenser swap by itself is not a FEMA substantial improvement. If the replacement is priced with a larger remodel, those costs are looked at together.',
        ],
        pay: [
            'The replacement proposal comes after the load and the duct check, not after a nameplate guess. Payment follows the mechanical milestones: the permit, the change-out, and the inspection that includes startup. A condenser-only swap and a full air-handler change are different scopes and different draws.',
        ],
    },
    'home-additions': {
        permit: [
            'An addition is new structure, so the building department reviews drawings under the Florida Building Code for the wind at that parcel. The inspection sequence is the structure, not a finish list: foundation, framing, rough plumbing and electrical where the new room has them, insulation, and a final. A Florida design professional signs the structural drawings the department requires. Brothers Remodelers builds to those drawings under CGC1542451.',
            'Zoning comes before the footing. Setbacks and lot coverage are the city or the county that has the parcel. Tampa and St. Petersburg each have their own addition page for that desk. If the house is in a mapped flood zone, FEMA substantial improvement can pull the existing house into the flood rules, and that is checked before the permit is filed. New openings in a wind-borne debris region carry a Florida product approval for that wall.',
        ],
        pay: [
            'Addition payments follow the inspections, because that is how the work is actually released. The draws match the foundation inspection, the dried-in tie-in to the existing roof, the rough-trade inspections, and the final. A dried-in shell and a finished room are different proposals.',
        ],
    },
    'general-contracting': {
        permit: [
            'A whole-house remodel is not one permit with one inspection. Florida Statutes § 553.79 is why each altered system is filed: building for the structure and the rooms, plumbing where water moves, electrical where a circuit is added, mechanical where the air conditioner changes, and gas where a fuel line moves. Brothers Remodelers files that set under CGC1542451 and keeps the inspection order. Licensed partners do the mechanical, plumbing, and electrical work. Their licenses stay on the DBPR search.',
            'The city reviews the set inside Tampa, St. Petersburg, Clearwater, Sarasota, or Bradenton. The county reviews it in unincorporated Hillsborough, Pinellas, Pasco, Manatee, or Sarasota. Historic districts and HOA architectural review can sit in front of that filing. They do not replace it. The closeout is the passed finals and the product paperwork, with a two-year workmanship warranty.',
        ],
        pay: [
            'General-contracting draws follow the inspections in the permit set, not a calendar. A typical sequence on a whole-house job is the permit in hand, demolition, rough inspections, insulation and drywall after those inspections, finishes, and the finals. Each draw is in the proposal as a milestone you can walk.',
        ],
    },
    'accessory-dwelling-units': {
        permit: [
            'An accessory dwelling is a second place to cook, bathe, and sleep, and it is permitted only where that city or county allows the use. A garage that opens into the house with no kitchen is living space, not an ADU, and the permit is a change of the garage rather than a second dwelling. Both still need a building permit. Plumbing, electrical, and mechanical filings are added when the unit has a kitchen, a bath, or its own air conditioner. Licensed partners do those trades.',
            'The City of Tampa has its own ADU page because the city map decides the lot before a unit is drawn. Unincorporated Hillsborough is a different zoning desk. Brothers Remodelers files the building permit under CGC1542451. The inspections follow the work: slab or floor, framing of the old garage opening, rough trades, and a final for the new use. The two-year workmanship warranty covers that construction.',
        ],
        pay: [
            'ADU payments follow the change-of-use inspections. The proposal separates zoning approval, the building permit, the rough plumbing and electrical inspections, and the final. A garage converted to a bedroom without a kitchen is a shorter milestone list than a unit with a bath.',
        ],
    },
    plumbing: {
        permit: [
            'Plumbing work that alters the water, the drain, or the gas is permitted under § 553.79. A licensed plumbing contractor does that work. Brothers Remodelers coordinates the scope under CGC1542451 and does not claim the plumbing license. The rough inspection happens while the pipes are still open, which on a slab house is before the trench is patched. The final inspection is after the fixtures are set and the lines hold.',
            'A Tampa house inside the city is a city plumbing review. A Brandon or Riverview address in unincorporated Hillsborough is the county. A water-heater change and a whole-bath repipe are different filings, and the proposal says which one was applied for. The two-year workmanship warranty covers the installation the partner made under our scope.',
        ],
        pay: [
            'Plumbing payments follow the open-pipe inspections, because that is the work you can still see. The draws match the permit, the rough inspection, the patch of the slab where a trench was cut, and the final with the fixtures set. A repair of one valve and a repipe are not the same draw schedule.',
        ],
    },
    electrical: {
        permit: [
            'Electrical work beyond replacing a device needs a permit and an inspection under § 553.79. A licensed electrical contractor does that work. Brothers Remodelers coordinates the scope under CGC1542451. The rough inspection is while the wiring is open. A panel change is inspected before the cover is treated as finished, and a service change can also need the utility’s disconnect. That utility step is not a building-department inspection.',
            'The city electrical desk reviews a house inside St. Petersburg or Clearwater. Unincorporated Pinellas, including Palm Harbor, is Pinellas County. A new circuit for a range and a panel upgrade are different permits. Both are on the DBPR-licensed partner, and both are named in the proposal. The two-year workmanship warranty covers the installation in that scope.',
        ],
        pay: [
            'Electrical draws follow the inspection that proves the work. A device swap that needs no permit is a single completed visit. A rewire or a panel is paid when the permit is issued, when the rough inspection passes, and when the final passes.',
        ],
    },
    doors: {
        permit: [
            'An exterior door replacement is an alteration of the opening, so it needs a building permit under § 553.79. The submittal carries the Florida product approval for the design pressure of that wall when the house is in a wind-borne debris region. Impact-rated doors and an approved shutter over a standard door are the two code paths, and the inspector looks for the path that was filed. An interior door that does not change the envelope is not that permit.',
            'The City of Clearwater reviews a door inside Clearwater. Unincorporated Manatee is Manatee County. These counties are outside the high-velocity hurricane zone, so a Miami-Dade notice of acceptance is used only when it also covers the design pressure at the address. Brothers Remodelers files the door permit under CGC1542451. The inspection is the flashed threshold and the unit that matches the approval.',
        ],
        pay: [
            'Door payments follow the opening. The proposal is written after the opening is measured and the approval is chosen. A draw lines up with the permit, with the installation and flashing, and with the passed inspection. An entry door and a sliding glass door are separate lines when both are in the scope.',
        ],
    },
    'commercial-construction': {
        permit: [
            'A tenant build-out is a commercial alteration under the Florida Building Code, filed with the city or the county that has the suite. The building permit covers the rooms, the egress, and the restroom when those change. Electrical and mechanical work are separate trade permits, done by licensed partners, not by a general contractor acting as those trades. Brothers Remodelers files the building scope under CGC1542451 and coordinates the inspections the reviewer lists.',
            'A shop in unincorporated Pasco is Pasco County. An office inside the City of Sarasota is the city. Landlord review can be required before the building department accepts the set. It is not a substitute for the permit. Inspections follow what the drawings change: framing of new walls, rough electrical and mechanical, and a final for the space that will be occupied.',
        ],
        pay: [
            'Commercial draws follow the inspections in the tenant permit, plus any landlord walkthrough the lease requires. The proposal names the permit milestone, the rough-trade inspections, and the final. A white-box and a finished office are different draw lists.',
        ],
    },
    'concrete-foundations': {
        permit: [
            'A footing, a grade beam, or a structural slab is building work, and the inspection that matters is the reinforcement, before the concrete covers it. Florida Statutes § 553.79 is why that pour is permitted. The inspector looks at the steel and the forms the drawings called for. Brothers Remodelers schedules that inspection under CGC1542451. A driveway that only meets the street is a different review, on the driveway page, and it is not this structural inspection.',
            'The city inspects a footing inside Tampa. Unincorporated Hillsborough inspects one outside the city limits. The two-year workmanship warranty covers the forming and the placement in the scope. Mix and reinforcement are what the permit set already required. This page does not add a test result that was not in the inspection.',
            'A structural pour in Florida is documented while it can still be seen. The forms, the steel, and the inspection photo are the record. After the truck leaves, the only proof of what is in the footing is that inspection. We do not cover steel that has not been looked at. A patio slab that is not part of the house structure is not this inspection, and it is not described as a foundation. If the pour is a grade beam under an addition, the addition page is the structure around it and this page is the concrete the inspector sees first.',
        ],
        pay: [
            'Structural concrete is paid around the inspection you cannot repeat after the pour. The proposal draws at the permit, at the passed reinforcement inspection, and at the completed placement. A footing and a non-structural patio slab are different milestones.',
        ],
    },
    solar: {
        permit: [
            'Solar is a licensed electrical scope. A licensed solar partner does the array and the electrical work. Brothers Remodelers coordinates the roof check and the schedule under CGC1542451 and does not claim the electrical license. The building and electrical permits, plus the utility interconnection, are the path already named for this work. The interconnection is an agreement with the utility. It is not the building inspector’s final.',
            'The city reviews an array inside St. Petersburg. Unincorporated Sarasota County reviews one outside the city. The roof structure is looked at before the array is mounted, because the attachment is what the permit is really checking. The two-year workmanship warranty covers the installation in our scope. The equipment warranty is the manufacturer’s.',
        ],
        pay: [
            'Solar payments follow the permit path, not a panel count. The proposal draws when the permits are in, when the array is mounted and the electrical inspection has passed, and when the utility interconnection is the remaining step the agreement describes.',
        ],
    },
    pools: {
        permit: [
            'A pool is building, plumbing, and electrical work, and § 553.79 is why those permits are filed. A licensed pool contractor does the pool trade. Brothers Remodelers coordinates the scope under CGC1542451. The inspections include the structure of the shell and the barrier. The barrier inspection is before the pool is filled. That order is the Florida requirement already stated for this work. The electrical bonding is the licensed electrical partner’s inspection, not a general contractor’s.',
            'The City of Bradenton reviews a pool inside the city. Unincorporated Manatee reviews one in the county. Screen enclosures over the pool are a separate structure permit when the frame is new. A re-screen of an existing frame is a smaller question, confirmed with the same department. The two-year workmanship warranty covers the installation in the scope.',
        ],
        pay: [
            'Pool payments follow the inspections that have to pass before the next stage. The proposal names the permit, the shell inspection, the plumbing and electrical inspections, the barrier inspection, and the fill. Those are the milestones.',
        ],
    },
    pergolas: {
        permit: [
            'An attached pergola or a structure with a roof the department treats as a building is a permit. A small freestanding shade that the same department does not treat as a structure may not be. We ask that desk before we dig, and the proposal says which answer we got. When a permit is required, the inspection is the footing and the connection, under the Florida Building Code wind design for the address. Brothers Remodelers files that permit under CGC1542451.',
            'A pergola inside the City of Tampa is a city review. One in unincorporated Pasco is the county. Posts are anchored to footings sized for the wind at the parcel. This page does not print a footing depth. The two-year workmanship warranty covers the anchorage and the frame in the scope.',
        ],
        pay: [
            'When the pergola needs a permit, payment follows the footing inspection and the completed frame. When the department says no permit is required, the proposal is a single completed installation, and it says so. The two cases are not the same draw.',
        ],
    },
    driveways: {
        permit: [
            'A driveway apron that meets the public street can be a right-of-way review by the city or the county that owns the road, separate from a building permit for the house. A slab that stays inside the lot is not automatically that review. We confirm which desk has the apron before the base is placed. Where a permit or a right-of-way approval is required, the inspection is the base and the forms, before the concrete covers them. Brothers Remodelers files what that desk asks for under CGC1542451.',
            'The City of Tampa and Hillsborough County do not share one driveway desk. The same is true in Sarasota. Concrete has to cure before it is driven on. The cure is the material’s, and the written schedule says when the drive can be used. The two-year workmanship warranty covers the base and the placement in the scope.',
        ],
        pay: [
            'Driveway payments follow the base, not the color of the concrete. The proposal draws when any right-of-way approval is in hand, when the base is inspected or approved as the scope required, and when the placement is finished. A paver drive and a concrete drive are different lines.',
        ],
    },
    flooring: {
        permit: [
            'A finish-only floor, tile or plank on an existing slab, usually does not need a building permit. The moment the floor job moves a toilet, opens a drain, or adds a circuit, that part is plumbing or electrical and it is permitted under § 553.79 by the licensed partner for that trade. Brothers Remodelers says which of those is in the scope before the old floor comes up. Asbestos-suspect material is a stop. We do not grind through it.',
            'No city building department inspects a typical plank install. The city does inspect a plumbing rough if the bathroom floor included a moved flange. That split is why the proposal lists floor finish and any trade permit as separate lines. The two-year workmanship warranty covers the floor installation. The product warranty is the manufacturer’s.',
        ],
        pay: [
            'Flooring payments follow the prep, because a slab in Florida is the work under the finish. The proposal draws when the moisture check and any removal are done, when the floor is installed, and when a trade inspection has passed if a fixture moved. A coating is the epoxy page, not this draw.',
        ],
    },
    stucco: {
        permit: [
            'A full stucco installation on a wall is typically a building permit, because it is the exterior weather barrier. A small patch usually is not, and we confirm that with the city or county before we start. On a frame wall the inspection, when there is one, is the water-resistive barrier and the weep, not only the finish coat. On a block wall the coat is applied to the masonry the drawings describe. Those are different assemblies, and the proposal does not treat them as one.',
            'The City of St. Petersburg reviews a full reclad inside the city. Unincorporated Pinellas reviews one outside it. Brothers Remodelers files the installation permit under CGC1542451 when the department requires it. The two-year workmanship warranty covers the application in the scope. Hairline cracks that are the nature of stucco are not written up as a failed inspection.',
        ],
        pay: [
            'Stucco payments follow the coats, because each coat has to cure before the next. When a permit applies, the first draw is the permit and the lath or the block prep. Later draws are the brown coat and the finish coat after cure. A patch with no permit is a completed repair, one draw.',
        ],
    },
    drywall: {
        permit: [
            'New drywall inside a permitted remodel is covered by that building permit. The inspection that has to pass first is the one the department lists before the board goes up, often the insulation inspection on an addition or a gutted room. A patch in a room that is not otherwise permitted usually needs no permit of its own. Brothers Remodelers does not pull a drywall-only permit for a stain repair. If the drywall is closing a plumbing or electrical rough, those inspections happen first, by the licensed partner.',
            'The city or the county that issued the parent permit is the inspector. A Tampa gut is the city. An unincorporated Wesley Chapel gut is Pasco County. The two-year workmanship warranty covers the hanging and the finish in the scope. It does not cover a later leak that was not in the room when we closed the wall.',
        ],
        pay: [
            'Drywall payments follow the close-in. On a permitted room the draw is after the prior inspection has passed, then when the board is hung, then when the finish coat is sanded. A small patch is one completed visit.',
        ],
    },
    'ac-repair': {
        permit: [
            'Most repairs of a failed part do not need a mechanical permit. Replacing the system does, and that permit is described on the HVAC page, not here. A licensed air-conditioning contractor diagnoses and repairs the unit. Brothers Remodelers coordinates the visit under CGC1542451 and does not claim the mechanical license. If the diagnosis shows the repair would be a system change, we stop and write the replacement scope before any permit is filed.',
            'The city or county is not inspecting a capacitor or a drain cleaning. They do inspect a change-out. The proposal says which visit you are buying. The two-year workmanship warranty covers the repair that was made. It does not extend the life of the rest of an old system.',
        ],
        pay: [
            'A repair is paid when the failed part has been diagnosed and the repair is done, one completed visit, unless the diagnosis itself was the scope. A replacement, if you choose it, is a separate proposal with the mechanical-permit milestones on the HVAC page.',
        ],
    },
    'garage-doors': {
        permit: [
            'A garage door replacement generally needs a permit because the door is the largest opening in the wall. Florida Statutes § 553.79 covers that alteration. Since July 2026 the same law lets a department exempt some single-family work under $7,500 on written request, outside flood hazard areas, and departments differ on whether a door qualifies. In a wind-borne debris region the door needs a Florida product approval for the design pressure at the address, or another approved protection the code allows for that opening. These five counties are outside the high-velocity hurricane zone. The inspector checks the approved door, the track as installed, and the wind rating that was filed. Brothers Remodelers files the permit under CGC1542451.',
            'The City of Sarasota reviews a door inside the city. Unincorporated Sarasota County reviews one outside it. A spring repair on an existing approved door is not the same filing as a new door, and we confirm that with the department before we order. The two-year workmanship warranty covers the installation.',
        ],
        pay: [
            'Garage-door payments follow the opening. The proposal is written after the opening is measured and the design pressure is matched to an approval. Draws line up with the permit, the installation, and the passed inspection. A single-car door and a two-car door are different lines.',
        ],
    },
    'epoxy-flooring': {
        permit: [
            'A garage floor coating usually does not need a building permit. The work is a finish on an existing slab, after the concrete is ground and tested for moisture. If the job becomes a structural repair of the slab, that repair is the concrete permit, inspected before it is covered, and it is written as its own scope. Brothers Remodelers does not file a coating as if it were a footing. CGC1542451 is the license on the installation. There is no plumbing or electrical permit in a coating that does not move a drain or a circuit.',
            'No city building inspector walks a typical flake floor. The check that matters is the moisture test and the grind, before the coating goes down, and that check is in the proposal rather than on a permit card. The two-year workmanship warranty covers the coating installation. The system’s cure is the manufacturer’s, and the schedule says when tires can sit on it.',
        ],
        pay: [
            'Epoxy payments follow the prep, because the coating fails when the slab was not ready. The proposal draws when the grind and the moisture test are done, and when the coating is finished and cured for use. A patio coating and a garage bay are separate lines when both are in the job.',
        ],
    },
    painting: {
        permit: [
            'Interior and exterior painting usually needs no building permit. The city or county is not inspecting a coat of paint. An HOA may still have to approve an exterior color, and that review is the association’s, not a building permit. If the paint job includes replacing rotten wood, stucco, or drywall, that repair is the permit question for that trade, and it is written separately. Brothers Remodelers does not pull a painting permit for a color change under CGC1542451.',
            'Lead-safe work is whatever the law requires for the house we find. This page does not invent a year or a test result. The two-year workmanship warranty covers the preparation and the paint in the scope. The product warranty is the manufacturer’s.',
        ],
        pay: [
            'Paint payments follow the prep and the coats. Exterior work is drawn when the washing and the repairs are done, and again when the finish coat is complete, because a coat has to dry before the next. Interior rooms can be one completed scope per room in the proposal.',
        ],
    },
    fencing: {
        permit: [
            'Most Tampa Bay cities and counties require a fence permit. The review is the height, the lot line, and the material the department allows, and we do not print a height on this page because the rule is the one at that address. A pool barrier is a separate inspection from a yard fence. The barrier has to pass before a pool is used, and the product and the gate are what the inspector checks. Brothers Remodelers files the fence permit under CGC1542451.',
            'The City of Clearwater reviews a fence inside the city. Unincorporated Pinellas reviews one in Palm Harbor. A utility locate is done before posts are dug. The locate is not the building inspection. The inspection is the fence the permit described. The two-year workmanship warranty covers the posts and the panels in the scope.',
        ],
        pay: [
            'Fence payments follow the permit and the posts. The proposal draws when the permit is issued, when the posts are set, and when the inspection has passed. A wood privacy fence and a pool-barrier gate are different lines.',
        ],
    },
    gutters: {
        permit: [
            'Gutters usually do not need a building permit. They are not a roof replacement, and this page does not sell one. The city is not inspecting a downspout. If the eave is soft and the fascia has to be opened or replaced, that carpentry is called out in the scope and we confirm with the department whether the opened wall needs a permit. Brothers Remodelers does the gutter scope under CGC1542451. The two-year workmanship warranty covers the hanging and the outlets.',
            'Water has to leave the foundation. The downspout location is part of the gutter scope, written after we see the eave. A Tampa house and a Sarasota house use the same rule about permits. Neither city’s building department is the reason a gutter is sized. The roof edge is.',
        ],
        pay: [
            'Gutter payments follow the eave. The proposal is written after the eaves and any fascia repair are measured. A draw is the completed hanging, including outlets, and a separate draw only if fascia repair was its own line.',
        ],
    },
};
