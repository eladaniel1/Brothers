import { CVV, CVV_GARAGE, CVV_MEANING, DATE, DBPR, FBC, FBC_REPORT, FLOIR, HILLS, IBHS_2024, IBHS_DOOR, MANATEE, PASCO, PINELLAS, S553, S627_WIND, S713, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
  href: CVV,
  label: '2025 Cost vs. Value Report, Sarasota, Florida, Journal of Light Construction'
}, {
  href: CVV_GARAGE,
  label: 'Cost vs. Value garage door replacement specification, June 20, 2025'
}, {
  href: CVV_MEANING,
  label: 'What the Cost vs. Value numbers mean'
}, {
  href: IBHS_DOOR,
  label: 'IBHS Hurricane Ready guidance on wind-rated garage doors, April 25, 2023'
}, {
  href: IBHS_2024,
  label: 'IBHS, garage doors and cascading damage, June 11, 2024'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: FBC_REPORT,
  label: 'Florida Building Commission annual report, fiscal year 2025–2026'
}, {
  href: S553,
  label: 'Florida Statutes section 553.73'
}, {
  href: S627_WIND,
  label: 'Florida Statutes section 627.0629'
}, {
  href: FLOIR,
  label: 'Florida Office of Insurance Regulation'
}, {
  href: S713,
  label: 'Florida Statutes section 713.135'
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
}];
export const garageCostPage = {
  path: '/guides/garage-door-replacement-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Garage Door Replacement Cost in Florida: Wind-Rated Prices for Tampa Bay & Sarasota',
  metaTitle: 'Garage Door Replacement Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Garage door replacement cost in Tampa Bay, and why a 2025 insulated-door benchmark is not a wind-rated Florida price. Bid is written.',
  serviceType: 'Garage door replacement',
  serviceName: 'Garage Doors',
  defaultCity: 'Hillsborough County',
  image: '/images/garage-section.webp',
  imageAlt: 'Suburban house with a light-colored sectional garage door',
  photo: '/images/garage-palms.webp',
  photoAlt: 'House with a garage and palm trees under a blue sky',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Garage door replacement cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does a garage door replacement cost in Tampa Bay?',
  answer: "The 2025 Cost vs. Value Report prices a Sarasota garage-door replacement at $5,302. That June 20, 2025 specification is a 16-by-7-foot four-section steel door, foam insulated to at least R-12, on new tracks, reusing the opener. It is not a wind-rated Florida door. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '$5,302',
    label: 'Garage door row, Sarasota market, Cost vs. Value 2025'
  }, {
    num: '204%',
    label: 'Of that cost the report shows recouped at resale'
  }, {
    num: '16 by 7',
    label: 'The foot opening in the published specification, not your opening'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor'
  }],
  sections: [{
    h2: 'What the $5,302 row is, and what it is not',
    blocks: [{
      p: ["The Sarasota column is the Gulf Coast market the Journal of Light Construction publishes inside our counties. The garage door row is $5,302 job cost and $10,817 resale value, 204 percent recouped.", {
        t: '2025 Sarasota market page',
        href: CVV
      }, '. The publisher note that a defined project is not a prediction for one address is in ', {
        t: 'what the numbers mean',
        href: CVV_MEANING
      }, '.']
    }, {
      p: ["The matching project description removes an existing 16-by-7-foot door and tracks, installs a four-section door on new heavy-duty galvanized tracks, and reuses the opener.", {
        t: 'Garage Door Replacement',
        href: CVV_GARAGE
      }, '. Insulation and a fresh coat of paint are real. They are not a design-pressure rating. They are not a Florida product approval. They are not a debris impact test.']
    }, {
      table: {
        caption: 'The published garage door project next to a wind-rated Florida replacement',
        columns: ['Item', '2025 Cost vs. Value specification', 'What a Tampa Bay permit actually checks'],
        rows: [['Size', '16 by 7 feet, one door', 'The opening you have, including a single, a double, or two doors'], ['Insulation', 'Foam to at least R-12', 'Optional comfort. Not a substitute for the wind rating'], ['Opener', 'Existing opener reused', 'A new opener, a battery backup, or a new circuit, if that is the scope'], ['Wind', 'Not stated', 'Design pressure for the address, on the product approval'], ['Debris', 'Not stated', 'Impact rating or another approved cover, where the code requires it'], ['Hardware', 'Galvanized hinges and urethane rollers', 'The tracks, struts, and anchors the approval drawing requires, not a similar kit']]
      }
    }]
  }, {
    h2: 'What moves the price off $5,302',
    blocks: [{
      p: "Treat $5,302 as a picture of one 16-by-7 insulated door that reuses the opener, in a 2025 Sarasota market model. Your number moves when the opening, the approval, or the opener changes. These are the lines we write after the measure."
    }, {
      table: {
        caption: 'Cost drivers for a garage door in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota',
        columns: ['Driver', 'Why the benchmark skips it', 'How it shows up'],
        rows: [['Wind and impact approval', 'The published spec does not state a rating', 'The product approval matched to the pressure and the size'], ['Opening size', 'A 16-by-7 is one common double door, not a tall RV door or two singles', 'Measured width and height, including the header'], ['Tracks, struts, and anchors', 'A new track in the spec is not the wind-load drawing', 'The hardware list on the approval, installed as drawn'], ['Opener', 'The spec reuses the old motor', 'A battery-backup opener, or a new circuit by a licensed electrical specialty trade partner'], ['Removal of a failed door', 'A bent track or a broken spring is extra labor and a safety step', 'Priced when we see it, not assumed free'], ['Permit fee', 'A national row has no city fee', 'The jurisdiction named in the proposal'], ['Salt-air hardware', 'The spec is galvanized, not a coastal package for every address', 'Specified when the exposure needs it']]
      }
    }, {
      p: "Springs are under tension. They are not a homeowner adjustment, and they are not a free extra when a new door needs a matched pair so the door stays balanced."
    }]
  }, {
    h2: 'Permits, insurance paperwork, and the 2026 code',
    blocks: [{
      p: ['Garage door replacement is permitted because the door is part of the wind resistance of the house. City of Tampa lots use ', {
        t: 'tampa.gov',
        href: TAMPA
      }, '. Unincorporated Hillsborough, including Brandon and Riverview, uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. St. Petersburg is the city. Unincorporated Pinellas uses ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, '. Wesley Chapel and the rest of the Pasco side use ', {
        t: 'Pasco County',
        href: PASCO
      }, '. Bradenton city limits are not the same desk as ', {
        t: 'Manatee County',
        href: MANATEE
      }, '. Sarasota County lots, including many Lakewood Ranch parcels, use ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, '. The parcel decides. A Tampa mailing address does not.']
    }, {
      p: ["The 9th Edition of the Florida Building Code (2026) has been in effect since Dec 31, 2026, according to the commission annual report. Section 553.73(7)(d) makes the edition in effect on the permit-application date the edition that governs that permit.", {
        t: 'floridabuilding.org',
        href: FBC_REPORT
      }, '. The statute is ', {
        t: 'section 553.73(7)(d)',
        href: S553
      }, '. When a notice of commencement is required, it is recorded before the first inspection. See ', {
        t: 'section 713.135',
        href: S713
      }, '.']
    }, {
      p: ['Section 627.0629 requires insurers to offer premium discounts for windstorm mitigation, and opening protection is part of that conversation. The percent is the carrier filing, not a number on this page. The regulator is the ', {
        t: 'Florida Office of Insurance Regulation',
        href: FLOIR
      }, '. The statute is ', {
        t: 'section 627.0629',
        href: S627_WIND
      }, "We give you the product approval and the permit paperwork. A resale recoup of 204 percent on the Sarasota row is a survey result for the defined non-rated project."]
    }]
  }, {
    h2: 'How to read a quote, and who does the work',
    blocks: [{
      p: ["Ask every quote for the same four things: the measured opening, the Florida product approval, the design pressure it covers, and whether the opener and any new circuit are included.", {
        t: 'garage doors',
        to: '/services/garage-doors/'
      }, '. This page stays on cost and on the difference between a benchmark and a wind-rated door. Windows on the same wall are the ', {
        t: 'window replacement cost',
        to: '/guides/window-replacement-cost-florida/'
      }, ' guide, not a line you should hide inside the door.']
    }, {
      p: "A new opener circuit, when the existing receptacle cannot serve the unit, is electrical work by a licensed electrical specialty trade partner. Brothers Remodelers coordinates it under CGC1542451."
    }, {
      p: ['Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', {
        t: 'financing',
        to: '/financing/'
      }, '. Workmanship is two years. The door sections follow the manufacturer warranty we hand you at closeout. The license record is the ', {
        t: 'DBPR detail for CGC1542451',
        href: DBPR
      }, '. We do not publish a day count. A straight replacement of a standard double door is a different schedule from a tall opening, a special-order impact door, and an electrical circuit. The days are on the proposal after the measure.']
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a wind-rated door price for this opening',
  quoteText: 'Tell us the city and whether the door is a single or a double. We measure, match a Florida product approval to the address, and send the line-item proposal. The $5,302 benchmark is not that price.',
  cta: 'Request a garage door estimate',
  faqs: [{
    q: 'How much does it cost to replace a garage door in Florida?',
    a: "The installed price is the proposal after the opening is measured. The 2025 Cost vs. Value Report prices a garage door replacement at $5,302 in the Sarasota market."
  }, {
    q: 'Why is a wind-rated garage door more than the published benchmark?',
    a: "Because the benchmark does not state a design pressure, a debris test, or a Florida product approval. Those are the things a permit in Hillsborough, Pinellas, Pasco, Manatee, or Sarasota checks."
  }, {
    q: 'Do I need an impact-rated garage door?',
    a: "If the address is in a wind-borne debris region, the opening has to be impact-rated or protected another way the code allows."
  }, {
    q: 'Is a 130 mph label the code requirement?',
    a: "No. IBHS has recommended looking for a wind rating of 130 mph or higher as added resistance. The Florida Building Code uses the design pressure for your address, exposure, and opening."
  }, {
    q: 'What happens if a garage door fails in a hurricane?',
    a: "IBHS describes the door as the largest opening on most buildings. If it blows inward, pressure can build in the garage and push up on the roof and out on the walls."
  }, {
    q: 'Do I need a permit to replace a garage door?',
    a: "Yes. The door is part of the wind resistance of the house."
  }, {
    q: 'Which building code edition applies in 2026?',
    a: "The edition in effect on the permit-application date, under section 553.73(7)(d). The 9th Edition (2026) has been in effect since Dec 31, 2026. The edition on the application date is the one that governs."
  }, {
    q: 'Will a new garage door lower my insurance?',
    a: "Section 627.0629 requires insurers to offer discounts for windstorm mitigation, and opening protection is part of that. The discount is the carrier filing."
  }, {
    q: 'How long does a garage door last in salt air?',
    a: "Salt air on the Pinellas, Manatee, and Sarasota coasts is harder on springs, rollers, and hinges than inland Pasco. The proposal specifies the hardware for the exposure."
  }, {
    q: 'Should the opener be replaced at the same time?',
    a: "The Cost vs. Value specification reuses the existing opener. That is a choice, not a rule."
  }, {
    q: 'Can you replace a broken spring only?',
    a: "A spring replacement is a repair, not the full door price on this page. Torsion springs are under tension and are replaced so the door stays balanced."
  }, {
    q: 'What should I compare on two quotes?',
    a: "The measured opening, the Florida product approval, the design pressure it covers, and whether the opener and any new circuit are included."
  }, {
    q: 'How long does replacement take?',
    a: "The schedule follows the measure, the lead time of a door that matches the approval, and the inspection. A standard double door is not a tall custom opening. We write the days on the proposal."
  }, {
    q: 'Who is licensed for the work?',
    a: "Brothers Remodelers contracts the replacement under Florida license CGC1542451. You can verify it on the DBPR license detail. Electrical changes are a licensed electrical specialty trade partner. The workmanship warranty is two years, plus the manufacturer warranty on the door."
  }, {
    q: 'Can the door be financed?',
    a: "Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. It does not change the product approval or the opening size. The proposal is still the price."
  }],
  related: [{
    label: 'Garage doors',
    to: '/services/garage-doors/'
  }, {
    label: 'Window replacement cost',
    to: '/guides/window-replacement-cost-florida/'
  }, {
    label: 'Windows',
    to: '/services/windows/'
  }, {
    label: 'Epoxy garage floors',
    to: '/services/epoxy-flooring/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }, {
    label: 'Financing',
    to: '/financing/'
  }]
};
