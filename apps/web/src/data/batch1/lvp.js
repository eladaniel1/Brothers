import { BSC_FLOOR, BSC_WATER, DATE, DBPR, FBC, HILLS, PINELLAS, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
  href: BSC_FLOOR,
  label: 'Building Science Corporation, BSI-003: Concrete Floor Problems'
}, {
  href: BSC_WATER,
  label: 'Building Science Corporation, PA-1904: How to Look at a House like a Building Scientist (Water)'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: DBPR,
  label: 'Florida DBPR license detail for CGC1542451'
}, {
  href: TAMPA,
  label: 'City of Tampa'
}, {
  href: HILLS,
  label: 'Hillsborough County'
}, {
  href: PINELLAS,
  label: 'Pinellas County'
}, {
  href: SARASOTA_CO,
  label: 'Sarasota County'
}];
export const lvpPage = {
  path: '/services/flooring/luxury-vinyl-plank/',
  kind: 'service',
  date: DATE,
  h1: 'Luxury Vinyl Plank (LVP) Flooring in Tampa Bay & Sarasota',
  metaTitle: 'Luxury Vinyl Plank Flooring in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Luxury vinyl plank on Tampa Bay and Sarasota slabs: moisture tests, waterproof cores, heat at sliders, and condo sound rules. Written proposal. CGC1542451.',
  serviceType: 'Luxury vinyl plank flooring',
  serviceName: 'Flooring',
  defaultCity: 'Hillsborough County',
  image: '/images/hero-great-room.webp',
  imageAlt: 'Open living area with gray wood-look plank flooring running toward a kitchen',
  photo: '/images/service-flooring.webp',
  photoAlt: 'Light wood-look plank floor in a hallway with white walls',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Flooring',
    to: '/services/flooring'
  }, {
    label: 'Luxury vinyl plank'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'Is luxury vinyl plank a good floor in Florida?',
  answer: "Luxury vinyl plank is a waterproof-style floor for slab houses in Tampa Bay and Sarasota, installed only after a moisture test and a flatness check. Brothers Remodelers coordinates the floor under license CGC1542451. The line-item proposal after the walk-through is the price, including transitions, baseboards, and any slab repair the test shows.",
  stats: [{
    num: 'ASTM F2170',
    label: 'In-slab relative humidity test named by flooring practice'
  }, {
    num: 'ASTM F1869',
    label: 'Calcium chloride emission test, used with care on covered slabs'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }],
  sections: [{
    h2: 'Why a Florida slab is the real job',
    blocks: [{
      p: ["Building Science Corporation describes the failure that shows up when a vapor-tight floor is stuck to concrete that is wet or alkaline. Vinyl and similar sheet goods act as a vapor barrier.", {
        t: 'BSI-003, Concrete Floor Problems',
        href: BSC_FLOOR
      }, '.']
    }, {
      p: ["The same organization describes the two tests the flooring trade uses before a finish goes on a slab. ASTM F1869 is the calcium chloride dome test: a sealed dish of salt gains weight from moisture leaving the surface.", {
        t: 'PA-1904',
        href: BSC_WATER
      }, '.']
    }, {
      p: "We do not invent a pass-fail number for your house. The plank manufacturer publishes the relative-humidity limit and the emission limit for that product."
    }, {
      figure: {
        src: '/images/floor-tile.webp',
        alt: 'Large dark floor tile in a living area, shown as the alternative to plank',
        caption: 'Large-format tile is the other slab floor we install often. It wants a flat slab and a crack-isolation plan.'
      }
    }]
  }, {
    h2: 'Waterproof plank, glue-down plank, and a floor over old tile',
    blocks: [{
      p: "Three assemblies cover almost every request we hear in Tampa, St. Petersburg, Clearwater, Sarasota, Bradenton, Largo, and Lakewood Ranch."
    }, {
      table: {
        caption: 'Luxury vinyl plank assemblies compared for a Gulf Coast slab house',
        columns: ['Assembly', 'Where it fits', 'What fails it', 'What we check first'],
        rows: [['Rigid-core floating plank', 'Living rooms, bedrooms, and halls on a slab that is flat enough', 'A hump at a control joint, no expansion gap at a slider, water trapped underneath', 'Flatness, perimeter gap, and the manufacturer moisture limit'], ['Glue-down vinyl plank', 'A floor that must not float, including some condos and tight transitions', 'Wet or high-pH concrete that re-emulsifies the adhesive', 'ASTM F2170 or F1869 against that adhesive sheet'], ['Plank over existing tile', 'Sound tile that is well bonded and flat, when removal would dust the whole house', 'Loose tiles, a hollow pan, or a height that blocks the lanai door', 'Bond of the old tile, lippage, and the new door clearance'], ['Laminate with a wood-fiber core', 'A dry upstairs room, rarely a slab bath or a lanai threshold', 'Any standing water, including a washer overflow', 'We usually decline it for a ground-floor wet path']]
      }
    }, {
      p: "Going over tile is a yes only when the tile is stuck. We tap it."
    }, {
      p: "Removal is the other path. Old vinyl, carpet, and adhesive come out, and the slab is cleaned until the test is meaningful."
    }]
  }, {
    h2: 'Heat, sliders, and the rooms that get wet',
    blocks: [{
      p: "Afternoon sun on a west slider in Clearwater, Sarasota, or south Tampa heats the first three feet of floor. Vinyl moves with heat."
    }, {
      p: "Lanai thresholds and garage-adjacent rooms are where Florida floors get wet even when the product is waterproof. We detail the transition so water from the lanai is not pitched back into the field of the floor."
    }, {
      p: "Bathrooms can take a waterproof plank when the homeowner wants a warmer floor than tile. The toilet is pulled and reset, and the flange height has to match the new thickness."
    }]
  }, {
    h2: 'What changes the installed price',
    blocks: [{
      p: "The plank carton is the smallest part of many jobs. These are the lines that move a Tampa Bay or Sarasota number, and they are written out after the walk-through."
    }, {
      table: {
        caption: 'Price drivers for luxury vinyl plank in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota',
        columns: ['Line', 'Why it is separate', 'When it shows up'],
        rows: [['Plank and wear layer', 'A thicker wear layer and a longer manufacturer warranty cost more at the supplier', 'Every job, as an allowance until the color is chosen'], ['Moisture test and any coating', 'The test is cheap next to a failed glue-down floor', 'Glue-down, and any rigid core whose sheet requires it'], ['Flatness repair', 'Floating plank telegraphs ridges and control joints', 'Older slabs in south Tampa, Seminole Heights, and mid-century Sarasota'], ['Removal and haul-off', 'Carpet, tile, and adhesive are labor, not a free extra', 'Almost every replacement'], ['Transitions, base, and doors', 'Undercut doors and reducers at tile baths are finish work', 'Every room that meets a different floor or a slider'], ['Furniture and appliances', 'Moving a kitchen or a piano is time', 'Only when you ask us to, and it is written']]
      }
    }, {
      p: ["Flooring by itself usually does not need a building permit. The moment the floor is part of a permitted kitchen, bath, or wall change, it rides inside that permit.", {
        t: 'City of Tampa',
        href: TAMPA
      }, ', ', {
        t: 'Hillsborough County',
        href: HILLS
      }, ', ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, ', or ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, ' page for the desk that owns the address.']
    }, {
      p: ['Financing, when you want it, is through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The ', {
        t: 'financing page',
        to: '/financing/'
      }, ' explains the offer. The license on the contract is CGC1542451, verifiable on the ', {
        t: 'DBPR license detail',
        href: DBPR
      }, '. The workmanship warranty is two years, plus whatever warranty the plank manufacturer prints for that wear layer.']
    }]
  }, {
    h2: 'LVP next to tile, epoxy, and a kitchen',
    blocks: [{
      p: ['Tile remains the better floor in a shower, on a lanai that floods, and anywhere you want a grout joint you can scrub for twenty years. The ', {
        t: 'flooring hub',
        to: '/services/flooring/'
      }, ' covers tile and wood as well as plank. A garage slab that needs a coating is the ', {
        t: 'epoxy floor',
        to: '/services/epoxy-flooring/'
      }, ' page, not this one. We do not run interior plank out onto a driveway.']
    }, {
      p: ['Kitchens are where plank, the dishwasher, and the sink meet. Keeping the sink where it is avoids a slab cut. Moving it is plumbing, done by a licensed plumbing specialty trade partner, and it is a different scope from the floor. Read the ', {
        t: 'kitchen remodel cost guide',
        to: '/guides/kitchen-remodel-cost/'
      }, ' if the cabinets are changing too. A bath that is being rebuilt is the ', {
        t: 'bathroom remodel cost guide',
        to: '/guides/bathroom-remodel-cost/'
      }, '.']
    }, {
      p: "The floor is ready for furniture when the manufacturer says it is. Floating floors are walkable the day they lock. Glue-down floors wait for the adhesive. We write that wait on the proposal so a mover is not booked for the wrong morning."
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a plank price for these rooms',
  quoteText: 'Tell us the city and whether the floor is going over tile, carpet, or bare slab. We test what the product requires, then send the line-item proposal.',
  cta: 'Request a flooring estimate',
  faqs: [{
    q: 'Is luxury vinyl plank a good floor for a Florida house?',
    a: "It is a strong choice on a slab when the core is waterproof and the concrete has been tested against the product sheet. It handles lanai splash and a humid house better than a wood-fiber laminate."
  }, {
    q: 'What is the difference between waterproof and water-resistant plank?',
    a: "A waterproof core does not swell when it gets wet. Water-resistant usually means the surface sheds a spill for a while and the core is still a fiber product that swells if water sits."
  }, {
    q: 'How much does luxury vinyl plank cost installed in Tampa Bay?',
    a: "The carton price ignores flatness repair, removal, moisture treatment, transitions, and baseboards. Those lines are what change a Sarasota or Tampa number. You get them in a written proposal after the walk-through, under license CGC1542451."
  }, {
    q: 'Can luxury vinyl plank go over existing tile?',
    a: "Yes, when the tile is bonded, flat, and the added height still clears the sliding doors, the dishwasher, and the toilet flange. Loose or hollow tile comes up. We measure the stack before the plank is ordered."
  }, {
    q: 'Do you need a moisture test on a Florida slab?',
    a: "Yes when the product or the adhesive requires it, which is the normal case for glue-down and for many rigid cores. ASTM F2170 reads humidity inside the slab."
  }, {
    q: 'Why do vinyl floors fail on concrete?',
    a: "A vapor-tight floor over a damp, high-pH slab lets latex adhesive soften. Building Science Corporation documents that failure mode."
  }, {
    q: 'Will plank buckle next to a sliding glass door?',
    a: "It can, if the sun-heated rows have no room to move. West and south sliders in Pinellas and Sarasota are the hot ones. We leave the gap the sheet requires and cover it with base or a transition."
  }, {
    q: 'Is luxury vinyl plank better than tile in a Tampa house?',
    a: "Tile is harder, cooler, and the right surface in a shower and on a wet lanai. Plank is quieter and warmer in bedrooms and living rooms, and a waterproof core is simpler at a kitchen sink than a wood floor."
  }, {
    q: 'Can you install plank in a condo?',
    a: "On the ground floor, usually, once the association alteration form is signed. On an upper floor, only if the declaration allows a hard surface and we install the underlayment the association named."
  }, {
    q: 'Does a new plank floor need a permit?',
    a: "A flooring replacement by itself usually does not. If the same project moves plumbing, opens a wall, or is drawn inside a larger permitted remodel, that permit covers the job. City addresses use the city building department. Unincorporated addresses use the county."
  }, {
    q: 'How long does a luxury vinyl plank installation take?',
    a: "The schedule follows the square footage, the furniture, the removal, and any slab repair. A single living area is not a whole house with three transitions and a tile tear-out. We write the days on the proposal."
  }, {
    q: 'Who installs the floor?',
    a: "Brothers Remodelers installs the flooring under Florida license CGC1542451. If a toilet or a dishwasher has to be reset, a licensed plumbing specialty trade partner does that connection. We coordinate it."
  }, {
    q: 'What warranty covers the plank?',
    a: "Two years on workmanship. The wear layer carries the manufacturer warranty printed for that product, which we hand you at closeout. A wear warranty is not a promise against a flood that runs under the floor for a week."
  }, {
    q: 'Can the floor go in a bathroom?',
    a: "In the dry area of the bath, yes, with the toilet flange matched to the new height. Inside a shower, no. A shower is a sloped, waterproofed pan, which is a bathroom remodel, not a plank detail."
  }, {
    q: 'Do you finance a flooring project?',
    a: "Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. The proposal is still a scope and a price. The financing is a way to pay that price, not a change to the floor assembly."
  }],
  related: [{
    label: 'Flooring',
    to: '/services/flooring/'
  }, {
    label: 'Tile floor installation',
    to: '/services/flooring/tile-installation/'
  }, {
    label: 'Flooring in Tampa',
    to: '/services/flooring/tampa/'
  }, {
    label: 'Epoxy garage floors',
    to: '/services/epoxy-flooring/'
  }, {
    label: 'Kitchen remodeling',
    to: '/services/kitchen-remodeling/'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling/'
  }, {
    label: 'Kitchen remodel cost',
    to: '/guides/kitchen-remodel-cost/'
  }]
};
