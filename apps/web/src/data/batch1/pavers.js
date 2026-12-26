import { DATE, DBPR, FEMA_MSC, FBC, MANATEE, PASCO, SARASOTA_CO, byline } from './sources.js';
const sources = [{
  href: FEMA_MSC,
  label: 'FEMA Flood Map Service Center'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: DBPR,
  label: 'Florida DBPR license detail for CGC1542451'
}, {
  href: PASCO,
  label: 'Pasco County'
}, {
  href: MANATEE,
  label: 'Manatee County'
}, {
  href: SARASOTA_CO,
  label: 'Sarasota County'
}];
export const paverPage = {
  path: '/services/driveways/paver-patios/',
  kind: 'service',
  date: DATE,
  h1: 'Paver Patios & Pool Decks in Tampa Bay & Sarasota',
  metaTitle: 'Paver Patios & Pool Decks in Tampa Bay & Sarasota',
  metaDescription: 'Paver patios and pool decks in Tampa Bay and Sarasota: sandy base, drainage, heat, HOA review, and flood-zone grade. Line-item proposal. CGC1542451.',
  serviceType: 'Paver patio installation',
  serviceName: 'Driveways',
  defaultCity: 'Sarasota County',
  image: '/images/stock/interlocking-pavers.webp',
  imageAlt: 'Close view of light gray interlocking concrete pavers with open joints',
  photo: '/images/stock/herringbone-pavers.webp',
  photoAlt: 'Herringbone pattern of gray concrete pavers seen from above',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Driveways',
    to: '/services/driveways'
  }, {
    label: 'Paver patios'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'What goes into a paver patio that lasts in Tampa Bay?',
  answer: "A paver patio or pool deck in Tampa Bay and Sarasota is the base, the edge restraint, and the drainage, not the carton of the paver. Brothers Remodelers builds that field on compacted base and bedding sand. A flat yard needs a drain or a longer slope so water leaves the house.",
  stats: [{
    num: 'Base first',
    label: 'Sand without compaction is why pavers settle'
  }, {
    num: 'Slope',
    label: 'Surface water has to leave the patio and the pool coping'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }],
  sections: [{
    h2: 'What a paver patio is, and what it is not',
    blocks: [{
      p: "A paver patio is individual concrete units set on a compacted aggregate base, with sand in the joints and a restraint at the edge so the field cannot walk outward. You can lift a unit later and reset it."
    }, {
      p: "Clay brick, quarry tile, travertine, and stamped concrete get sold under the same weekend word, patio. They are not the same assembly."
    }, {
      figure: {
        src: '/images/stock/brick-patio.webp',
        alt: 'Covered patio with square clay tiles, columns, and a metal roof',
        // TODO: swap for CompanyCam job photo
        caption: 'Clay tile under a cover. This is a different surface from interlocking concrete pavers Photo: Alexander F Ungerer / Pexels.'
      }
    }, {
      p: ['Driveways in the same materials are the ', {
        t: 'driveways',
        to: '/services/driveways/'
      }, ' page. A screen enclosure or a lanai structure over the patio is ', {
        t: 'sunrooms and lanais',
        to: '/services/sunrooms-lanais/'
      }, '. The pool vessel itself is ', {
        t: 'pools',
        to: '/services/pools/'
      }, '.']
    }]
  }, {
    h2: 'Pavers, stamped concrete, and stone around a pool',
    blocks: [{
      table: {
        caption: 'Patio surfaces compared for heat, slip, and repairs around Tampa Bay pools',
        columns: ['Surface', 'Heat in full sun', 'If it cracks or settles', 'Best fit'],
        rows: [['Concrete pavers', 'Color matters. Lighter units stay kinder at noon than a dark charcoal field', 'Lift and reset the units that moved. The rest of the patio stays', 'Most pool decks and patios on sand, if the base is real'], ['Stamped concrete', 'A large slab holds heat. A light integral color helps', 'A crack runs through the pattern. Repair is a patch, not a single unit', 'A simple shape where you want one continuous surface'], ['Travertine or other stone', 'Many light stones stay cooler than dark concrete. Wet stone can be slick if the finish is polished', 'Individual pieces can be replaced if the bed is still sound', 'A pool deck where bare feet are the point, after the finish is chosen for wet feet'], ['Clay tile on a mortar bed', 'Tile can be hot or moderate depending on color', 'A cracked unit is a tile repair, and the bed is part of the repair', 'A covered lanai, not an open deck that floods']]
      }
    }, {
      p: "Bare feet decide the pool deck more than the street view does. We set a sample in the sun at your house when the choice is close, instead of trusting a showroom that is air-conditioned."
    }, {
      p: "Saltwater pools and a screen cage change the metal, not the paver. Aluminum furniture and a cage fastener corrode."
    }]
  }, {
    h2: 'Permits, HOA review, covers, and flood zones',
    blocks: [{
      p: "An open paver patio on grade, with no roof, often does not need a building permit. The moment you add a solid cover, a screen enclosure, electric lighting, a gas fire feature, or a structure tied to the house, the building department is in the job."
    }, {
      p: ["Some neighborhoods also limit how much of the lot can be hard surface, because rain has to soak somewhere. If the lot is already tight, we ask the county or the city before we draw a patio that covers the remaining yard.", {
        t: 'FEMA map',
        href: FEMA_MSC
      }, ' before the first load of base rock. The ', {
        t: 'FEMA 50 percent guide',
        to: '/guides/fema-50-percent-rule/'
      }, ' is for work on the building. A patio is not automatically outside that conversation if it is part of a larger permitted project.']
    }, {
      p: ["Lakewood Ranch, Wesley Chapel, and many Brandon and Riverview subdivisions want an architectural review even when the county does not want a permit. We submit the layout, the color, and the setback they ask for, and we wait.", {
        t: 'Pasco',
        href: PASCO
      }, ', ', {
        t: 'Manatee',
        href: MANATEE
      }, ', and ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, '.']
    }]
  }, {
    h2: 'What changes the price, including sealing',
    blocks: [{
      p: "Square footage matters, and it is the least honest way to compare two bids. These are the lines that actually move."
    }, {
      table: {
        caption: 'What changes a paver patio price in Tampa Bay and Sarasota',
        columns: ['Line', 'Why it is not free', 'When it grows'],
        rows: [['Excavation and haul-off', 'The old soil or the old slab has to leave', 'A patio replacing a cracked concrete slab'], ['Base depth and compaction', 'A foot-traffic patio and a vehicle pad are different sections', 'Pool decks that also take equipment'], ['Edge restraint and borders', 'The field creeps without a locked edge', 'Curves, circles, and a soldier course'], ['Drainage', 'A flat yard needs a drain or a longer slope', 'Houses where the lanai is the low point'], ['Steps and retaining', 'A raised patio is structure, not just pavers', 'Older lots that fall toward a lake or a canal'], ['Sealer', 'A film sealer is a maintenance coat, not the base', 'Only if you want color enhanced. It is optional and it has to be reapplied later']]
      }
    }, {
      p: "The sealer manufacturer prints a recoat window, and a patio in full Sarasota sun loses film faster than one under a screen. Joint sand has to stay in the joints or ants and rain empty them."
    }, {
      p: "DIY fails at the base and the edges, not at the pretty border. Renting a plate compactor and still skipping lifts is how a patio looks level in March and rocks by September."
    }]
  }, {
    h2: 'Screens, furniture, and the first year',
    blocks: [{
      p: "A screen enclosure keeps leaves out and also traps heat. Pavers under a cage still need slope, because the cage does not stop a blowing rain."
    }, {
      p: "Wait to set heavy grill pads until the edge restraint has done its job and you have walked the slope in a rain. A furniture dent in bedding sand is rare."
    }, {
      p: "The first heavy rain is the inspection you can do yourself. Water should leave. Joints should still be full. If a low corner holds water against the house, call before you seal anything. Sealer on a badly sloped patio just makes the birdbath shiny."
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a patio price for this yard',
  quoteText: 'Tell us the city, whether a pool is already there, and whether a screen cage is part of the wish. We measure the grade, then send the line-item proposal.',
  cta: 'Request a patio estimate',
  faqs: [{
    q: 'How much does a paver patio cost per square foot in Florida?',
    a: "Published Florida prices run $10 to $25 per square foot installed, with an average of $16. That is a market figure, not our quote. The base, the drainage and the access decide where a yard falls, and our paver patio cost guide shows each part."
  }, {
    q: 'Do pavers sink in Florida sand?',
    a: "They sink when the structural base was skipped and the units sit on loose sand, or when water washes the base out at an unrestrained edge."
  }, {
    q: 'Pavers or stamped concrete for a pool deck?',
    a: "Pavers can be lifted and reset if one area settles, and a light color stays more comfortable in the sun. Stamped concrete is one slab with a pattern, and a crack is a patch through that pattern."
  }, {
    q: 'Are pavers cooler than concrete?',
    a: "Color and shade do more than the word paver. A light paver in shade under a screen is kinder at noon than a dark paver in full sun. We set samples outside at the house when the deck is for bare feet."
  }, {
    q: 'Do I need a permit for a paver patio?',
    a: "An on-grade patio with no roof often does not. A cover, a screen enclosure, electric, gas, or a structure attached to the house usually does."
  }, {
    q: 'Will an HOA stop a paver patio?',
    a: "Many associations in Lakewood Ranch, Wesley Chapel, and similar planned communities review color, setback, and drainage before you start. We submit what they ask for and wait for the answer. Building first is how a finished patio gets rejected."
  }, {
    q: 'Can you pave around an existing pool?',
    a: "Yes. The coping elevation and the deck slope are the layout. If the contract also rebuilds the pool shell or the equipment, a licensed pool specialty trade partner does that work. The pavers are the hardscape."
  }, {
    q: 'How do you keep the patio from flooding the house?',
    a: "The surface falls away from the door track and the wall. If the yard is too flat, a drain is part of the scope."
  }, {
    q: 'What about flood zones and fill?',
    a: "If the lot is in a Special Flood Hazard Area, we look at the FEMA map before we add fill or raise a patio against the house."
  }, {
    q: 'How often should pavers be sealed?',
    a: "Only if you choose a sealer, and then on the interval that sealer manufacturer prints. Sun under an open Sarasota sky wears film faster than a screened lanai. Sealer is not a substitute for joint sand."
  }, {
    q: 'What is polymeric sand?',
    a: "Joint sand with a binder that sets after it is watered. It resists washout better than plain sand when it is installed clean."
  }, {
    q: 'Can I install a paver patio myself?',
    a: "A small walk is a reasonable DIY if you compact in lifts and lock the edges."
  }, {
    q: 'How long does it take to build a paver patio?',
    a: "The schedule follows the area, the access for the base trucks, the HOA wait, and whether an old slab has to come out. We write it after the site visit."
  }, {
    q: 'What warranty covers the patio?',
    a: "Two years on workmanship under CGC1542451. The paver manufacturer warranty covers the unit against defects in the paver, not stains, not a skipped base, and not a sealer you add later. Both documents are part of closeout."
  }, {
    q: 'Do you finance patios?',
    a: "Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. It pays the proposal. It does not change the base section or the drainage."
  }],
  related: [{
    label: 'Paver patio cost',
    to: '/guides/paver-patio-cost-florida/'
  }, {
    label: 'Driveways',
    to: '/services/driveways/'
  }, {
    label: 'Driveway cost',
    to: '/guides/driveway-cost-florida/'
  }, {
    label: 'Pools',
    to: '/services/pools/'
  }, {
    label: 'Sunrooms and lanais',
    to: '/services/sunrooms-lanais/'
  }, {
    label: 'Concrete and foundations',
    to: '/services/concrete-foundations/'
  }, {
    label: 'FEMA 50 percent rule',
    to: '/guides/fema-50-percent-rule/'
  }, {
    label: 'Financing',
    to: '/financing/'
  }]
};
