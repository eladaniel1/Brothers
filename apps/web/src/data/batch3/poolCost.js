import { DATE, DBPR, FBC, FBC_REPORT, FEMA_MSC, HILLS, MANATEE, NFPA, PASCO, PINELLAS, POOL_CH, S515_27, S515_29, S553, S713, SARASOTA_CITY, SARASOTA_CO, SWFWMD, TAMPA, byline } from './sources.js';
const sources = [{
  href: S515_27,
  label: 'Florida Statutes section 515.27, residential pool safety feature options'
}, {
  href: S515_29,
  label: 'Florida Statutes section 515.29, residential swimming pool barrier requirements'
}, {
  href: POOL_CH,
  label: '2023 Florida Building Code, Residential, Chapter 45, private swimming pools'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: FBC_REPORT,
  label: 'Florida Building Commission annual report, fiscal year 2025–2026'
}, {
  href: S553,
  label: 'Florida Statutes section 553.73, code edition by permit-application date'
}, {
  href: S713,
  label: 'Florida Statutes section 713.135, notice of commencement'
}, {
  href: SWFWMD,
  label: 'Southwest Florida Water Management District'
}, {
  href: FEMA_MSC,
  label: 'FEMA Flood Map Service Center'
}, {
  href: NFPA,
  label: 'National Fire Protection Association'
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
  href: PASCO,
  label: 'Pasco County'
}, {
  href: MANATEE,
  label: 'Manatee County'
}, {
  href: SARASOTA_CO,
  label: 'Sarasota County'
}, {
  href: SARASOTA_CITY,
  label: 'City of Sarasota'
}, {
  href: "https://www.jlconline.com/cost-vs-value/2025/sarasota-fl/",
  label: "2025 Cost vs. Value Report, Sarasota, Florida, Journal of Light Construction"
}];
export const poolCostPage = {
  path: '/guides/inground-pool-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Inground Pool Cost in Florida: Construction Prices for Tampa Bay & Sarasota',
  metaTitle: 'Inground Pool Cost in Tampa Bay & Sarasota (Florida) | Brothers Remodelers',
  metaDescription: 'Inground pool cost drivers in Tampa Bay and Sarasota: shell, water table, barrier rules, and deck. The on-site visit sets the scope.',
  serviceType: 'Inground pool',
  serviceName: 'Pools',
  defaultCity: 'Hillsborough County',
  image: '/images/service-pools.webp',
  imageAlt: 'Residential swimming pool with a paved deck beside a house',
  photo: '/images/pool-deck.webp',
  photoAlt: 'Pool deck surface next to the water, the walking surface around a residential pool',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Inground pool cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does an inground pool cost in Tampa Bay and Sarasota?',
  answer: "No 2025 Cost vs. Value Sarasota project prices an inground pool. That report's backyard patio, a different project, is $49,259 in the Sarasota market, and it is not a shell, a barrier, or dewatering. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '4 ft',
    label: 'Minimum outside height of a residential pool barrier in section 515.29'
  }, {
    num: '1 of 5',
    label: 'Safety features, at least one required by section 515.27 before final inspection'
  }, {
    num: 'Patio row',
    label: 'The $49,259 Sarasota figure is a backyard patio, not a pool shell'
  }, {
    num: 'Written bid',
    label: 'The only local price. This page does not invent a shell dollar'
  }],
  sections: [{
    h2: 'Why a published average is not your pool',
    blocks: [{
      p: "A national “average pool cost” adds a vinyl liner in a northern yard to a concrete pool on a Gulf lot and divides."
    }, {
      p: ['The install service, including how a project is sequenced, is ', {
        t: 'pools',
        to: '/services/pools/'
      }, '. This page stays on cost, permits, and the safety rules. A paver deck around the water is ', {
        t: 'paver patios and pool decks',
        to: '/services/driveways/paver-patios/'
      }, '. A screen cage is discussed with ', {
        t: 'sunrooms and lanais',
        to: '/services/sunrooms-lanais/'
      }, '. Those pages are scopes. They are not discounts hiding inside a shell price.']
    }, {
      table: {
        caption: 'Cost drivers on an inground pool in Tampa Bay and Sarasota, without a published rate',
        columns: ['Line', 'Why it is not inside a shell allowance', 'When it shows up'],
        rows: [['Access and haul-off', 'A shell price assumes the machine can reach the hole', 'A fenced side yard in St. Petersburg or a locked community in Lakewood Ranch'], ['Dewatering', 'Groundwater in the hole is not a dry excavation', 'Low lots in Pinellas, coastal Manatee, and parts of Hillsborough'], ['Shell type', 'Gunite is formed on site. Fiberglass arrives as a molded shell', 'The shape you drew versus a shape the mold already has'], ['Bonding and equipment', 'The electrical specialty partner’s license, not the shell', 'Every pool. The equipotential bond is inspected'], ['Barrier', 'Statute and code, inspected before the pool is used', 'A new fence, alarms, or a screen enclosure that qualifies'], ['Deck and drainage', 'The walking surface and the slope away from the house', 'Almost every job. A paver deck is its own base'], ['Flood zone', 'Finished floor and equipment elevations come from the survey', 'Lots the FEMA map puts in a Special Flood Hazard Area']]
      }
    }]
  }, {
    h2: 'High water table, dewatering, and the flood map',
    blocks: [{
      p: "Lots along the Pinellas coast, the Manatee River, low parts of Hillsborough, and canal neighborhoods in Sarasota often meet groundwater before the hole is as deep as the deep end. Pumping that water is dewatering."
    }, {
      p: "An empty shell in a high water table wants to float. The engineer’s plan is what says whether a hydrostatic relief valve, added weight, or a dewatering sequence is required, and when the shell can be left empty."
    }, {
      p: ['Flood zone is a different map from the water table. A lot can have shallow groundwater and still sit outside a Special Flood Hazard Area, or the reverse. The map for the parcel is the ', {
        t: 'FEMA Flood Map Service Center',
        href: FEMA_MSC
      }, '. Equipment, an enclosure, and the way the deck meets the house are checked against that map and the local flood ordinance. If other work on the house is happening in the same year, the substantial-improvement rule can matter. That rule is explained on the ', {
        t: 'FEMA 50 percent',
        to: '/guides/fema-50-percent-rule/'
      }, ' page. A pool is not a way around it.']
    }]
  }, {
    h2: 'The Residential Swimming Pool Safety Act, and the code barrier',
    blocks: [{
      p: ["Section 515.27 of the Florida Statutes is the list a new residential pool has to satisfy to pass final inspection and receive a certificate of completion.", {
        t: '515.27',
        href: S515_27
      }, '.']
    }, {
      p: ["If the feature you are using is a barrier, section 515.29 says it is at least 4 feet high on the outside, it does not have gaps a young child can crawl under, squeeze through, or climb over, and it goes around the pool.", {
        t: '515.29',
        href: S515_29
      }, '.']
    }, {
      p: ["The building code the inspector enforces is more specific than the statute’s four-foot sentence.", {
        t: 'Chapter 45',
        href: POOL_CH
      }, ' for the edition it prints. The 9th Edition (2026) has been in effect since Dec 31, 2026, and section 553.73 makes the permit-application date the switch. We design to the edition that application will be judged under, and we cite the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, ' rather than assume the 8th Edition sentences are frozen forever.']
    }, {
      p: "A screen enclosure is not automatically the barrier. It counts when it meets the barrier sections, including doors that self-close and latch."
    }]
  }, {
    h2: 'Decks, bonding, permits, and who does the work',
    blocks: [{
      p: "The deck is the surface you walk on wet. Concrete, pavers, or stone each need a base and a slope that carries water off the deck without dumping it into the house or the neighbor’s yard."
    }, {
      p: ["Electrical bonding is the equipotential grid and the equipment grounding the electrical code requires so a person in the water is not the path of a fault. A licensed electrical specialty trade partner performs that work.", {
        t: 'DBPR record',
        href: DBPR
      }, ' is the license you can look up. The National Electrical Code, as adopted through the Florida Building Code, is the electrical standard. The code publisher’s home for the fire and electrical standards family is ', {
        t: 'NFPA',
        href: NFPA
      }, '.']
    }, {
      p: ['Permits are stacked: building, electrical, and plumbing, plus the barrier inspection before the pool is used. The notice of commencement rules in ', {
        t: 'section 713.135',
        href: S713
      }, ' apply when the contract is the kind that statute covers. We file them. City of Tampa lots use the ', {
        t: 'city',
        href: TAMPA
      }, '. Unincorporated Hillsborough, including Brandon and Riverview, uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. The ', {
        t: 'Pinellas',
        href: PINELLAS
      }, ', ', {
        t: 'Pasco',
        href: PASCO
      }, ', ', {
        t: 'Manatee',
        href: MANATEE
      }, ', and ', {
        t: 'Sarasota',
        href: SARASOTA_CO
      }, ' county desks, and the ', {
        t: 'City of Sarasota',
        href: SARASOTA_CITY
      }, ', are the other splits. A mailing address is not the desk.']
    }, {
      p: "Financing, when you want it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The workmanship warranty on the coordination and the work in our contract is two years."
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a price for an inground pool',
  quoteText: 'Tell us the city and whether the lot is on a canal or in a flood zone if you already know. We look at access, the water, and the barrier, then send a line-item proposal. The shell, the bond, and the deck are separate lines.',
  cta: 'Request a pool estimate',
  faqs: [{
    q: 'How much does an inground pool cost in Florida?',
    a: "In Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, the price is the written proposal after the lot is seen. Shell type, access for equipment, dewatering, engineering, the barrier, the deck, and a screen enclosure are separate lines."
  }, {
    q: 'What is not included in a shell price?',
    a: "Often the deck, the barrier, the equipment pad, the electrical bond, dewatering, engineering, and the screen enclosure. A shell you cannot walk to, and that has not passed a barrier inspection, is not a finished pool."
  }, {
    q: 'Is gunite cheaper than fiberglass?',
    a: "Not as a rule we will print. Gunite is formed on site and can follow an odd lot."
  }, {
    q: 'Why does a high water table change the price?',
    a: "Groundwater in the excavation has to be pumped, and an empty shell can float. The engineer specifies relief, weight, or a dewatering sequence."
  }, {
    q: 'Do I need a permit to build a pool?',
    a: "Yes. A residential pool is a building permit plus the trade permits for piping and electrical, and a barrier inspection."
  }, {
    q: 'What does the Residential Swimming Pool Safety Act require?',
    a: "Section 515.27 requires at least one safety feature before final inspection: a barrier that meets section 515.29, an approved safety cover, exit alarms of at least 85 dBA at 10 feet on doors and windows with direct access, self-closing and self-latching doors with the release at least 54 inches above the floor, or a pool alarm certified to ASTM F2208."
  }, {
    q: 'How tall does the pool fence have to be?',
    a: "Section 515.29 says a residential swimming pool barrier is at least 4 feet high on the outside, with no gaps a young child can crawl under, squeeze through, or climb."
  }, {
    q: 'Does my existing yard fence count?',
    a: "Only if it is on the perimeter of the pool and it meets section 515.29. A fence around the whole yard, with the house and the pool on the same side, is not automatically the barrier."
  }, {
    q: 'Is a screen enclosure a pool barrier?',
    a: "It can be, when the enclosure and its doors meet the barrier sections in the statute and in Chapter 45. An enclosure door that does not self-close and latch is not the feature."
  }, {
    q: 'Who bonds the pool?',
    a: "A licensed electrical specialty trade partner. Pool construction is a licensed pool specialty trade partner. Brothers Remodelers coordinates both under CGC1542451 and does not treat those specialty licenses as the general contractor license. Bonding is inspected. It is not optional equipment."
  }, {
    q: 'Does a pool in a flood zone cost more?',
    a: "It can. The FEMA map and the local flood ordinance drive equipment elevation, how the deck meets the house, and whether other work on the house trips the substantial-improvement rule."
  }, {
    q: 'How long does pool construction take?',
    a: "The schedule follows engineering, dewatering, inspections, the deck, and any screen permit. We write it after the lot is seen."
  }, {
    q: 'Will the association have a say?',
    a: "If the lot is in an association, yes. Lakewood Ranch, Wesley Chapel, and many Pinellas communities record rules on cages, fences, and equipment location."
  }, {
    q: 'Can I finance a pool?',
    a: "When you want financing, the partners are Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. This page does not quote a payment. The contract price is the proposal. A notice of commencement is filed when section 713.135 applies."
  }, {
    q: 'What warranty covers the pool?',
    a: "Two years on the workmanship in our contract, under CGC1542451. Equipment and the shell finish carry the manufacturer warranties we hand you at the end. The specialty trade partners’ licenses cover their own work."
  }],
  related: [{
    label: 'Pools',
    to: '/services/pools/'
  }, {
    label: 'Paver patios and pool decks',
    to: '/services/driveways/paver-patios/'
  }, {
    label: 'Sunrooms and lanais',
    to: '/services/sunrooms-lanais/'
  }, {
    label: 'FEMA 50 percent rule',
    to: '/guides/fema-50-percent-rule/'
  }, {
    label: 'Fencing',
    to: '/services/fencing/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }]
};
