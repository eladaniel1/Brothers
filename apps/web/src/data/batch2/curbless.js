import { ACCESS, ACCESS_GUIDE, CVV, DATE, DBPR, FBC, HILLS, PINELLAS, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
  href: ACCESS,
  label: 'U.S. Access Board, ADA Chapter 6, shower compartments'
}, {
  href: ACCESS_GUIDE,
  label: 'U.S. Access Board, bathing rooms guide'
}, {
  href: CVV,
  label: '2025 Cost vs. Value Report, Sarasota market, Journal of Light Construction'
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
export const curblessPage = {
  path: '/services/bathroom-remodeling/curbless-roll-in-showers/',
  kind: 'service',
  date: DATE,
  h1: 'Curbless & Roll-In Showers in Tampa Bay & Sarasota',
  metaTitle: 'Curbless & Roll-In Showers in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Zero-threshold roll-in showers on Tampa Bay slabs: recess or ramp, linear drains, waterproofing, and grab-bar blocking. CGC1542451.',
  serviceType: 'Curbless roll-in shower',
  serviceName: 'Bathroom Remodeling',
  defaultCity: 'Hillsborough County',
  image: '/images/walk-in-shower.webp',
  imageAlt: 'Tiled walk-in shower with a glass enclosure',
  photo: '/images/project-bath.webp',
  photoAlt: 'Bathroom with a tiled shower opening',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling'
  }, {
    label: 'Curbless and roll-in showers'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'Can a Florida slab take a curbless roll-in shower?',
  answer: "A curbless roll-in shower in Tampa Bay and Sarasota is a recessed pan with a linear drain and a waterproof membrane, not a low curb with a new name. Brothers Remodelers builds that pan under CGC1542451. A licensed plumbing specialty trade partner sets the valve and the drain. The written proposal after we see the slab is the price.",
  stats: [{
    num: '30 by 60',
    label: 'Minimum clear inches for a standard roll-in in the ADA Standards'
  }, {
    num: 'No curb',
    label: 'The entry this page is about, not a low dam'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }],
  sections: [{
    h2: 'How this differs from a walk-in shower',
    blocks: [{
      p: ['A walk-in shower is any shower you step into instead of climbing a tub wall. It can keep a curb. The page for that broader job, including a low curb when the floor cannot disappear, is ', {
        t: 'walk-in showers',
        to: '/services/bathroom-remodeling/walk-in-showers/'
      }, "This page is the narrower job: no dam at all, planned so a wheelchair can roll in, on a slab-on-grade house in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota."]
    }, {
      p: "Aging in place is the reason most people ask. A parent is staying in the Largo house."
    }, {
      p: ['The parent bathroom service is ', {
        t: 'bathroom remodeling',
        to: '/services/bathroom-remodeling/'
      }, '. A tub that is leaving, when a curb will remain, is the ', {
        t: 'tub-to-shower conversion',
        to: '/services/bathroom-remodeling/tub-to-shower-conversion/'
      }, '. A bathing fixture with a door, when a shower is not what you want, is ', {
        t: 'walk-in tubs',
        to: '/services/bathroom-remodeling/walk-in-tubs/'
      }, '.']
    }]
  }, {
    h2: 'Recessing the slab versus ramping the room',
    blocks: [{
      p: "Two geometries remove a curb. They are not interchangeable, and the proposal names which one the house can take."
    }, {
      table: {
        caption: 'Zero-threshold approaches on a concrete slab in Tampa Bay and Sarasota',
        columns: ['Approach', 'What has to be true', 'Where it fails', 'What we verify first'],
        rows: [['Recessed pan', 'The slab can be lowered in the shower footprint and sloped to the drain', 'Post-tension cables, a beam, or a drain that cannot reach the new low point', 'Whether the slab is conventional or post-tensioned, before any saw'], ['Ramp in the room', 'The bathroom is long enough that the ramp ends before the door and the toilet', 'A small hall bath where the ramp would land under the lavatory', 'A measured profile from the doorway to the back wall'], ['Linear drain at the entry', 'The wet area starts at the threshold and the slope runs back or to the drain body', 'A drain placed where the chair wheels drop into a trench', 'The drain the membrane system lists, and the slope that sheet prints'], ['Kept curb', 'The slab cannot be cut and the room cannot hold a ramp', 'Calling it curbless on the invoice', 'We move the scope to the walk-in shower page and price the curb height']]
      }
    }, {
      p: "A conventional slab can often be sawn and chipped down inside the shower, then rebuilt to the slope. A post-tensioned slab has steel cables under tension."
    }, {
      p: "A ramp keeps the structure and spends the floor. It only works when the rise is short and the run is long enough that a chair can use it and a person on foot does not trip."
    }]
  }, {
    h2: 'Grab-bar blocking and the ADA roll-in size',
    blocks: [{
      p: ["The ADA Standards, published by the U.S. Access Board, describe a standard roll-in shower as 30 inches wide minimum by 60 inches deep minimum, clear inside, with a 60-inch-wide minimum entry on the face, and a 30-by-60-inch clearance outside that face.", {
        t: 'ADA Chapter 6, section 608',
        href: ACCESS
      }, '. The plain-language guide is the ', {
        t: 'bathing rooms guide',
        href: ACCESS_GUIDE
      }, '.']
    }, {
      p: "A private single-family house in Pasco or Manatee is not automatically reviewed as a public bathing room."
    }, {
      p: ['The Florida Building Code is the code the local permit uses for the residence. Accessibility chapters apply when the occupancy requires them. We ask which rules the reviewer will use before the pan is drawn. The code home is the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, '. Blocking, the membrane, and the slope are in the scope either way.']
    }]
  }, {
    h2: 'Permits, condos, and what the price is not',
    blocks: [{
      p: ['A new pan and a moved drain are plumbing. The permit is filed with the city or the county that owns the parcel. City of Tampa lots use the ', {
        t: 'city',
        href: TAMPA
      }, '. Unincorporated Hillsborough, including Brandon and Riverview, uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. Pinellas, including many Largo addresses outside city limits, uses ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, '. Sarasota County lots use ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, '. Condo and HOA alteration forms in Lakewood Ranch, St. Petersburg towers, and Sarasota buildings are a separate approval. Water shutoff windows are whatever the association allows. We do not start demo on a shutoff day we do not have in writing.']
    }, {
      p: ['The 2025 Cost vs. Value Report prices one universal-design bathroom at $41,630 in the Sarasota market. That row is a whole room of a defined size, and it is not a line item for recessing your slab. The table is here: ', {
        t: 'Sarasota market, Journal of Light Construction',
        href: CVV
      }, '. More of those room benchmarks are on the ', {
        t: 'bathroom remodel cost',
        to: '/guides/bathroom-remodel-cost/'
      }, ' page. Your shower is priced from the slab, the drain move, the membrane, the tile, and whether the room can hold the clearance.']
    }, {
      table: {
        caption: 'What changes the price of a curbless shower, without a published rate',
        columns: ['Line', 'Why it is not in a fixture allowance', 'When it appears'],
        rows: [['Slab recess or ramp', 'Saw-cut, haul-off, and a new sloped fill are structure and finish', 'Almost every true zero-threshold pan on a slab'], ['Drain and valve', 'Underground pipe rarely matches a new linear drain', 'When the old tub drain is in the wrong place, which is typical'], ['Membrane and flood test', 'The system inspection happens before tile', 'Every curbless pan we build'], ['Blocking and bars', 'Solid backing is in the wall, not a later accessory', 'When the walls are open, which is this scope'], ['Clearance changes', 'A door, a vanity, or a toilet may have to move', 'Hall baths that cannot fit a 60-inch entry'], ['Association conditions', 'Shutoff, hours, and insurance certificates', 'Condos and HOA villas']]
      }
    }, {
      p: ['Financing, when you want it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', {
        t: 'financing',
        to: '/financing/'
      }, '. The license is CGC1542451 on the ', {
        t: 'DBPR record',
        href: DBPR
      }, '. Workmanship is two years. The membrane, the valve, and the glass carry their manufacturer warranties.']
    }]
  }, {
    h2: 'What we will not pretend',
    blocks: [{
      p: "A curbless shower is not leak-prone when the membrane is continuous, the slope matches the drain, and the linear drain is the one the system lists. It is leak-prone when someone knocks the curb off and tiles the old pan."
    }, {
      p: "A recess with a moved drain and a tile cure is a different schedule from a ramp in a large primary bath."
    }, {
      cards: [{
        tag: 'This page',
        name: 'Zero threshold',
        fact: "Recess or ramp, linear drain, continuous membrane, blocking for bars.",
        note: "Wheelchair entry is the test. A short curb fails that test."
      }, {
        tag: 'Other page',
        name: 'Walk-in with a curb',
        fact: "A shower you step into, including a low curb when the slab cannot drop.",
        note: "Use the walk-in shower page for that scope."
      }, {
        tag: 'Not this',
        name: 'A glossy floor',
        fact: "Wall tile on a wet slope is a slip problem and a puddle problem.",
        note: "Floor tile follows the wet-use sheet and the slope."
      }, {
        tag: 'Not this',
        name: 'A cut cable',
        fact: "Post-tension slabs are identified before a saw is brought in.",
        note: ""
      }]
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a price for a zero-threshold shower',
  quoteText: 'Tell us whether someone needs to roll in. We look at the slab, then send a line-item proposal.',
  cta: 'Request a bathroom estimate',
  faqs: [{
    q: 'What is a roll-in shower?',
    a: "A zero-threshold shower a wheelchair or shower chair can enter without climbing a dam. The floor slopes to a drain, the membrane is continuous, and the entry is the full width you planned."
  }, {
    q: 'Is a curbless shower the same as a walk-in shower?',
    a: "No. Walk-in means you step in instead of climbing a tub. It can keep a curb."
  }, {
    q: 'Can you cut a Florida slab for a curbless shower?',
    a: "A conventional slab can often be recessed inside the shower footprint. If the drawings are missing, we stop and identify the slab. The drain move is done by a licensed plumbing specialty trade partner."
  }, {
    q: 'What is the difference between recessing and ramping?',
    a: "Recessing lowers the shower floor so the slope to the drain starts at the bathroom floor. Ramping raises a path in the room so a chair can climb to a pan that was not lowered."
  }, {
    q: 'Are curbless showers more likely to leak?',
    a: "They leak when the old curb is removed and the old waterproofing edge is left in place."
  }, {
    q: 'What size is an ADA roll-in shower?',
    a: "The ADA Standards describe a standard roll-in as 30 inches wide minimum by 60 inches deep minimum, with a 60-inch-wide entry and a 30-by-60-inch clearance outside. A private house is not automatically required to meet that compartment."
  }, {
    q: 'Do I have to install grab bars?',
    a: "In a residential dwelling unit, the ADA Standards allow the bars to be omitted if reinforcement is installed so the bars can be added later in the right places. We install that blocking while the walls are open."
  }, {
    q: 'Where do the grab bars go?',
    a: "On a standard roll-in without a seat, the Access Board places bars on three walls. With a seat, bars go on the back wall and the side opposite the seat, not above the seat."
  }, {
    q: 'What tile is safe on a wet shower floor?',
    a: "A small tile or mosaic that can follow the slope, with a DCOF and a wet-interior use published by the manufacturer under ANSI A326.3. Large tile on a slope makes puddles and lippage."
  }, {
    q: 'Does a curbless shower need a permit?',
    a: "Yes. A new pan and a drain are plumbing."
  }, {
    q: 'Is $41,630 the price of a curbless shower?',
    a: "No. That is the 2025 Cost vs. Value figure for one universal-design bathroom in the Sarasota market. It is a whole defined room, not the cost of recessing your slab. Your price is the line-item proposal after the visit."
  }, {
    q: 'How long does a curbless shower take?',
    a: "The schedule follows the recess or the ramp, the drain move, the membrane inspection, the tile cure, and the glass template if there is glass. We write the days after we see the room."
  }, {
    q: 'Who does the plumbing?',
    a: "A licensed plumbing specialty trade partner sets the drain and the valve. A licensed electrical specialty trade partner does a new fan or light circuit if one is required."
  }, {
    q: 'Will a shower door work on a curbless pan?',
    a: "A track can become a new curb. A curtain, or a panel detailed so water returns to the linear drain, is the usual close. If you want glass, it is templated after the tile. We draw the bottom detail."
  }, {
    q: 'What warranty covers the shower?',
    a: "Two years on workmanship under CGC1542451. The membrane, the valve, and any glass carry the manufacturer warranties we hand you at closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval."
  }],
  related: [{
    label: 'Walk-in showers',
    to: '/services/bathroom-remodeling/walk-in-showers/'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling/'
  }, {
    label: 'Tub to shower conversion',
    to: '/services/bathroom-remodeling/tub-to-shower-conversion/'
  }, {
    label: 'Walk-in tubs',
    to: '/services/bathroom-remodeling/walk-in-tubs/'
  }, {
    label: 'Bathroom remodel cost',
    to: '/guides/bathroom-remodel-cost/'
  }, {
    label: 'Tile floor installation',
    to: '/services/flooring/tile-installation/'
  }, {
    label: 'Shower door installation',
    to: '/services/bathroom-remodeling/shower-door-installation/'
  }, {
    label: 'Bathtub replacement',
    to: '/services/bathroom-remodeling/bathtub-replacement/'
  }, {
    label: 'Walk-in tub cost',
    to: '/guides/walk-in-tub-cost-florida/'
  }]
};
