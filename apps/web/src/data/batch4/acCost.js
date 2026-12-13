import { ACCA_J, CFR_SEER, DATE, DBPR, DOE_CAC, DUKE_HVAC, DUKE_PRE, FBC, HILLS, MANATEE, PASCO, PINELLAS, S553, S553_79, SARASOTA_CITY, SARASOTA_CO, TAMPA, TAMPA_INSPECT, TECO_HVAC, byline } from './sources.js';
const sources = [{
  href: DOE_CAC,
  label: 'U.S. Department of Energy, central air conditioner standards FAQ, October 5, 2022'
}, {
  href: CFR_SEER,
  label: '10 CFR 430.32 excerpt posted by the Florida Building Commission'
}, {
  href: ACCA_J,
  label: 'ACCA Manual J, residential load calculation'
}, {
  href: TECO_HVAC,
  label: 'Tampa Electric heating and cooling rebates'
}, {
  href: DUKE_HVAC,
  label: 'Duke Energy Florida HVAC replacement rebates'
}, {
  href: DUKE_PRE,
  label: 'Duke Energy Florida Home Energy Improvement prerequisites'
}, {
  href: TAMPA_INSPECT,
  label: 'City of Tampa residential mechanical inspection list'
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
}, {
  href: "https://www.jlconline.com/cost-vs-value/hvac-conversion-electrification/",
  label: "Cost vs. Value HVAC electrification specification, June 22, 2025"
}];
export const acCostPage = {
  path: '/guides/ac-replacement-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'AC Replacement Cost in Florida: Tampa Bay & Sarasota Pricing by Tonnage & SEER2',
  metaTitle: 'AC Replacement Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'AC replacement cost drivers in Tampa Bay and Sarasota: Southeast SEER2, Manual J, ducts, and utility rebates. The proposal is the price.',
  serviceType: 'Air conditioner replacement',
  serviceName: 'HVAC',
  defaultCity: 'Hillsborough County',
  image: '/images/hvac-house.webp',
  imageAlt: 'Outdoor condenser sitting on a concrete pad beside a house',
  photo: '/images/service-ac-repair.webp',
  photoAlt: 'Technician holding a service tool during equipment work',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'AC replacement cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does AC replacement cost in Tampa Bay and Sarasota?',
  answer: "The 2025 Cost vs. Value Sarasota market prices HVAC electrification at $19,382. The June 22, 2025 specification removes a fossil-fuel furnace and metal ducts and installs a 48,000 Btu heat pump with five indoor units for a 2,000-square-foot house. It is not a condenser-only swap. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '14.3',
    label: 'Southeast SEER2 for a split air conditioner under 45,000 Btu/h, installed since 2023'
  }, {
    num: '13.8',
    label: 'Southeast SEER2 when that split air conditioner is 45,000 Btu/h or larger'
  }, {
    num: '7.5',
    label: 'HSPF2 on the DOE nationwide minimum for a split heat pump manufactured since 2023'
  }, {
    num: 'Written bid',
    label: 'The only local price. This page does not invent a dollar per ton'
  }],
  sections: [{
    h2: 'SEER2 in the Southeast is an installation rule for split air conditioners',
    blocks: [{
      p: ["The Department of Energy’s central air conditioner FAQ, final guidance issued October 5, 2022, splits the country into a North, a hot-dry Southwest, and a hot-humid Southeast. Florida is on the Southeast list, with Alabama, Georgia, and the other states named in that document.", {
        t: 'October 5, 2022 DOE guidance',
        href: DOE_CAC
      }, '.']
    }, {
      p: ["The numbers we quote for split air conditioners are the ones in 10 CFR 430.32 as posted by the Florida Building Commission. A split-system air conditioner under 45,000 Btu per hour, installed in the Southeast, is listed at 14.3 SEER2.", {
        t: '10 CFR 430.32',
        href: CFR_SEER
      }, '. SEER2 is a different test from the old SEER. The FAQ says the ratings are not directly comparable, and compliance is judged on SEER2, EER2, or HSPF2 as measured.']
    }, {
      table: {
        caption: 'Efficiency minimums we cite for equipment in Florida, from the October 5, 2022 DOE FAQ and the posted CFR table',
        columns: ['Equipment', 'Figure we cite', 'What the document says it governs', 'What it is not'],
        rows: [['Split air conditioner under 45,000 Btu/h', '14.3 SEER2', 'Southeast installation on or after January 1, 2023', 'A dollar, and not the old SEER scale'], ['Split air conditioner at or above 45,000 Btu/h', '13.8 SEER2', 'Same Southeast installation rule', 'A reason to oversize'], ['Split heat pump, nationwide manufacture', '14.3 SEER2 and 7.5 HSPF2', 'Units manufactured on or after January 1, 2023', 'A regional EER2 rule. The FAQ puts heat pumps on the national standard'], ['Higher than the minimum', 'Whatever the AHRI match says', 'A comfort and rebate choice, named on the proposal', 'A code requirement just because a rebate wants it']]
      }
    }, {
      p: "A higher SEER2 than 14.3 can be the right machine. It is not the legal floor, and it is not automatically the cheaper machine to own."
    }]
  }, {
    h2: 'Manual J, tonnage, and the ducts you already have',
    blocks: [{
      p: ["Tonnage is the output of a load calculation, not a souvenir off the old condenser. ACCA describes Manual J, 8th edition, as the ANSI-recognized standard for residential heating and cooling loads, and says a proper calculation is required by national building codes and most state and local jurisdictions.", {
        t: 'Manual J',
        href: ACCA_J
      }, "We do not size a Sarasota house from a square-foot slogan, and we do not copy the tons off a 2009 nameplate that was itself a guess. Shade, glass, insulation, and how leaky the ducts are change the load."]
    }, {
      p: ["City of Tampa’s residential mechanical inspection list, for one- and two-family dwellings, expects the air handler in place at rough-in, a secondary drain pan and drain lines, refrigerant lines, the ductwork installed, and access to the unit.", {
        t: 'city inspection page',
        href: TAMPA_INSPECT
      }, "St. Petersburg, Clearwater, Largo, and the counties around them publish their own lists. The pad and the drain are why a “condenser swap” on a quote can still be a slab and a pan on the invoice."]
    }, {
      p: "Ducts are often the expensive truth. Leaky or undersized ducts throw away the SEER2 you just bought."
    }, {
      figure: {
        src: '/images/hvac-outdoor.webp',
        alt: 'Wall-mounted heat pump on the side of a house',
        caption: 'A wall-mounted unit is a different machine from the pad-mounted split system this guide prices.'
      }
    }]
  }, {
    h2: 'Tampa Electric, Duke Energy, and a rebate that is not a bid',
    blocks: [{
      p: ["Tampa Electric’s heating and cooling page, as published when this guide was written in December 2026, lists a rebate of $40 for a qualifying ducted system at SEER 16.00 or SEER2 15.20, and $550 at SEER 17.00 or SEER2 16.20.", {
        t: 'Tampa Electric heating and cooling',
        href: TECO_HVAC
      }, '. That offer is for Tampa Electric customers. It is not a Hillsborough birthright, and it is not a promise we print as a discount before the utility accepts the application.']
    }, {
      p: ["Duke Energy Florida’s HVAC replacement page, read the same month, offers a rebate toward a heat pump and says the program can reach $1,000.", {
        t: 'Duke Energy Florida HVAC rebates',
        href: DUKE_HVAC
      }, '. The prerequisites page says the whole home must be heated and cooled electrically to qualify for that HVAC rebate, and that a Home Energy Check is part of the path, with a narrower window if the system failed first. Those conditions are here: ', {
        t: 'Duke Energy prerequisites',
        href: DUKE_PRE
      }, '.']
    }, {
      p: "A house in Sarasota or Bradenton may be on neither of those two utilities. The bill tells you. Programs change. The proposal prices the work. The rebate is a credit the utility pays if you qualify. It is not a reason to skip the load calculation."
    }, {
      cards: [{
        tag: 'TECO',
        name: '$40 or $550 on their page',
        fact: "SEER2 15.20 or 16.20, ducted, AHRI certificate, 90 days.",
        note: "Mini-splits are excluded on that page. Propane is excluded from the gas path."
      }, {
        tag: 'Duke',
        name: 'Up to $1,000 on their page',
        fact: "Heat-pump tiers, both boxes changed, licensed contractor.",
        note: "Home Energy Check and an all-electric heat-and-cool house are on the prerequisites page."
      }, {
        tag: 'Neither',
        name: 'Read the bill',
        fact: "Sarasota and Manatee accounts are often a different utility.",
        note: ""
      }, {
        tag: 'Our price',
        name: 'The proposal',
        fact: "Equipment, ducts, pad, pan, permit, and the partner’s labor.",
        note: "A rebate is not deducted until it is real."
      }]
    }]
  }, {
    h2: 'Repair, replace, permit, and who does the work',
    blocks: [{
      p: ['A repair that replaces a capacitor, a contactor, or a fan motor is not this page. When the compressor is gone, the coil is rotten, or the system uses a refrigerant the matched replacement no longer supports, the mechanical partner writes a replacement. ', {
        t: 'AC repair',
        to: '/services/ac-repair/'
      }, ' is the service page for a system you are trying to keep. ', {
        t: 'HVAC',
        to: '/services/hvac/'
      }, ' is the replacement and duct page. This guide stays on cost, efficiency, and the permit. We do not reuse those hubs’ titles.']
    }, {
      p: ['Changing the equipment is an alteration. Florida Statutes section 553.79 is the permit duty. The text is ', {
        t: 'section 553.79',
        href: S553_79
      }, "The city or county that owns the parcel inspects it. A Tampa mechanical rough-in and final are not a Pinellas or a Sarasota final.", {
        t: 'Florida Building Commission',
        href: FBC
      }, ' site and in ', {
        t: 'section 553.73',
        href: S553
      }, '. A change-out filed in 2026 before that date is not automatically the new edition. The application date decides.']
    }, {
      p: ['The mechanical work is a licensed HVAC specialty trade partner. Electrical changes are a licensed electrical specialty trade partner. Brothers Remodelers coordinates the scope, the permit path, and the schedule under CGC1542451, which you can read on the ', {
        t: 'DBPR record',
        href: DBPR
      }, "Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The workmanship warranty on the work we coordinate is two years."]
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get an AC replacement price',
  quoteText: 'Tell us the city and whether the outdoor unit is a heat pump or straight cool. A licensed HVAC specialty trade partner sizes the load, looks at the ducts, and the proposal names the AHRI match, the duct scope, and the permit.',
  cta: 'Request an HVAC estimate',
  faqs: [{
    q: 'How much does it cost to replace an AC in Tampa Bay?',
    a: "The local price is the written proposal after the load and the ducts are seen."
  }, {
    q: 'What SEER2 is required in Florida?',
    a: "Florida is in the Department of Energy’s Southeast region."
  }, {
    q: 'Is 14.3 SEER2 the same as 14.3 SEER?',
    a: "No. The DOE FAQ says the new ratings are not directly comparable to the old ones, and compliance is judged on the SEER2, HSPF2, or EER2 test."
  }, {
    q: 'Do I replace the air handler with the condenser?',
    a: "The rating is a combination. A new outdoor unit on an old coil can miss the SEER2 the combination was certified at, and Duke Energy Florida’s rebate page says the condensing unit and the air handler are changed together for that rebate."
  }, {
    q: 'What is Manual J?',
    a: "ACCA Manual J is the ANSI residential load calculation ACCA describes as the standard most codes use to size heating and cooling equipment."
  }, {
    q: 'Does a bigger tonnage cool better?',
    a: "An oversized machine short-cycles. It can leave the house clammy, which is the failure mode that matters in a humid county."
  }, {
    q: 'What does salt air do to an air conditioner?',
    a: "It corrodes the coil and the cabinet on coastal lots, including the Pinellas beaches, Anna Maria, and Sarasota’s barrier islands. An inland lot in Brandon does not get a coastal upcharge for sport."
  }, {
    q: 'Will Tampa Electric or Duke pay part of the replacement?',
    a: "Only if the account and the equipment match the page they are publishing at the time. In December 2026, Tampa Electric’s page listed $40 at SEER2 15.20 and $550 at SEER2 16.20 for qualifying ducted systems, and it excluded ductless mini-splits."
  }, {
    q: 'Do I need a permit to replace an air conditioner?',
    a: "Yes when the work alters the building. Section 553.79 is the permit statute."
  }, {
    q: 'Who is allowed to replace the system?',
    a: "A licensed HVAC specialty trade partner does the mechanical work. A licensed electrical specialty trade partner does a new circuit if one is required."
  }, {
    q: 'Should I repair the old unit instead?',
    a: "When a single part has failed and the coil and the compressor are sound, repair can be the right scope, and that conversation belongs on the AC repair page."
  }, {
    q: 'How long does a replacement take?',
    a: "The calendar is the permit, the equipment lead time, and the duct scope. Hurricane season does not make a custom air handler appear. We write the days after the visit."
  }, {
    q: 'Does a new AC need a new concrete pad?',
    a: "Tampa’s final mechanical inspection expects a concrete pad under the condensing unit. A cracked or undersized pad is replaced so the new unit sits level and the disconnect can land where the inspector expects it."
  }, {
    q: 'What about the condensate drain?',
    a: "A Tampa rough-in looks for a secondary drain pan and drain lines. A clogged primary drain is how an attic air handler ruins a ceiling."
  }, {
    q: 'What warranty covers the replacement?',
    a: "Two years on the workmanship we coordinate under CGC1542451. The compressor and parts follow the manufacturer warranty in the closeout, which is a different document and often a different length."
  }],
  related: [{
    label: 'HVAC',
    to: '/services/hvac/'
  }, {
    label: 'AC repair',
    to: '/services/ac-repair/'
  }, {
    label: 'Whole-house generator cost',
    to: '/guides/whole-house-generator-cost-florida/'
  }, {
    label: 'Remodeling permits',
    to: '/guides/remodeling-permits-tampa-bay-sarasota/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }, {
    label: 'Financing',
    to: '/financing/'
  }]
};
