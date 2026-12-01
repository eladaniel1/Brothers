import { Link } from 'react-router-dom';
import { batch2 } from '@/data/hubBatch2';
import { batch3 } from '@/data/hubBatch3';
import { batch4 } from '@/data/hubBatch4';
import { batch5 } from '@/data/hubBatch5';

const FBC = 'https://floridabuilding.org/';
const PERMIT = 'https://www.flsenate.gov/Laws/Statutes/2026/553.79';
const DBPR = 'https://www.myfloridalicense.com/';
const FEMA = 'https://www.fema.gov/glossary/substantial-improvement';
const SAFE = 'https://mysafeflhome.com/';
const HILLS = 'https://www.hillsboroughcounty.org/';
const TAMPA = 'https://www.tampa.gov/';
const PIN = 'https://pinellas.gov/';
const STPETE = 'https://www.stpete.org/';
const CLEAR = 'https://www.myclearwater.com/';
const PASCO = 'https://www.pascocountyfl.net/';
const MAN = 'https://www.mymanatee.org/';
const SARGOV = 'https://www.scgov.net/';
const SARCITY = 'https://www.sarasotafl.gov/';
const COST = '/guides/remodeling-cost-tampa-bay/';
const PERMITGUIDE = '/guides/remodeling-permits-tampa-bay-sarasota/';
const FEMA_GUIDE = '/guides/fema-50-percent-rule/';
const FIN = '/financing/';

const sources = [
    [FBC, 'Florida Building Commission', 'Publishes the Florida Building Code, including the wind-borne debris region and the product-approval program.'],
    [PERMIT, 'Fla. Stat. § 553.79', 'Requires a permit to construct, enlarge, alter, or repair a building, and to alter electrical, plumbing, mechanical, or gas systems.'],
    [DBPR, 'Florida DBPR', 'The license search for certified and registered contractors, including general and specialty categories.'],
    [FEMA, 'FEMA, substantial improvement', 'Defines substantial improvement, the work that triggers floodplain rules when the cost meets the threshold in a mapped flood zone.'],
    [SAFE, 'My Safe Florida Home', 'State program for wind-mitigation inspections and opening-protection grants, when funds are open.'],
    [HILLS, 'Hillsborough County', 'Building services for unincorporated Hillsborough County.'],
    [TAMPA, 'City of Tampa', 'Building permits inside the city limits.'],
    [PIN, 'Pinellas County', 'Building services for unincorporated Pinellas County, including Palm Harbor.'],
    [STPETE, 'City of St. Petersburg', 'Building permits inside St. Petersburg.'],
    [CLEAR, 'City of Clearwater', 'Building permits inside Clearwater.'],
    [PASCO, 'Pasco County', 'Building permits in unincorporated Pasco County.'],
    [MAN, 'Manatee County', 'Building permits in unincorporated Manatee County.'],
    [SARGOV, 'Sarasota County', 'Building permits in unincorporated Sarasota County.'],
    [SARCITY, 'City of Sarasota', 'Building permits inside the City of Sarasota.'],
];

const answers = {
    'kitchen-remodeling': 'Brothers Remodelers rebuilds kitchens in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota. In Florida, moving plumbing, wiring, or a gas line needs a permit from your city or county. We handle that filing, and you see the full scope before anyone opens a wall.',
    'bathroom-remodeling': 'Brothers Remodelers rebuilds bathrooms in Tampa Bay and Sarasota. In Florida, a new shower pan, valve, or circuit needs a permit from your city or county. The wet wall is waterproofed before any tile goes on, and you see the scope before demolition.',
    'windows': 'Brothers Remodelers installs impact windows in Tampa Bay and Sarasota. Laminated impact glass resists wind-borne debris where the Florida Building Code puts the house in that region. A standard window with an approved shutter is the other code path. The product needs a Florida product approval for that wall, and we file the permit with your city or county.',
    hvac: 'Brothers Remodelers coordinates air-conditioning replacement across Tampa Bay and Sarasota. A licensed air-conditioning contractor does the mechanical work. Changing the whole system needs a mechanical permit from your city or county, and you see that scope before any equipment is ordered.',
    'home-additions': 'Brothers Remodelers builds room additions in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota. An addition is new structure, so your city or county reviews it under the Florida Building Code. Wind design follows your address, and flood rules apply when the map says they do.',
};

const extraFaqs = {
    'kitchen-remodeling': [
        ['What does the Florida Building Code change in a kitchen?', 'The Florida Building Code is the code the city or county enforces. Moving a sink, a gas range, or a circuit is an alteration of plumbing, gas, or electrical work, so it is permitted. Cabinets and a counter that stay on the same centers, with no system change, are a different scope. We write which one you are buying.'],
        ['Are Tampa Bay and Sarasota in the high-velocity hurricane zone?', 'No. The high-velocity hurricane zone is Miami-Dade and Broward. Hillsborough, Pinellas, Pasco, Manatee, and Sarasota are outside it. Many addresses here are still in a wind-borne debris region, so a new window over the sink has to meet opening protection. We design to the address and the debris region that applies there.'],
        ['Who permits a kitchen in Tampa versus unincorporated Hillsborough?', 'Inside the City of Tampa the building department is the city. A Tampa mailing address in unincorporated Hillsborough County is the county. The same split exists for St. Petersburg, Clearwater, and the City of Sarasota versus their counties. We file with the authority that has the parcel.'],
        ['Does a kitchen remodel trigger the FEMA 50 percent rule?', 'Only if the house is in a mapped flood hazard area and the cost of the work, together with other improvements, meets FEMA’s substantial-improvement threshold. A kitchen by itself often stays under that line. The survey and the flood reviewer establish the elevation. Our FEMA guide explains how the test works.'],
        ['Do new kitchen windows need Florida product approval?', 'When the opening is replaced in a wind-borne debris region, the window needs an approval the Florida Building Code accepts for that wall’s design pressure. A similar size from a different approval is not a substitution. We specify the product in the permit set.'],
        ['Who does the plumbing and electrical in the kitchen?', 'Licensed plumbing and electrical partners do that work. Brothers Remodelers handles the permit, the schedule, and the scope. Their specialty licenses stay theirs.'],
        ['Can I finance a kitchen remodel?', 'You can, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. You see the scope first. The lender sets the terms.'],
        ['Which kitchen pages already exist for a city?', 'There are city pages for Venice and for Palm Harbor, plus the hub you are on. Cabinet refacing is a separate page when the boxes stay.'],
    ],
    'bathroom-remodeling': [
        ['What does the Florida Building Code require in a shower?', 'Your building department expects a waterproofed wet wall and a pan that slopes to the drain before tile goes on. Changing the valve, adding a circuit, or upgrading the fan is plumbing, electrical, or mechanical work, and § 553.79 is why it needs a permit.'],
        ['Is a tub-to-shower conversion a permit?', 'When the valve, the pan, or the circuits change, yes. The tub-to-shower, walk-in shower, and walk-in tub pages describe those scopes. The city or county that has the address reviews the permit.'],
        ['Are these counties in the high-velocity hurricane zone?', 'No. Miami-Dade and Broward are the high-velocity hurricane zone. Tampa Bay and Sarasota are outside it. A new bathroom window can still fall in a wind-borne debris region and need opening protection. We check the address.'],
        ['How does humidity affect a Florida bathroom?', 'The air conditioner and the bath fan are what keep a wet room dry after a shower. A fan that is below the airflow the code expects, or a shower with no membrane, is how tile fails in this climate. We specify both before tile is ordered.'],
        ['Does a bathroom remodel hit the 50 percent flood rule?', 'Only when the house is in a mapped flood hazard area and the cost of the improvements reaches FEMA’s substantial-improvement threshold. One bathroom usually stays under it. The flood reviewer applies the local rule to the building’s value.'],
        ['Who is licensed for the wet-wall plumbing?', 'A licensed plumbing partner does the plumbing. Brothers Remodelers holds the general contractor scope, files the permit, and coordinates the inspections. The plumbing license belongs to that partner.'],
        ['Can I finance a bathroom remodel?', 'Yes. Service Finance, Ygrene, Renew Financial, and GreenSky are the partners, subject to credit approval. You see the scope before anyone talks about a payment.'],
    ],
    windows: [
        ['When does an impact window become the code path?', 'When the wall is in a wind-borne debris region under the Florida Building Code. That region is separate from the high-velocity hurricane zone. Tampa Bay and Sarasota are outside the high-velocity zone, and many houses here are still in the debris region. Laminated impact glass is one compliant path. An approved shutter over a standard window is the other.'],
        ['What is a Florida product approval?', 'It is the approval the Florida Building Code uses for an impact window, a door, or a shutter. The product has to be approved for the design pressure of the wall it goes in. A Miami-Dade notice of acceptance is the high-velocity hurricane zone path. On a Tampa Bay or Sarasota wall we use a Florida product approval that matches the site, and an NOA only when that approval also covers the address.'],
        ['Do impact windows qualify for a wind-mitigation discount?', 'Opening protection is one of the items My Safe Florida Home and a wind-mitigation inspection can record, when the program is funded. Any discount is the insurer’s decision after that inspection. We install the specified product. We do not quote a premium.'],
        ['Who permits impact window replacement?', 'The city, if the house is inside Tampa, St. Petersburg, Clearwater, Sarasota, or another city. The county, if it is unincorporated. § 553.79 is why a replacement opening needs a permit. We file it and book the inspection.'],
        ['Are Tampa Bay impact windows the same specification as Miami?', 'No. Miami-Dade and Broward are the high-velocity hurricane zone, with their own test protocols. An impact window in Tampa or Sarasota is specified to the design pressure of that wall.'],
        ['What changes the cost of impact windows, without a price list?', 'The number of openings, the design pressure, laminated impact glass versus an approved shutter, the frame in salt air, and whether any opening gets larger. After we measure the house, those items are in the scope. There is no statewide price on this page.'],
        ['Is there a longer page on opening protection?', 'Yes. The page under this hub goes further into the code path. This page is the impact-window overview for Tampa Bay and Sarasota.'],
        ['Can impact windows be financed?', 'Yes, through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. You see the scope before anyone talks about a payment.'],
    ],
    hvac: [
        ['Who is licensed to change an air conditioner in Florida?', 'An air-conditioning contractor licensed with the Department of Business and Professional Regulation. That partner does the mechanical work. Brothers Remodelers coordinates the project. Their license is not a general contractor license.'],
        ['Does a full system replacement need a permit?', 'Yes. Changing the mechanical system is permit work under § 553.79. A repair of a failed part is a different job. The city or county mechanical reviewer inspects a replacement, and we file with the office that has the address.'],
        ['Why does Florida care about the size of the system?', 'The Florida Building Code energy provisions and the load of a humid house decide the capacity. An oversized system can cool the air and leave the moisture. The trade partner runs the load for the house you have, including insulation and windows, not a rule of thumb from another climate.'],
        ['What does salt air do to an outdoor unit?', 'Condenser coils and fasteners corrode faster near the Gulf. Coastal Pinellas, Manatee, and Sarasota sites need a coil and a coating specified for that exposure. Inland Hillsborough and Pasco houses still run long hours, but the corrosion load is lower.'],
        ['Does a new air conditioner trigger flood rules?', 'Equipment in a mapped flood hazard area has to sit at the elevation that zone requires. FEMA’s substantial-improvement rule is a separate test of the whole improvement. A condenser swap does not trigger it by itself. The flood elevation comes from the survey.'],
        ['How is this different from AC repair?', 'Repair diagnoses a failed part. Replacement changes the system and is the permitted mechanical job. The AC repair page covers the service call. This page is the replacement.'],
        ['Will a new system lower my power bill by a set percent?', 'There is no percent on this page. Efficiency depends on the load, the ducts, and how the house is sealed. The scope names the equipment. A utility credit is not part of that scope.'],
        ['Can the replacement be financed?', 'Yes, through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval, after the written scope.'],
    ],
    'home-additions': [
        ['What code applies to an addition?', 'The Florida Building Code edition the application date requires, including wind design for that address. An addition is new structure tied to an existing house. It is not a finish upgrade. The city or county reviews the drawings.'],
        ['Are additions in Tampa Bay designed like Miami additions?', 'No. The high-velocity hurricane zone is Miami-Dade and Broward. We design the addition for the wind speed at the parcel in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota, including wind-borne debris protection where that region applies.'],
        ['Which department permits an addition?', 'City of Tampa, St. Petersburg, Clearwater, or Sarasota when the parcel is inside the city. Hillsborough, Pinellas, Pasco, Manatee, or Sarasota County when it is unincorporated. A Venice Island house and a Venice mailing address outside the city are not the same desk. There is already a St. Petersburg additions page and a Tampa additions page.'],
        ['When does the FEMA 50 percent rule apply to an addition?', 'When the house is in a mapped Special Flood Hazard Area and the cost of the addition, together with other improvements, meets the substantial-improvement threshold. That can pull the existing house into compliance, not only the new room. Market value comes from the local rule, not from us. The FEMA guide explains the test.'],
        ['Do new windows in the addition need product approval?', 'Yes, when the opening is in a wind-borne debris region. The approval has to match the design pressure of that wall. A Miami-Dade notice of acceptance is used here only when it is also valid for the site.'],
        ['Who signs the structural drawings?', 'A Florida design professional, as the code and the building department require for that structure. Brothers Remodelers builds to those drawings and coordinates the inspections.'],
    ],
};

const articles = {
    'kitchen-remodeling': [
        ['What does the Florida Building Code mean in a kitchen?', 'A kitchen in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota is reviewed under the Florida Building Code. Your city or county enforces that code, and the Florida Building Commission publishes it. Leaving the sink, the range, and the refrigerator where they are is a different job from moving them. Once water, gas, or a circuit moves, that is an alteration, and Florida Statutes § 553.79 is why it needs a permit. New cabinets on the same footprint, with no system change, can stay a smaller job. We tell you which one you are buying so the permit matches the work.', 'Humidity is the other Florida fact. The kitchen sits next to an air conditioner that has to pull moisture all year. A dishwasher, an ice maker, or a hood that dumps air outside changes the load on that system. The hood, the ventilation, and the electrical load belong on the same drawings as the cabinets.'],
        ['Wind, debris, and a window over the sink', 'Tampa Bay and Sarasota sit outside the high-velocity hurricane zone. That zone is Miami-Dade and Broward, and it has its own test protocols. A window here is designed for this coast. The wind-borne debris region is a separate map. Where the Florida Building Code puts the house in that region, a new window or sliding door needs opening protection: impact-rated glass or an approved shutter, with a Florida product approval for the design pressure of that wall. If the remodel replaces the window over the sink, that rule comes with it. If the window stays, it does not.', 'Salt air on coastal Pinellas, the Sarasota keys, and Anna Maria eats hardware that would be fine a few miles inland. We match the frame and the finish to the exposure at your address. Inland Brandon, Wesley Chapel, and east Manatee carry a lighter corrosion load, and the scope says which one you have.'],
        ['Flood zones and the 50 percent rule', 'FEMA maps Special Flood Hazard Areas along the bay, the rivers, and the coast. A new kitchen is not automatically a substantial improvement. That is FEMA’s term for work whose cost, set against the building’s market value, crosses the line that makes the whole house meet the flood rules for its zone. One kitchen often stays under that line. A kitchen combined with an addition, or a kitchen in a repetitive-loss house, can land differently. The survey and the flood reviewer at your city or county establish the elevation and the value. Our FEMA guide walks through the test in plain language.', 'In the City of Tampa, a low lot in Shore Acres is reviewed differently from a higher lot in South Tampa. In St. Petersburg, a house on a tidal canal is not treated like an inland Pinellas lot. We file with the flood reviewer who actually has the parcel.'],
    ],
    'bathroom-remodeling': [
        ['What the code is really checking in a bathroom', 'The usual failure in a Florida bathroom is water behind the tile, and then humidity that never leaves the room. The Florida Building Code, enforced by your building department, expects the wet wall to be waterproofed before the finish goes on. A new valve, a new pan, or a new circuit is also a change to plumbing or wiring, and § 553.79 is why that alteration needs a permit. Paint and a new vanity that never open the wall are a refresh. We describe them that way.', 'The bath fan and the house air conditioner are doing the same job. A fan that moves too little air, or a duct that dumps into the attic, leaves the room wet in July. We name the fan and where it discharges before the tile is ordered. That is a Florida condition, specific to this climate.'],
        ['Wind-borne debris at a bathroom window', 'These five counties sit outside the high-velocity hurricane zone. A new bathroom window can still land in the wind-borne debris region. When it does, the unit needs a Florida product approval for that wall, either impact-rated or protected by an approved shutter. A Miami-Dade notice of acceptance belongs on a high-velocity wall. We use it here only when that approval also covers the design pressure at your address. The impact-windows page explains opening protection at more length.'],
        ['Slab floors, salt, and floods', 'Most houses in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota are slab-on-grade. Moving a shower drain means cutting that slab. We locate the drain with the pan layout before demolition, because a missed drain is a second cut. Coastal bathrooms also take salt air on metal trim and on a window frame. A bathroom in a mapped flood zone follows the same FEMA substantial-improvement test as any other room, and a single bath usually stays under it. We still ask whether the house is in a mapped flood zone before we price a gut.'],
    ],
    windows: [
        ['What does the wind-borne debris region require in Tampa Bay and Sarasota?', 'Impact windows are a wind question before they are a style question. The Florida Building Commission’s code separates the high-velocity hurricane zone, Miami-Dade and Broward, from the rest of the state. Brothers Remodelers works in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota. Those counties sit outside the high-velocity zone, and they still have wind design. Where the house is in a wind-borne debris region, the new opening needs protection tested for the design pressure of that wall. Laminated impact glass is the protection that stays in the frame. An approved shutter over a standard window is the other path the code allows.', 'The product has to carry a Florida product approval that matches that pressure. A label from a different approval, or a unit that was fine on a lower-pressure wall, is not a substitute. The impact window, or the shutter, is named in the permit set. A longer explanation of the code path sits on the opening-protection page under this hub.'],
        ['Impact windows or standard windows with shutters?', 'Laminated impact glass has an interlayer that holds the opening together if debris strikes it. You do not put it up before a storm. It is the window. A shutter or a panel can meet the same wind-borne debris rule when its own approval covers that wall, and it protects the glass only while it is deployed. Households that want the opening clear on an ordinary afternoon usually choose the impact unit. Households that already have a shutter plan, and want to keep a standard window, can stay on that path when the approval matches. We specify one path and install that product. Substituting a unit from stock, with a different approval, is how a final inspection fails.', 'Replacing the glass in an existing opening is still an alteration, and Florida Statutes § 553.79 is why it needs a permit. The city reviews it inside Tampa, St. Petersburg, Clearwater, and the City of Sarasota. The county reviews it in unincorporated Hillsborough, Pinellas, Pasco, Manatee, and Sarasota. Palm Harbor is unincorporated Pinellas, so that application goes to the county.'],
        ['What do a Florida product approval and a Miami-Dade NOA mean here?', 'A Florida product approval is the statewide approval the building department looks for on an impact window or a shutter. The Florida Building Commission publishes that program with the code. A Miami-Dade notice of acceptance is the approval path inside the high-velocity hurricane zone. Tampa Bay and Sarasota are outside that zone, so an NOA is used on a house here only when the approval also covers the design pressure at the address. We do not carry a Miami detail onto a local wall just because the label is familiar.', 'My Safe Florida Home is the state program that has funded wind-mitigation inspections and opening-protection grants when the legislature funds it. An inspection can record impact glass or approved shutters. Any wind-mitigation discount comes from the insurer after that inspection. We leave you the product approvals. We do not quote a premium. Salt air is the other local fact. A frame that survives inland heat can pit on the Intracoastal or the Gulf, so coastal St. Petersburg, Clearwater, Sarasota, and the barrier islands get a finish specified for salt. The same impact window in Wesley Chapel or east Manatee still needs the wind approval, with less salt on the hardware.'],
    ],
    hvac: [
        ['A general contractor does not replace the refrigerant system', 'Florida licenses air-conditioning work as its own trade. The Department of Business and Professional Regulation license search is where you confirm that the mechanical contractor is licensed. Brothers Remodelers coordinates the replacement: the scope, the permit path, and the schedule. A licensed air-conditioning partner does the mechanical work. That license is theirs, and you can look it up yourself.', 'Changing the system is a mechanical alteration, and § 553.79 is why it needs a permit. The city or county mechanical inspector looks at a replacement. A repair of a failed part lives on the AC repair page. This page is the replacement.'],
        ['Humidity is the design load', 'An air conditioner here runs long hours, and the Florida Building Code energy rules are why the new system is sized from a load calculation rather than from the tonnage of the unit that failed. An oversized machine can drop the temperature and leave the house wet. Ducts in a hot attic, a leaky return, and single-pane windows all change that load. The trade partner calculates the house you have. A lower power bill is an outcome of the load, the ducts, and the equipment. It is not a promise we print.'],
        ['Salt, flood, and where the equipment sits', 'Outdoor condensers on the Gulf corrode. Coils, fasteners, and electrical lugs are specified for coastal Pinellas, Manatee, and Sarasota when the house is on the water, and differently for inland Pasco and east Hillsborough. In a mapped flood hazard area the equipment has to sit at the elevation that zone requires. Swapping a condenser is not automatically a substantial improvement under FEMA’s rule. If the replacement is part of a larger remodel, those costs are looked at together. The flood elevation comes from the survey.'],
    ],
    'home-additions': [
        ['What is an addition under the Florida Building Code?', 'A room addition in these five counties is designed under the Florida Building Code edition the application date requires. The Florida Building Commission publishes the code. Wind speed belongs to the parcel. Tampa Bay and Sarasota sit outside the high-velocity hurricane zone, so the drawings follow the wind speed on your lot, including debris protection where that region applies to the new openings. A Florida design professional prepares the structural drawings the department requires. We build to those drawings.', 'The place an addition leaks is the tie-in to the existing roof and wall. Florida rain arrives sideways. A casual flashing detail shows up in the first tropical system. The scope includes that tie-in, the underlayment at the connection, and the new openings, not only the new drywall.'],
        ['Zoning, flood, and the 50 percent rule', 'Setbacks, lot coverage, and height are the zoning check before a footing is formed. An addition that is really a second dwelling is an accessory dwelling, and only where that city or county allows it. The Tampa ADU page is that check inside the City of Tampa. FEMA’s substantial-improvement rule matters when the existing house is in a Special Flood Hazard Area. An addition whose cost, together with other work, crosses the threshold can pull the existing house into the flood requirements, not only the new room. We say so before the drawings go out. The elevation comes from the survey.', 'Tampa and St. Petersburg already have their own addition pages. This hub is the five-county explanation. Those city pages are where the local permit desk is spelled out.'],
        ['Product approval on the new openings', 'Every new window and exterior door in a wind-borne debris region needs a Florida product approval for the design pressure of that wall. Garage doors, when the addition includes one, are the largest opening and the same rule. We specify one product and install that product. Substituting a unit because it is in stock, with a different approval, is how a final inspection fails.'],
    ],
};

const facts = {
    'kitchen-remodeling': [
        ['Where', 'We rebuild kitchens in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota counties.'],
        ['Code', 'Your city or county enforces the Florida Building Code at the address.'],
        ['Permit', 'Moving plumbing, gas, wiring, or the building itself needs a permit from that office.'],
        ['Wind', 'These counties sit outside the high-velocity hurricane zone, and debris rules can still apply to a new window.'],
        ['Who builds it', 'Brothers Remodelers runs the job. Licensed plumbing and electrical partners do those trades.'],
    ],
    'bathroom-remodeling': [
        ['Where', 'We remodel bathrooms across Tampa Bay and Sarasota, in the city or the unincorporated county that has the house.'],
        ['Wet wall', 'The wall is waterproofed before tile goes on, and a new valve or pan needs a permit.'],
        ['Wind', 'These counties sit outside the high-velocity hurricane zone, and a new window still follows the debris region.'],
        ['Flood', 'The 50 percent rule matters only if the house is in a mapped flood zone and the work reaches FEMA’s cost threshold.'],
        ['Related pages', 'Tub-to-shower conversions, walk-in showers, walk-in tubs, and Venice bathrooms each have their own page.'],
    ],
    windows: [
        ['Impact glass', 'Laminated impact windows stay in the opening. An approved shutter over a standard window is the other code path in a wind-borne debris region.'],
        ['Zone', 'Tampa Bay and Sarasota sit outside the high-velocity hurricane zone. Many houses here are still in a wind-borne debris region, where the Florida Building Code requires that protection.'],
        ['Approval', 'The impact window or the shutter needs a Florida product approval for the wall’s design pressure. A Miami-Dade NOA is used here only when it also covers the site.'],
        ['Insurance', 'My Safe Florida Home can record opening protection on a wind-mitigation inspection. Any discount is the insurer’s decision.'],
        ['Where', 'We install them in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, with the city or the county that has the house.'],
    ],
    hvac: [
        ['License', 'A licensed air-conditioning contractor does the mechanical work, and Brothers Remodelers coordinates the project.'],
        ['Permit', 'Replacing the system needs a mechanical permit, while a repair of a failed part is a different job.'],
        ['Load', 'The system is sized for a humid Florida house, not from a rule of thumb written for a dry climate.'],
        ['Coast', 'Salt air changes how the outdoor unit is specified, and a flood zone changes how high that unit sits.'],
        ['Related', 'AC repair is the page for a service call, and this page is a full replacement.'],
    ],
    'home-additions': [
        ['Structure', 'An addition is new framed or block work tied into the house you already have, built under the Florida Building Code.'],
        ['Wind', 'We design the addition for the wind at your parcel, rather than for a Miami-Dade wall.'],
        ['Flood', 'If the house is in a mapped flood zone, substantial improvement can pull the existing house into the rules, so we check that before we draw.'],
        ['Zoning', 'Setbacks and lot coverage come first, and a separate dwelling is an ADU question rather than a simple addition.'],
        ['City pages', 'Tampa and St. Petersburg each have their own page for additions in that city.'],
    ],
};

const steps = {
    'kitchen-remodeling': [
        ['Measure the room', 'We record the existing centers of the sink, the range, and the refrigerator, and say what moves.'],
        ['Write the scope', 'The scope separates cabinets, stone, slab cuts, and circuits from what is not included.'],
        ['File the permit', 'Plumbing, electrical, gas, and building, with the city or county that has the address.'],
        ['Build in order', 'Demolition, rough-in, inspection, then cabinets. Stone is templated after the boxes are set.'],
        ['Close the permit', 'Final inspections, a walkthrough, and the paperwork for the products that were installed.'],
    ],
    'bathroom-remodeling': [
        ['Open the wall on paper first', 'The pan, the valve, and the fan are drawn before demolition, including any slab cut.'],
        ['Price the waterproofing', 'The membrane and the slope are line items, not a note under the tile.'],
        ['Permit the system changes', 'Plumbing and electrical filings go to the correct building department.'],
        ['Inspect before tile', 'The wet wall is ready for inspection before the finish covers it.'],
        ['Walk the room', 'You see the finished bath against the written scope, including the fan and the drain.'],
    ],
    windows: [
        ['List every opening', 'We measure each unit and note which walls are in the wind-borne debris region.'],
        ['Choose impact glass or shutters', 'One path is laminated impact glass. The other is a standard window with an approved shutter. The approval has to cover the design pressure.'],
        ['Permit the impact windows', 'One application to the city or county, with the product approval attached.'],
        ['Install and inspect', 'The opening is flashed for wind-driven rain, then inspected.'],
        ['Leave the paperwork', 'You keep the approvals for a wind-mitigation inspection if you want one.'],
    ],
    hvac: [
        ['See the house', 'The trade partner looks at the equipment, the ducts, and the exposure, coastal or inland.'],
        ['Run the load', 'Capacity comes from the house, not from the nameplate of the failed unit.'],
        ['Compare repair and replacement', 'When the system is old enough that both are real options, the proposal shows both scopes. It does not promise a utility savings.'],
        ['Permit the change-out', 'Mechanical permit, city or county, inspected before the system is left in service.'],
        ['Show you the drain and the charge', 'The condensate path and the startup readings are part of the closeout.'],
    ],
    'home-additions': [
        ['Check zoning and flood', 'Setbacks, lot coverage, and whether the parcel is in a mapped flood zone, before a footing is promised.'],
        ['Design the structure', 'Drawings for the wind speed at the address, with product approvals on the new openings.'],
        ['Permit the addition', 'The city or county that has the parcel. Tampa and St. Petersburg each have their own page.'],
        ['Build the tie-in', 'Foundation, frame or block, then the roof connection and the water barrier.'],
        ['Inspect in order', 'Foundation, framing, rough trades, insulation, and final. Then the walkthrough.'],
    ],
};

const costs = {
    'kitchen-remodeling': [
        ['Whether the sink moves', 'A sink that stays on its center is a different plumbing scope from a sink that crosses a slab.'],
        ['Cabinets and the counter', 'The boxes, the hardware, and the stone are the large lines. They are allowances in the proposal, not a guess in an ad.'],
        ['Circuits and gas', 'A new range or a heavier microwave can add a circuit. A gas move is its own line.'],
        ['The window', 'Replacing the opening adds product approval and flashing. Leaving it does not.'],
        ['What demolition finds', 'Wet subfloor or old wiring is priced when it is seen, as a written change, not as a surprise.'],
    ],
    'bathroom-remodeling': [
        ['The pan and the valve', 'A curbless pan, a moved drain, and a new valve are the scope. Tile is the finish on top of that.'],
        ['The slab', 'Cutting a slab-on-grade floor costs more than a tub that stays on the same drain.'],
        ['Glass and the niche', 'Steam, a bench, and frameless glass are lines of their own.'],
        ['The fan', 'A fan that actually discharges outside is specified, not assumed.'],
        ['Access', 'A hall bath on the second floor is a different carry path from a master on a slab.'],
    ],
    windows: [
        ['Laminated impact glass', 'The interlayer, the design pressure, and the size of each opening decide the unit.'],
        ['Approved shutters', 'A shutter can meet the same wind-borne debris rule. It protects the opening only when it is in place, and it is a different line in the scope.'],
        ['Design pressure', 'A higher pressure means a different product approval. The approval is matched to the wall.'],
        ['Frame and salt', 'Coastal hardware and finish are specified for salt air on Pinellas, Manatee, and Sarasota waterfront houses.'],
        ['The opening itself', 'A rotted buck or stucco repair around the frame is written when it is found.'],
    ],
    hvac: [
        ['Capacity and the ducts', 'The load and the duct condition decide the equipment. A condenser-only swap is not always the job.'],
        ['Refrigerant and age', 'An older system can be a poor repair. We price the replacement beside it when that is the honest comparison.'],
        ['Coastal coating', 'Salt exposure changes the outdoor specification.'],
        ['Electrical', 'A new air handler can need a circuit change, done by a licensed electrical partner.'],
        ['Access', 'An attic air handler in July is a different job from a closet unit on a slab.'],
    ],
    'home-additions': [
        ['Size and structure', 'Foundation, wall, and roof structure are the cost, before finishes.'],
        ['The tie-in', 'Connecting to the existing roof and wall is its own scope, because that is where Florida rain gets in.'],
        ['Wind and openings', 'Product-approved windows and doors for the design pressure.'],
        ['Flood compliance', 'If the project is a substantial improvement, the existing house can be part of the cost. We say so before you commit.'],
        ['Interior finish', 'A finished room is a different proposal from a dried-in shell.'],
    ],
};

const links = {
    'kitchen-remodeling': [
        ['/services/kitchen-remodeling/venice/', 'Kitchen remodeling in Venice'],
        ['/services/kitchen-remodeling/palm-harbor/', 'Kitchen remodeling in Palm Harbor'],
        ['/services/cabinet-refacing/', 'Cabinet refacing'],
        ['/services/bathroom-remodeling/', 'Bathroom remodeling'],
        [COST, 'Tampa Bay remodeling costs'],
        [FIN, 'Financing'],
    ],
    'bathroom-remodeling': [
        ['/services/bathroom-remodeling/venice/', 'Bathroom remodeling in Venice'],
        ['/services/bathroom-remodeling/tub-to-shower-conversion/', 'Tub to shower'],
        ['/services/bathroom-remodeling/walk-in-showers/', 'Walk-in showers'],
        ['/services/bathroom-remodeling/walk-in-tubs/', 'Walk-in tubs'],
        [PERMITGUIDE, 'Permit guide'],
        [FIN, 'Financing'],
    ],
    windows: [
        ['/services/windows/impact-windows/', 'Opening protection, in more detail'],
        ['/services/windows/tampa/', 'Windows in Tampa'],
        ['/services/windows/sarasota/', 'Windows in Sarasota'],
        ['/services/doors/', 'Doors'],
        [PERMITGUIDE, 'Permit guide'],
        [FIN, 'Financing'],
    ],
    hvac: [
        ['/services/ac-repair/', 'AC repair'],
        ['/services/hvac/tampa/', 'HVAC in Tampa'],
        ['/services/hvac/sarasota/', 'HVAC in Sarasota'],
        ['/services/electrical/', 'Electrical'],
        [PERMITGUIDE, 'Permit guide'],
        [FEMA_GUIDE, 'FEMA 50 percent rule'],
        [FIN, 'Financing'],
    ],
    'home-additions': [
        ['/services/home-additions/tampa/', 'Additions in Tampa'],
        ['/services/home-additions/st-petersburg/', 'Additions in St. Petersburg'],
        ['/services/accessory-dwelling-units/tampa/', 'ADUs in Tampa'],
        ['/services/windows/', 'Windows'],
        [FEMA_GUIDE, 'FEMA 50 percent rule'],
        [FIN, 'Financing'],
    ],
};

Object.assign(answers, batch2.answers);
Object.assign(extraFaqs, batch2.faqs);
Object.assign(articles, batch2.articles);
Object.assign(facts, batch2.facts);
Object.assign(steps, batch2.steps);
Object.assign(costs, batch2.costs);
Object.assign(links, batch2.links);
for (const batch of [batch3, batch4, batch5]) {
    for (const key of ['answers', 'faqs', 'articles', 'facts', 'steps', 'costs', 'links']) {
        Object.assign(
            { answers, faqs: extraFaqs, articles, facts, steps, costs, links }[key],
            batch[key],
        );
    }
}

const openers = {
    windows: ['What do impact windows change in Tampa Bay and Sarasota?', 'Laminated impact glass, an approved shutter, and a Florida product approval are the rules that decide a window job in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota.'],
    ...batch2.openers,
    ...batch3.openers,
    ...batch4.openers,
    ...batch5.openers,
};

const A = ({ href, children }) => <a href={href}>{children}</a>;

export const hubAnswers = answers;
export const hubExtraFaqs = extraFaqs;

export const HubDepth = ({ slug }) => {
    const blocks = articles[slug];
    if (!blocks) return null;
    return (
        <div className="hub-depth">
            <h2 className="font-display">{openers[slug]?.[0] || 'What does Florida change about this work?'}</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">{openers[slug]?.[1] || 'The rules below are the ones that change a remodel in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota.'}</p>
            <div className="key-facts mt-6 border-2 border-[var(--navy)] bg-[var(--paper)] p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--bronze)]">Key facts</p>
                <dl className="mt-3 grid gap-4 sm:grid-cols-2">
                    {facts[slug].map(([term, text]) => (
                        <div key={term}>
                            <dt className="font-display text-sm font-bold uppercase">{term}</dt>
                            <dd className="mt-1 text-sm leading-relaxed text-neutral-700">{text}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            {blocks.map(([title, ...paras]) => (
                <div key={title}>
                    <h2 className="font-display">{title.endsWith('?') ? title : `${title}?`}</h2>
                    {paras.map((p) => <p key={p.slice(0, 40)} className="mt-4 text-sm leading-relaxed text-neutral-700">{p}</p>)}
                </div>
            ))}
            <h2 className="font-display">Who reviews the permit?</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">Brothers Remodelers files with the building department that actually has your house. Inside a city, that office is the city. Out in the unincorporated county, it is the county. A mailing address is not the same thing as the city limits.</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-700">
                <li><A href={TAMPA}>City of Tampa</A> or <A href={HILLS}>Hillsborough County</A>.</li>
                <li><A href={STPETE}>City of St. Petersburg</A>, <A href={CLEAR}>City of Clearwater</A>, or <A href={PIN}>Pinellas County</A> for unincorporated Pinellas, including Palm Harbor.</li>
                <li><A href={PASCO}>Pasco County</A> for unincorporated Pasco.</li>
                <li><A href={MAN}>Manatee County</A> for unincorporated Manatee.</li>
                <li><A href={SARCITY}>City of Sarasota</A> or <A href={SARGOV}>Sarasota County</A>. Venice Island and the inland communities are not automatically the same desk.</li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">The permit law is <A href={PERMIT}>Florida Statutes § 553.79</A>. Reviewers use the Florida Building Code published by the <A href={FBC}>Florida Building Commission</A>. Licensed trade partners do the mechanical, plumbing, and electrical work, and you can confirm those licenses on the <A href={DBPR}>DBPR license search</A>. Brothers Remodelers keeps the scope and the schedule together.</p>
            <h2 className="font-display">What are the steps?</h2>
            <ol className="mt-4 space-y-4">
                {steps[slug].map(([title, text], i) => (
                    <li key={title} className="border-t-2 border-[var(--navy)] pt-3">
                        <p className="font-display text-sm font-bold uppercase tracking-widest text-[var(--bronze)]">0{i + 1}</p>
                        <h3 className="font-display mt-1 text-xl font-bold uppercase">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-700">{text}</p>
                    </li>
                ))}
            </ol>
            <h2 className="font-display">What changes the cost?</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">These are the things that move the cost. They are not a price list. After we walk the house, you get the scope in writing. If you want to finance the work, Service Finance, Ygrene, Renew Financial, and GreenSky are the partners, subject to credit approval, on the <Link to={FIN}>financing page</Link>.</p>
            <dl className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                {costs[slug].map(([term, text]) => (
                    <div key={term} className="py-4">
                        <dt className="font-display text-lg font-bold uppercase">{term}</dt>
                        <dd className="mt-1 text-sm leading-relaxed text-neutral-700">{text}</dd>
                    </div>
                ))}
            </dl>
            <h2 className="font-display">Which pages are related?</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
                {links[slug].map(([to, label]) => (
                    <li key={to}><Link className="inline-block border border-neutral-300 px-3 py-2 text-xs font-bold uppercase tracking-widest" to={to}>{label}</Link></li>
                ))}
            </ul>
            <h2 className="font-display">Which sources support this page?</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-neutral-700">
                {sources.map(([href, label, note]) => (
                    <li key={href}><A href={href}>{label}</A> — {note}</li>
                ))}
            </ul>
        </div>
    );
};

export const AnswerBlock = ({ slug }) => answers[slug] ? (
    <aside className="quick-answer">
        <p className="k">Quick answer</p>
        <p>{answers[slug]}</p>
    </aside>
) : null;
