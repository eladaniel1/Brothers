import { DATE, DBPR, FBC, FEMA_MSC, HILLS, MANATEE, PASCO, PINELLAS, S553, S553_79, SARASOTA_CITY, SARASOTA_CO, TAMPA, TAMPA_DRIVE, TAMPA_INSPECT, TAMPA_ROW, TAMPA_TTM, byline } from './sources.js';
const sources = [{
  href: TAMPA_INSPECT,
  label: 'City of Tampa residential inspection list, driveway apron and sidewalks'
}, {
  href: TAMPA_ROW,
  label: 'City of Tampa right-of-way permitting'
}, {
  href: TAMPA_TTM,
  label: 'City of Tampa Transportation Technical Manual, 2023 edition'
}, {
  href: TAMPA_DRIVE,
  label: 'City of Tampa residential driveway permits'
}, {
  href: S553_79,
  label: 'Florida Statutes section 553.79, building permits'
}, {
  href: S553,
  label: 'Florida Statutes section 553.73, code edition by permit-application date'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: FEMA_MSC,
  label: 'FEMA Flood Map Service Center'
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
  href: "https://www.consumerreports.org/cro/news/2006/05/sealcoating-don-t-be-scammed-by-a-drive-by-driveway-sealcoating-job/index.htm",
  label: "Consumer Reports, driveway sealcoating, May 31, 2006"
}];
export const drivewayCostPage = {
  path: '/guides/driveway-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Driveway Cost in Florida: Concrete vs Pavers for Tampa Bay & Sarasota',
  metaTitle: 'Driveway Cost in Tampa Bay & Sarasota: Concrete vs Pavers | Brothers Remodelers',
  metaDescription: 'Concrete, paver, and asphalt driveway cost drivers in Tampa Bay and Sarasota, including right-of-way aprons. The on-site visit sets the scope.',
  serviceType: 'Driveway replacement',
  serviceName: 'Driveways',
  defaultCity: 'Hillsborough County',
  image: '/images/palms-drive.webp',
  imageAlt: 'Florida house with palms and a paved drive to the garage',
  photo: '/images/stock/interlocking-pavers.webp',
  photoAlt: 'Interlocking concrete pavers in a tight pattern',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Driveway cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does a driveway cost in Tampa Bay and Sarasota?',
  answer: "Consumer Reports, on May 31, 2006, put professional sealcoating of a 30-by-14-foot asphalt driveway that needs no patching at $100 to $200. That is a national sealcoat figure, not a new concrete or paver driveway in Tampa Bay. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '6 in',
    label: 'Minimum City of Tampa driveway apron thickness at the pre-pour inspection'
  }, {
    num: '1 ft',
    label: 'Minimum residential flare setback from the side line, at the pavement, in Tampa'
  }, {
    num: '12–15 days',
    label: 'City of Tampa’s stated right-of-way permit review, not a construction duration'
  }, {
    num: 'Written bid',
    label: 'The only local price. This page does not invent a square-foot rate'
  }],
  sections: [{
    h2: 'Concrete, pavers, and asphalt are not one product',
    blocks: [{
      p: "People search “concrete driveway cost” and then compare a paver quote and an asphalt quote as if the three were the same pad with different paint. They are not. The demolition might be shared. The base, the edge, the drainage, and the way the surface fails are not."
    }, {
      table: {
        caption: 'Driveway surfaces compared for Tampa Bay and Sarasota lots',
        columns: ['Surface', 'What the price is really buying', 'What moves the number', 'How it fails here'],
        rows: [['Poured concrete', 'A slab on a prepared base, with joints you can see', 'Thickness, demolition, apron rules, and whether the city allows steel in that apron', 'Cracks at a missing joint, a soft base, or a root'], ['Concrete pavers', 'Units on a compacted base, with edge restraint and joint sand', 'Pattern, border, base depth, and how much of the old slab has to come out', 'Settlement in sand, and weeds or washout where the edge was skipped'], ['Asphalt', 'A flexible pavement, usually over a stone base', 'Access for the paving equipment, and the apron material the right of way will accept', 'A soft print in summer heat, and a ragged edge where it meets a concrete sidewalk'], ['Ribbon or tracks', 'Two strips with a planted center, still a permitted approach', 'The same apron rules, plus how you keep the center from rutting', 'A center that becomes mud, and an apron that still has to meet the street']]
      }
    }, {
      p: "Poured concrete is the surface most City of Tampa aprons are built from, because the inspection list is written around concrete forms, a depth, and a density test. A paver apron can be proposed where the city accepts it."
    }, {
      p: ['The install service, including the base and the drainage, is ', {
        t: 'driveways',
        to: '/services/driveways/'
      }, '. A patio or a pool deck in pavers is a different walking surface, with its own base and its own slope, on the ', {
        t: 'paver patio',
        to: '/services/driveways/paver-patios/'
      }, ' page. This guide stays on the drive you park on. Do not bury a patio price inside a driveway quote, or the reverse.']
    }, {
      figure: {
        src: '/images/concrete-rebar.webp',
        alt: 'Steel reinforcement tied above a prepared concrete base',
        caption: 'Steel belongs where the approved plan and the right-of-way rules allow it. Tampa’s apron inspection list does not allow reinforcement in the apron.'
      }
    }]
  }, {
    h2: 'The apron is a public permit, and the pad is your lot',
    blocks: [{
      p: ['City of Tampa right-of-way permitting covers sidewalk and driveway work in the public right of way. The city says that review takes approximately 12 to 15 business days. The page is here: ', {
        t: 'right-of-way permits',
        href: TAMPA_ROW
      }, '. A separate residential driveway path sits with Construction Services: ', {
        t: 'residential driveways',
        href: TAMPA_DRIVE
      }, '. Work that only replaces the pad inside the property line can still need that site permit. Work that touches the curb, the sidewalk, or the approach needs the right-of-way permit as well. We do not start saw-cutting a curb on a permit that only covers the pad.']
    }, {
      p: ["The pre-pour inspection for a Tampa apron is specific. Forms are set so the apron is 6 inches minimum.", {
        t: 'residential inspection page',
        href: TAMPA_INSPECT
      }, '. That “no reinforcement” line is about the apron and the sidewalk in this inspection section. It is not a rule we silently copy onto a structural slab inside a house. Read it as written.']
    }, {
      p: ["The 2023 Transportation Technical Manual says a residential flare may not start closer than one foot from the adjoining property’s extended line, measured at the edge of street pavement, and a flare may not encroach across that line.", {
        t: 'Transportation Technical Manual',
        href: TAMPA_TTM
      }, '. A delay past five working days means the locate is called again. We do not treat an old locate ticket as still valid.']
    }, {
      p: ['St. Petersburg, Clearwater, Largo, and the unincorporated sides of Pinellas, Hillsborough, Pasco, Manatee, and Sarasota do not inherit Tampa’s 6-inch sentence. Each public-works desk writes its own approach width, its own sidewalk match, and its own review time. Useful front doors: ', {
        t: 'Hillsborough County',
        href: HILLS
      }, ', ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, ', ', {
        t: 'Pasco County',
        href: PASCO
      }, ', ', {
        t: 'Manatee County',
        href: MANATEE
      }, ', ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, ', and the ', {
        t: 'City of Sarasota',
        href: SARASOTA_CITY
      }, '. Florida Statutes section 553.79 is the statewide permit duty when the work is an alteration the building official covers. The statute is ', {
        t: 'section 553.79',
        href: S553_79
      }, '. A right-of-way permit and a building permit can both be real on the same drive.']
    }]
  }, {
    h2: 'Sand, roots, and where the water goes',
    blocks: [{
      p: "The lots we measure from Tampa through Sarasota are often sand, shell, or a thin layer of fill over sand. A slab or a paver field placed on loose sand settles at the tire paths first."
    }, {
      p: "Tree roots are the other local cost. Live oaks and other large trees sit close to drives in south Tampa, St. Petersburg, and Sarasota neighborhoods."
    }, {
      p: ["Summer rain is the drainage problem. A drive that slopes back toward the garage, or toward a neighbor’s lanai, is a drive we will not build just because the old one did.", {
        t: 'FEMA Flood Map Service Center',
        href: FEMA_MSC
      }, ' before fill is added to “raise the drive.” A driveway is not, by itself, the substantial-improvement test on the house. Changing grade on a low lot can still conflict with the drainage the subdivision was approved with. If a larger remodel is also in the same year, the ', {
        t: 'FEMA 50 percent rule',
        to: '/guides/fema-50-percent-rule/'
      }, ' is the page for the building, not for the apron.']
    }, {
      figure: {
        src: '/images/concrete-texture.webp',
        alt: 'Close view of a cured concrete surface',
        caption: 'Joints and a compacted base decide whether a poured drive stays flat on sandy soil.'
      }
    }]
  }, {
    h2: 'What to compare on two driveway quotes',
    blocks: [{
      cards: [{
        tag: 'Area',
        name: 'Apron and pad, separate',
        fact: "Square footage in the right of way is not square footage on the lot.",
        note: "A quote that blends them hides the permit."
      }, {
        tag: 'Base',
        name: 'Thickness and compaction',
        fact: "Named lifts, not “standard base. ”",
        note: "Sand without compaction is the crack you will see next summer."
      }, {
        tag: 'Demo',
        name: 'Haul-off of the old surface',
        fact: "A thick old slab costs more to leave the site than a thin one.",
        note: "Ask who pulls the permit for the dumpster if it sits in the street."
      }, {
        tag: 'Water',
        name: 'Slope arrows',
        fact: "The drawing shows where rain goes.",
        note: "Toward the garage is not a slope we will build."
      }]
    }, {
      p: ["Ask each quote for the same four attachments: a sketch with the apron called out, the base section, the surface product, and which permits are included. A price with none of those is not a number you can hold next to ours.", {
        t: 'concrete and foundations',
        to: '/services/concrete-foundations/'
      }, ', not inside a driveway allowance. The ', {
        t: 'foundation repair cost',
        to: '/guides/foundation-repair-cost-florida/'
      }, ' guide is the settlement and sinkhole conversation. A cracked drive is not automatically a sinkhole.']
    }, {
      p: ['Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The license is CGC1542451 on the ', {
        t: 'DBPR record',
        href: DBPR
      }, '. The Florida Building Code edition, when a building permit is part of the job, is the one in force on the application date. The 9th Edition (2026) has been in effect since Dec 31, 2026, which the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, ' and ', {
        t: 'section 553.73',
        href: S553
      }, ' both frame. A right-of-way permit follows the public-works rules in force when that permit is issued. We do not mix those two calendars.']
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a driveway price for your lot',
  quoteText: 'Tell us the city and whether the apron at the street is part of the work. We measure, check the right-of-way rules for that desk, and send a line-item proposal that separates the apron, the pad, the base, and the permits.',
  cta: 'Request a driveway estimate',
  faqs: [{
    q: 'How much does a concrete driveway cost in Tampa Bay?',
    a: "The local price is the written proposal after the pad and the apron are measured. Demolition, base, thickness, joints, and whether the right-of-way apron is in the scope move it."
  }, {
    q: 'Are pavers cheaper than concrete?',
    a: "Not as a rule. Pavers buy units, edge restraint, bedding sand, and a compacted base."
  }, {
    q: 'Is asphalt a normal residential driveway here?',
    a: "It can be, where the equipment can reach the pad and the right-of-way desk accepts it at the street. Many city aprons are inspected as concrete. The proposal names the surface on each side of the property line."
  }, {
    q: 'Do I need a permit to replace a driveway?',
    a: "In the City of Tampa, work in the right of way needs a right-of-way permit, and the city also has a residential driveway permit path for the drive itself."
  }, {
    q: 'What is a driveway apron?',
    a: "The approach in the public right of way, between the edge of the street and your property line, including the flare at the curb or the sidewalk. It is not the parking pad in front of the garage."
  }, {
    q: 'Why does Tampa say no reinforcement in the driveway?',
    a: "The city’s residential inspection list says no reinforcement is allowed in the driveway apron or the sidewalk, in the right-of-way section of that list."
  }, {
    q: 'How close can the driveway come to my neighbor’s line?',
    a: "In the City of Tampa, the Transportation Technical Manual says a residential flare starts at least one foot from the adjoining property’s extended line, measured at the edge of street pavement, and the flare may not cross that line."
  }, {
    q: 'How long does a right-of-way permit take?',
    a: "The City of Tampa says right-of-way review takes approximately 12 to 15 business days. That is review, not the pour, and not a promise that a incomplete sketch moves that fast. Pinellas, Pasco, Manatee, and Sarasota desks publish their own clocks."
  }, {
    q: 'Will sandy soil make a new driveway sink?',
    a: "Loose sand will. A compacted base, placed in lifts, is how a concrete slab or a paver field stays put under tires."
  }, {
    q: 'What about tree roots under the drive?',
    a: "A root that lifts the old slab will lift the new one if it stays in the same place. Cutting a large root can violate tree rules and can harm the tree."
  }, {
    q: 'Who do I call before you dig near the street?',
    a: "Sunshine 811, at 1-800-432-4770. Tampa’s transportation manual says the ticket has to be in not less than 48 hours and not more than five working days before work in the right of way, and a stalled job gets a new ticket."
  }, {
    q: 'Does an HOA have to approve the driveway?',
    a: "When the community has an architectural review, yes. Color, material, and sometimes width are their review, separate from the city or county permit."
  }, {
    q: 'How long before I can park on new concrete?',
    a: "The proposal names the day after we know the mix, the weather, and whether a right-of-way final inspection has to happen first."
  }, {
    q: 'Is a cracked driveway a foundation problem?',
    a: "A crack in a flatwork slab is often a joint, a root, or a soft base. It is not automatically a sinkhole."
  }, {
    q: 'What warranty covers a new driveway?',
    a: "Two years on workmanship under CGC1542451. A sealer, if you add one, follows the manufacturer schedule and is not a structural warranty."
  }],
  related: [{
    label: 'Driveways',
    to: '/services/driveways/'
  }, {
    label: 'Paver patios and pool decks',
    to: '/services/driveways/paver-patios/'
  }, {
    label: 'Concrete and foundations',
    to: '/services/concrete-foundations/'
  }, {
    label: 'Foundation repair cost',
    to: '/guides/foundation-repair-cost-florida/'
  }, {
    label: 'Epoxy garage floor cost',
    to: '/guides/epoxy-garage-floor-cost-florida/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }]
};
