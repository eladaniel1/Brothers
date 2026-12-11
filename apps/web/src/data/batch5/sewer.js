import {
    DATE, DBPR, EPA_LATERAL, FBC, HILLS, NOTE, PINELLAS, S553_79, SARASOTA_CO, TAMPA, byline,
} from './sources.js';

const sources = [
    { href: EPA_LATERAL, label: 'U.S. EPA, Closing America Wastewater Access Gap, Chaparral solutions plan (June 2024)' },
    { href: TAMPA, label: 'City of Tampa' },
    { href: HILLS, label: 'Hillsborough County' },
    { href: PINELLAS, label: 'Pinellas County' },
    { href: SARASOTA_CO, label: 'Sarasota County' },
    { href: S553_79, label: 'Florida Statutes section 553.79, building permits' },
    { href: FBC, label: 'Florida Building Commission' },
    { href: DBPR, label: 'Florida DBPR license detail for CGC1542451' },
];

export const sewerPage = {
    path: '/guides/sewer-line-replacement-cost-florida/',
    kind: 'guide',
    date: DATE,
    h1: 'Sewer Line Replacement Cost in Tampa Bay & Sarasota',
    metaTitle: 'Sewer Line Replacement Cost in Tampa Bay & Sarasota | Brothers Remodelers',
    metaDescription: 'Sewer line replacement cost in Tampa Bay and Sarasota: cast iron, CIPP, pipe bursting, and open trench. The proposal is written. CGC1542451.',
    serviceType: 'Sewer line replacement',
    serviceName: 'Plumbing',
    defaultCity: 'Hillsborough County',
    image: '/images/plumbing-valve.webp',
    imageAlt: 'Hands on a brass plumbing valve beside supply piping',
    photo: '/images/concrete-footing.webp',
    photoAlt: 'Concrete placed in an excavated footing, the kind of open cut a sewer repair can require',
    crumbs: [
        { label: 'Plumbing', to: '/services/plumbing' },
        { label: 'Sewer line replacement cost' },
    ],
    hero: '',
    byline,
    bylineNote: NOTE,
    answerHeading: 'How much does sewer line replacement cost in Tampa Bay?',
    answer: 'A June 2024 EPA plan for Chaparral, New Mexico, put a private sewer lateral plus septic decommission at about $2,500 to $5,000. That is a New Mexico connection figure, not a cast-iron replacement under a Tampa Bay slab. The written on-site proposal sets the price for this house.',
    stats: [
        { num: '$2,500–$5,000', label: 'EPA June 2024 private lateral and septic decommission figure, New Mexico, not a local bid' },
        { num: 'Camera first', label: 'The video decides liner, burst, or open trench' },
        { num: 'Trade partner', label: 'A licensed plumbing specialty trade partner does the pipe' },
        { num: 'CGC1542451', label: 'Florida certified general contractor coordinating the permit' },
    ],
    sections: [
        {
            h2: 'What the published range is, and what it is not',
            blocks: [
                { p: ['The opening range is from a June 2024 U.S. EPA community plan, EPA-830-R-24-004, written for Chaparral, New Mexico. In that plan, constructing a private sewer lateral and decommissioning a septic tank can cost approximately $2,500 to $5,000, and the same document also says the cost can run from $2,500 to more than $5,000 depending on the property. Read it here: ', { t: 'Chaparral solutions plan', href: EPA_LATERAL }, '. It is a connection-and-abandonment figure for that community. It is not a price to line or replace cast iron under a slab in Tampa, St. Petersburg, or Sarasota.'] },
                { p: 'A building sewer on a Gulf Coast lot adds facts that New Mexico connection estimate does not carry. The pipe may run under a monolithic slab, through sandy soil, under a driveway apron, and into a public main that the city or the county owns. A right-of-way tap is a separate permit from the plumbing permit inside the lot. The written proposal lists those lines after a camera survey, not before.' },
                { p: ['The coordinating service is ', { t: 'plumbing', to: '/services/plumbing/' }, '. Brothers Remodelers schedules the visit under CGC1542451. A licensed plumbing specialty trade partner runs the camera, pulls the plumbing permit, and does the pipe. You can verify the contractor license on the ', { t: 'DBPR record', href: DBPR }, '.'] },
            ],
        },
        {
            h2: 'Cast iron, clay, and plastic under older slabs',
            blocks: [
                { p: 'Houses built in the 1950s, 1960s, and early 1970s in Hillsborough, Pinellas, and Sarasota often still have cast-iron building drains under the slab. Clay laterals show up in the same era. Plastic shows up on later repairs and on newer houses. The year on the property appraiser card is a hint. The camera is the record. A proposal that names the material before the video is guessing.' },
                { p: 'Cast iron fails in two familiar ways here. The wall of the pipe thins and opens into the soil, and the hub joints offset so roots and sand enter. A belly holds water and then solids. The smell in a bathroom, a slow floor drain, or a backup at the lowest fixture is the symptom. The location of the break decides whether the repair stays in the yard or has to cross the public sidewalk.' },
                { p: 'A spot repair and a full replacement are different contracts. If the camera shows one bad joint and sound pipe on both sides, the plumbing partner prices that joint. If the run is thin from the house to the property line, replacing one joint leaves the next failure for next year. The proposal says which length is in the scope.' },
            ],
        },
        {
            h2: 'CIPP, pipe bursting, and open trench',
            blocks: [
                { p: 'Cured-in-place pipe, often called CIPP, is a liner soaked with resin, pulled or inverted into the old pipe, and cured so a new pipe forms inside the old one. It needs a host pipe that can hold the liner, cleanouts or access pits at the ends, and a plan for every branch that a bathroom or a kitchen ties into. A liner that covers a live branch is a blocked fixture. The plumbing partner maps those ties before the liner is ordered.' },
                { p: 'Pipe bursting pulls a bursting head through the old pipe and tows a new pipe behind it. The old pipe is broken outward into the soil. It needs pits at each end, a path that is not full of other utilities, and enough cover that the burst does not heave a patio or a slab edge. It is not a method for every belly under a living room.' },
                { p: 'Open trench is the method people picture: excavate, remove the old pipe, bed the new pipe, and backfill. It is often the honest method when the line is collapsed, when the grade has to be rebuilt, or when the run is short and access is open. It is also the method that damages landscaping, irrigation, and a paver walk. Those repairs are either in the proposal or named as excluded.' },
                {
                    table: {
                        caption: 'Three replacement methods compared for a Tampa Bay or Sarasota lateral',
                        columns: ['Method', 'What has to be true', 'What the yard sees', 'What the proposal must name'],
                        rows: [
                            ['CIPP liner', 'Host pipe can hold a liner and branches are mapped', 'Access pits, not a trench the full length', 'Each branch reinstated, cure method, and host-pipe limits'],
                            ['Pipe bursting', 'A clear path and pits at both ends', 'Two pits and a new pipe on the same line', 'Other utilities, cover depth, and the new pipe material'],
                            ['Open trench', 'Access to dig and a grade that must be rebuilt', 'A trench, spoil, and restoration', 'Length, depth, bedding, and who repairs the surface'],
                            ['Spot repair', 'One defect with sound pipe on both sides', 'A small excavation or an interior access', 'The station from the camera, not the whole run'],
                        ],
                    },
                },
            ],
        },
        {
            h2: 'Slab tunneling versus cutting the slab',
            blocks: [
                { p: 'When the failure is under the house, the choice is how to reach it. Tunneling from outside or from a garage can follow the pipe without removing the living-room floor. It needs a start pit, a safe way to work, and a pipe that the tunnel can actually follow. A slab that was poured over a belly may not match the camera distances. The plumbing partner lays the video over the floor plan before anyone cuts concrete.' },
                { p: 'Cutting the slab is the direct path. A saw cut, a break-out, the repair, and a patch. The patch has to be reinforced the way the slab detail requires, and the finish floor above it is a separate line: tile, plank, or the original terrazzo. Interior protection, dust, and how long that bathroom is out of service belong in the schedule. A tunnel that fails halfway becomes a slab cut anyway, and the proposal should say that switch is a written change.' },
                { p: 'A cleanout added in a reachable place is often part of a good replacement. The next camera, years from now, should not require pulling a toilet. If the only access today is a pulled water closet, the new work should leave a better one when the run allows it.' },
            ],
        },
        {
            h2: 'Permits, the public main, and who does the work',
            blocks: [
                { p: ['Work inside the building and on the private lateral is plumbing work. Florida Statutes section 553.79 is the permit statute for alterations. The city or the county that owns the parcel reviews it. Inside the City of Tampa that desk is the city. Unincorporated Hillsborough is the county. Unincorporated Pinellas, including Palm Harbor, is ', { t: 'Pinellas County', href: PINELLAS }, '. Sarasota city limits and ', { t: 'Sarasota County', href: SARASOTA_CO }, ' are different desks. Start at ', { t: 'tampa.gov', href: TAMPA }, ' or ', { t: 'Hillsborough County', href: HILLS }, ' only after the parcel map agrees.'] },
                { p: 'The tap at the public main is not the same permit as the pipe under the yard. A sidewalk, a curb, or a lane closure can require a right-of-way permit, a bond, and restoration to the maintainer standard. The proposal names who pulls that permit and who pays the restoration. A price that stops at the property line and stays silent about the tap is not a complete lateral price.' },
                { p: 'Workmanship on the coordination and the closeout is warranted for two years. The pipe and the liner follow the manufacturer documents handed over at the end. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The camera file stays with the closeout so the next owner can see what was replaced.' },
                { sources },
            ],
        },
    ],
    quoteHeading: 'Get a sewer price after the camera',
    quoteText: 'Tell us the city and whether the backup is at one fixture or the whole house. A plumbing specialty trade partner videos the line. You get a line-item proposal for liner, burst, or trench.',
    cta: 'Request a plumbing estimate',
    faqs: [
        { q: 'How much does sewer line replacement cost in Florida?', a: 'The June 2024 EPA Chaparral plan put a private lateral and septic decommission at about $2,500 to $5,000. That is a New Mexico connection figure. A Tampa Bay or Sarasota replacement is the proposal after the camera.' },
        { q: 'Is the EPA number a Brothers Remodelers bid?', a: 'No. It is a published federal planning figure for one New Mexico community. The price for this address is a written line-item proposal under CGC1542451.' },
        { q: 'Do older Tampa Bay houses still have cast-iron drains?', a: 'Many houses from the 1950s through the early 1970s still do. Clay shows up in the same era. The camera, not the year built, is what the proposal relies on.' },
        { q: 'What is CIPP?', a: 'Cured-in-place pipe is a resin liner cured inside the old host pipe. It needs mapped branches so a bathroom tie-in is not covered over. It is one option, not the default.' },
        { q: 'When is pipe bursting used?', a: 'When a new pipe can be towed along the old line and pits can be dug at the ends without hitting other utilities. A collapsed pipe or a bad grade may still need a trench.' },
        { q: 'When is open trench the right method?', a: 'When the pipe is collapsed, the slope has to be rebuilt, or the run is short and open. The proposal then includes bedding, backfill, and who restores the surface.' },
        { q: 'Can you repair a sewer without cutting the slab?', a: 'Sometimes, by tunneling from a pit or by lining from a cleanout. If the video and the floor plan do not agree, cutting the slab can be the safer repair. That switch is a written change.' },
        { q: 'Who owns the pipe at the street?', a: 'The private lateral is the owner responsibility up to the point the local utility defines. The public main and the tap in the right of way follow that utility rules and often a separate permit.' },
        { q: 'Do I need a permit?', a: 'Yes for the plumbing work, under the building permit statute. A sidewalk or lane cut can add a right-of-way permit. The proposal names both when both apply.' },
        { q: 'Who is licensed to replace the line?', a: 'A licensed plumbing contractor. Brothers Remodelers coordinates the project under CGC1542451 and brings that plumbing specialty trade partner for the pipe.' },
        { q: 'How long is the house without drains?', a: 'A liner or a short spot repair is a shorter outage than a trench under a slab and a tile patch. The schedule is written after the method is chosen.' },
        { q: 'Will insurance pay for a sewer replacement?', a: 'A backup claim and a worn-out pipe are different files. We do not quote a carrier decision. The proposal is the construction price either way.' },
        { q: 'Should I add a cleanout?', a: 'If the only access today is a pulled toilet, a new cleanout is worth pricing. The next camera should not require opening the bathroom.' },
        { q: 'Can the work be financed?', a: 'Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Financing does not change the camera scope.' },
        { q: 'What warranty covers the replacement?', a: 'Two years on workmanship. Pipe and liner warranties follow the manufacturer papers in the closeout. The camera file is part of that package.' },
    ],
    related: [
        { label: 'Plumbing', to: '/services/plumbing/' },
        { label: 'Plumbing in Tampa', to: '/services/plumbing/tampa/' },
        { label: 'Water heater replacement cost', to: '/guides/water-heater-replacement-cost-florida/' },
        { label: 'Bathroom remodeling', to: '/services/bathroom-remodeling/' },
        { label: 'Remodeling permits', to: '/guides/remodeling-permits-tampa-bay-sarasota/' },
        { label: 'Financing', to: '/financing/' },
    ],
};
