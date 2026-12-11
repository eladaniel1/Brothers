import { CVV, CVV_MEANING, CVV_VINYL, DATE, DBPR, FBC, FBC_REPORT, FLOIR, HILLS, MANATEE, MSFH, NFRC, PASCO, PINELLAS, S215, S553, S627_WIND, S713, SARASOTA_CITY, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
  href: CVV,
  label: '2025 Cost vs. Value Report, Sarasota, Florida, Journal of Light Construction'
}, {
  href: CVV_VINYL,
  label: 'Cost vs. Value, midrange vinyl window replacement description, June 20, 2025'
}, {
  href: CVV_MEANING,
  label: 'What the Cost vs. Value numbers mean, Journal of Light Construction'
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
  href: S627_WIND,
  label: 'Florida Statutes section 627.0629, windstorm mitigation discounts'
}, {
  href: S215,
  label: 'Florida Statutes section 215.5586, My Safe Florida Home'
}, {
  href: MSFH,
  label: 'My Safe Florida Home'
}, {
  href: FLOIR,
  label: 'Florida Office of Insurance Regulation'
}, {
  href: NFRC,
  label: 'National Fenestration Rating Council'
}, {
  href: S713,
  label: 'Florida Statutes section 713.135, notice of commencement'
}, {
  href: DBPR,
  label: 'Florida DBPR license detail for CGC1542451'
}, {
  href: "https://www.jlconline.com/cost-vs-value/window-replacement-wood-midrange/",
  label: "Cost vs. Value, wood window replacement description, June 20, 2025"
}];
export const windowsCostPage = {
  path: '/guides/window-replacement-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Window Replacement Cost in Florida: What Impact Windows Really Cost in Tampa Bay & Sarasota',
  metaTitle: 'Window Replacement Cost in Florida: Impact Window Prices | Brothers Remodelers',
  metaDescription: 'Window replacement cost in Tampa Bay and Sarasota, and why a 2025 vinyl benchmark is not an impact-window price. The bid is written.',
  serviceType: 'Window replacement',
  serviceName: 'Windows',
  defaultCity: 'Hillsborough County',
  image: '/images/service-windows.webp',
  imageAlt: 'House windows seen from outside in daylight',
  photo: '/images/patio-sliders.webp',
  photoAlt: 'Sliding glass doors on a house, a larger opening than a typical window',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Window replacement cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does window replacement cost in Tampa Bay and Sarasota?',
  answer: "The 2025 Cost vs. Value Report prices Sarasota vinyl window replacement at $20,688 and wood replacement at $25,754. Each row is ten 3-by-5-foot insulated double-hung windows, with exterior trim wrapped and interior trim left in place, not impact glass. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '$20,688',
    label: 'Vinyl window row, Sarasota market, Cost vs. Value 2025'
  }, {
    num: '84.6%',
    label: 'Of that vinyl cost the report shows recouped at resale'
  }, {
    num: '$25,754',
    label: 'Wood window row, same Sarasota market and year'
  }, {
    num: 'Ten windows',
    label: 'The 2025 vinyl and wood rows are ten 3-by-5 windows, not impact glass'
  }],
  sections: [{
    h2: 'What the Sarasota benchmark actually prices',
    blocks: [{
      p: ["The Journal of Light Construction publishes the Sarasota column next to a South Atlantic column and a national column. This page uses Sarasota, because that is the Gulf Coast market inside the counties we serve.", {
        t: 'what the numbers mean',
        href: CVV_MEANING
      }, ', is that a defined project is not a prediction for one address. The table is the ', {
        t: '2025 Sarasota market page',
        href: CVV
      }, '.']
    }, {
      p: ['A separate project description, dated June 20, 2025, spells out one midrange vinyl replacement: ten existing 3-by-5-foot double-hung windows, replaced with insulated vinyl, exterior trim wrapped as required, interior trim left alone. That write-up is ', {
        t: 'Window Replacement, Vinyl, Midrange',
        href: CVV_VINYL
      }, "Read it next to the dollar row if you want to see what a national specification looks like. Do not treat that description as the impact window on a block house in Tampa, Clearwater, or Bradenton."]
    }, {
      table: {
        caption: '2025 Cost vs. Value window rows for Sarasota, and what they are not',
        columns: ['Published row', 'Sarasota job cost', 'Resale value shown', 'Cost recouped', 'What this page will not do with it'],
        rows: [['Window replacement, vinyl', '$20,688', '$17,508', '84.6%', 'Call it an impact-window price'], ['Window replacement, wood', '$25,754', '$19,258', '74.8%', 'Call it a whole-house impact package'], ['A per-opening guess', 'Not published', 'Not published', 'Not published', 'Divide a row by ten and bid your sliders']]
      }
    }]
  }, {
    h2: 'What actually moves a Tampa Bay or Sarasota window price',
    blocks: [{
      p: "The carton, or the unit price on a supplier sheet, is the start. These are the lines that show up after a measure in St. Petersburg, Largo, Wesley Chapel, Riverview, Sarasota, or Lakewood Ranch."
    }, {
      table: {
        caption: 'Cost drivers for replacement windows in the five counties',
        columns: ['Driver', 'Why the benchmark misses it', 'How it shows on the proposal'],
        rows: [['Impact glass and the approval', 'The Sarasota vinyl and wood rows are not impact products', 'The product approval number matched to that wall'], ['Opening size and count', 'A 3-by-5 double-hung is not a slider or a picture window', 'Each opening measured, not a count from the curb'], ['Design pressure', 'Inland Pasco and a barrier-island wall are not the same load', 'The pressure the approval has to meet'], ['Frame and finish', 'Salt air on Pinellas, Manatee, and Sarasota coasts eats the wrong hardware', 'The finish specified for that exposure'], ['Stucco and block repair', 'The benchmark wraps trim and leaves the wall alone', 'Rot, a bowed buck, or a stucco patch at the fin'], ['Permit and inspections', 'A national row is not a city or county fee', 'The jurisdiction that owns the parcel, named in the scope']]
      }
    }, {
      p: "Custom sizes have a lead time. A stock unit that is close is not close enough if the approval was tested at a different size."
    }]
  }, {
    h2: 'Permits, the 2026 code, and the notice of commencement',
    blocks: [{
      p: ['Replacing a window is an alteration. The city or the county that owns the parcel reviews it. A house inside Tampa city limits uses the ', {
        t: 'City of Tampa',
        href: TAMPA
      }, '. A Tampa mailing address in Brandon, Riverview, or Carrollwood is often unincorporated Hillsborough County, which uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. St. Petersburg is the city. Unincorporated Pinellas, including many Largo-adjacent streets, is ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, '. Pasco uses ', {
        t: 'Pasco County',
        href: PASCO
      }, '. Bradenton city limits are not the same desk as ', {
        t: 'Manatee County',
        href: MANATEE
      }, '. The City of Sarasota and ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, ' split the same way. Lakewood Ranch parcels need the county that actually contains the lot, Manatee or Sarasota. The ', {
        t: 'City of Sarasota',
        href: SARASOTA_CITY
      }, ' portal is only for lots inside that city.']
    }, {
      p: ["The Florida Building Commission annual report for fiscal year 2025–2026 states that the approved changes for the Florida Building Code, 9th Edition (2026), have been in effect since Dec 31, 2026.", {
        t: 'section 553.73(7)(d)',
        href: S553
      }, '. The commission report is on ', {
        t: 'floridabuilding.org',
        href: FBC_REPORT
      }, '. We do not guess which edition your reviewer will use. The application date decides.']
    }, {
      p: ['When the contract is large enough that Florida requires a notice of commencement, it is recorded before the first inspection. The statute is ', {
        t: 'section 713.135',
        href: S713
      }, '. We coordinate the filing. The proposal names the permit. It does not bury the fee inside a window allowance.']
    }]
  }, {
    h2: 'Insurance credits, and what a grant is not',
    blocks: [{
      p: ["Florida Statutes section 627.0629 requires insurers to provide premium discounts for fixtures and construction techniques that reduce windstorm loss, including opening protection. The discount is the one in that carrier filing, not a percent we print on a website.", {
        t: 'Florida Office of Insurance Regulation',
        href: FLOIR
      }, '. The statute is ', {
        t: 'section 627.0629',
        href: S627_WIND
      }, '. We do not promise that your premium will drop. We install the product the approval describes, and you can hand that paperwork to the inspector and the carrier.']
    }, {
      p: ["My Safe Florida Home is a state program in the Department of Financial Services. Section 215.5586 says it is not an entitlement and that it depends on annual appropriations.", {
        t: 'section 215.5586',
        href: S215
      }, ' and check ', {
        t: 'mysafeflhome.com',
        href: MSFH
      }, ' before you subtract a grant from a bid. We will not write a grant into the contract until the program has confirmed that application.']
    }, {
      p: "A resale percentage from the Cost vs. Value Report is not an insurance credit. The vinyl row recoups 84.6 percent in that Sarasota table."
    }]
  }, {
    h2: 'Whole house, one elevation, or a single failed window',
    blocks: [{
      p: "A whole-house replacement is a count of openings, a lead time, and usually one permit. Replacing only the west elevation can be the right first project when the budget is the constraint, as long as the units that remain are not already failed and leaking into the block."
    }, {
      p: "Sliders and French doors are larger openings with higher loads. They are not priced as if they were the 3-by-5 double-hung in the midrange description."
    }, {
      p: ['Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', {
        t: 'financing',
        to: '/financing/'
      }, '. The license on the contract is CGC1542451, on the ', {
        t: 'DBPR record',
        href: DBPR
      }, '. Workmanship is warranted for two years. The glass and the frame follow the manufacturer warranty we hand you at closeout. To have the openings measured, start at ', {
        t: 'windows',
        to: '/services/windows/'
      }, ' or the ', {
        t: 'impact window page',
        to: '/services/windows/impact-windows/'
      }, '. This guide stays on price, code, and the difference between a benchmark and a bid.']
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a window price for these openings',
  quoteText: 'Tell us the city and roughly how many openings. We measure, match a product approval to the wall, and send the line-item proposal. This page is the cost guide. The install scope lives on the window service.',
  cta: 'Request a window estimate',
  faqs: [{
    q: 'How much does it cost to replace windows in Florida?',
    a: "The installed price is the proposal after the openings are measured. The 2025 Cost vs. Value Report prices a vinyl window replacement at $20,688 in the Sarasota market and a wood replacement at $25,754."
  }, {
    q: 'How much do impact windows cost in Tampa Bay?',
    a: "Impact glass, the design pressure, the product approval, and the condition of the opening are what move the number. Using the Sarasota vinyl row of $20,688 as an impact price would be wrong."
  }, {
    q: 'Is the $20,688 figure a whole house?',
    a: "It is the Sarasota market job cost for the report vinyl window-replacement project. A June 20, 2025 midrange description on the same publisher site is ten 3-by-5-foot double-hung windows in insulated vinyl, with interior trim left in place."
  }, {
    q: 'Do impact windows cost more than standard windows?',
    a: "They are a different product. Laminated glass and a frame with a Florida product approval for the design pressure are not the insulated vinyl unit in the Cost vs. Value row."
  }, {
    q: 'Are impact windows required where I live?',
    a: "If the address is in a wind-borne debris region, the Florida Building Code requires impact-rated glazing or an approved shutter."
  }, {
    q: 'Will new windows lower my insurance?',
    a: "Florida Statutes section 627.0629 requires insurers to offer discounts for windstorm mitigation, including opening protection. The discount is the carrier filing, not a percent we print. A wind-mitigation inspection is what the insurer uses."
  }, {
    q: 'Does My Safe Florida Home pay for windows?',
    a: "The program can fund mitigation that an inspection recommends, subject to appropriation. It is not an entitlement."
  }, {
    q: 'Do I need a permit to replace windows?',
    a: "Yes. It is an alteration. The city or the county that owns the parcel reviews it. We file it. A Tampa mailing address is not automatically the City of Tampa. Unincorporated Hillsborough, Pinellas, Pasco, Manatee, and Sarasota use the county."
  }, {
    q: 'Which Florida Building Code edition applies?',
    a: "The edition in effect on the permit-application date, under section 553.73(7)(d). The 9th Edition (2026) has been in effect since Dec 31, 2026, according to the Florida Building Commission annual report. The edition on the application date is the one that governs."
  }, {
    q: 'How long does window replacement take?',
    a: "The schedule follows the opening count, the lead time of an approved unit in the right size, the stucco or buck repairs, and the inspection. We write it after the measure."
  }, {
    q: 'What is the difference between an NFRC label and a Florida product approval?',
    a: "The NFRC label is the energy rating, including U-factor and solar heat gain. The Florida product approval is the structural approval for the design pressure. A window can have both. A good energy label does not hold the unit in a hurricane."
  }, {
    q: 'Do you install hurricane shutters?',
    a: "No. Approved shutters are a code path for wind-borne debris. Brothers Remodelers installs impact windows and does not install shutters. The comparison page is there so you can choose before you hire the trade that matches the choice."
  }, {
    q: 'Can I replace only some of the windows?',
    a: "Yes, when the openings you leave are not already leaking into the wall. The proposal lists the openings in this contract."
  }, {
    q: 'Who is licensed to replace the windows?',
    a: "Brothers Remodelers contracts the replacement under Florida certified general contractor license CGC1542451. You can check that record on the DBPR license detail. The workmanship warranty is two years, plus the manufacturer warranty on the unit."
  }, {
    q: 'Can the project be financed?',
    a: "Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. Financing does not change the product approval or the openings in the scope. The proposal is still the price."
  }],
  related: [{
    label: 'Windows',
    to: '/services/windows/'
  }, {
    label: 'Hurricane impact window installation',
    to: '/services/windows/impact-windows/'
  }, {
    label: 'Hurricane shutters vs impact windows',
    to: '/services/windows/hurricane-shutters-vs-impact-windows/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }, {
    label: 'Remodeling permits',
    to: '/guides/remodeling-permits-tampa-bay-sarasota/'
  }, {
    label: 'Financing',
    to: '/financing/'
  }]
};
