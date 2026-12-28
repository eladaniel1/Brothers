import { SARASOTA_ZONING_FAQ } from '../batch11/sources.js';
import { ACCESS, BRADENTON, CLEARWATER, DATE, DBPR, FBC, FEMA_MSC, HILLS, HILLS_ZONING, LARGO, MANATEE, PASCO, PINELLAS, PINELLAS_ADU, PINELLAS_AFF, S163, S553, S553_79, S713, SARASOTA_2019, SARASOTA_CITY, SARASOTA_CO, SARASOTA_HOUSING, STPETE, TAMPA, TAMPA_ADU, TAMPA_ADU_GUIDE, TAMPA_ADU_NEWS, byline } from './sources.js';
const sources = [{
  href: S163,
  label: 'Florida Statutes section 163.31771, accessory dwelling units'
}, {
  href: TAMPA_ADU,
  label: 'City of Tampa, accessory dwelling units'
}, {
  href: TAMPA_ADU_GUIDE,
  label: 'City of Tampa ADU general standards'
}, {
  href: TAMPA_ADU_NEWS,
  label: 'City of Tampa, 2024 ADU rule changes'
}, {
  href: PINELLAS_ADU,
  label: 'Pinellas County, accessory dwelling unit update, September 9, 2024'
}, {
  href: PINELLAS_AFF,
  label: 'Pinellas County homeowner affidavit, section 138-3210'
}, {
  href: SARASOTA_HOUSING,
  label: 'Sarasota County, affordable housing and ADU ordinance summary'
}, {
  href: SARASOTA_ZONING_FAQ,
  label: 'Sarasota County, zoning FAQ (updated February 3, 2026)'
}, {
  href: SARASOTA_2019,
  label: 'Sarasota County Ordinance 2019-024, section 124-76'
}, {
  href: HILLS_ZONING,
  label: 'Hillsborough County zoning counseling'
}, {
  href: S553_79,
  label: 'Florida Statutes section 553.79, building permits'
}, {
  href: S553,
  label: 'Florida Statutes section 553.73, code edition by permit-application date'
}, {
  href: S713,
  label: 'Florida Statutes section 713.135, notice of commencement'
}, {
  href: FEMA_MSC,
  label: 'FEMA Flood Map Service Center'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: ACCESS,
  label: 'U.S. Access Board, bathing rooms guide'
}, {
  href: DBPR,
  label: 'Florida DBPR license detail for CGC1542451'
}, {
  href: MANATEE,
  label: 'Manatee County'
}, {
  href: PASCO,
  label: 'Pasco County'
}, {
  href: STPETE,
  label: 'City of St. Petersburg'
}, {
  href: CLEARWATER,
  label: 'City of Clearwater'
}, {
  href: LARGO,
  label: 'City of Largo'
}, {
  href: BRADENTON,
  label: 'City of Bradenton'
}, {
  href: SARASOTA_CITY,
  label: 'City of Sarasota'
}];
export const inLawPage = {
  path: '/services/accessory-dwelling-units/in-law-suites/',
  kind: 'service',
  date: DATE,
  h1: 'In-Law Suites in Tampa Bay & Sarasota: Attached, Detached & Garage Conversions',
  metaTitle: 'In-Law Suites & Guest Suites in Tampa Bay & Sarasota',
  metaDescription: 'In-law suites in Tampa Bay and Sarasota: attached or detached, kitchen rules, and aging-in-place layouts. Zoning is read before we draw.',
  serviceType: 'In-law suite',
  serviceName: 'Accessory Dwelling Units',
  defaultCity: 'Hillsborough County',
  image: '/images/palm-cottage.webp',
  imageAlt: 'Small stucco cottage under a palm, the scale of a detached suite',
  photo: '/images/palm-cottage.webp',
  photoAlt: 'A small stucco cottage under a palm on a Florida lot',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Accessory dwelling units',
    to: '/services/accessory-dwelling-units'
  }, {
    label: 'In-law suites'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'Can you add a mother-in-law suite on a Tampa Bay or Sarasota lot?',
  answer: "An in-law suite in Tampa Bay and Sarasota is an attached room, a detached cottage, or a garage conversion, and it is permitted living space when the jurisdiction allows it. Brothers Remodelers builds it. Plumbing and electrical work are done by licensed specialty trade partners. A suite with its own kitchen and entrance is the ADU case.",
  stats: [{
    num: '950 sq ft',
    label: 'Maximum size in the City of Tampa ADU standards guide'
  }, {
    num: '1,000 sq ft',
    label: 'Pinellas cap, or 750 in the coastal storm or flood areas the affidavit names'
  }, {
    num: '750 sq ft',
    label: 'Sarasota County limit in RE and RSF zoning'
  }, {
    num: '2 years',
    label: 'Workmanship warranty under CGC1542451'
  }],
  sections: [{
    h2: 'A family suite is not the same page as an ADU',
    blocks: [{
      p: ["An accessory dwelling unit, in section 163.31771, is an ancillary or secondary living unit that has a kitchen, a bathroom, and a sleeping area, on the same lot as the primary dwelling or within the same structure. The statute lets a local government allow that use.", {
        t: 'section 163.31771',
        href: S163
      }, '. The overview of that second dwelling, including the affordable-rent affidavit the statute also mentions, is the ', {
        t: 'accessory dwelling units',
        to: '/services/accessory-dwelling-units/'
      }, ' page. Read that page when the goal is a rentable apartment. Stay here when the goal is a parent down the hall or a cottage for family.']
    }, {
      p: "The split that matters on a family job is whether the suite is still one dwelling. One dwelling means the household moves through conditioned space, the address stays one address, and the kitchen is whatever that zoning district allows inside a single house."
    }, {
      p: ['A garage that becomes a bedroom opening into the house, with no kitchen, is living space. It may still be a change of use. It is not, by itself, the apartment. That scope starts on ', {
        t: 'garage conversions',
        to: '/services/garage-conversions/'
      }, '. A room on the back of the house with no second kitchen is a ', {
        t: 'home addition',
        to: '/services/home-additions/'
      }, '. City pages already exist for ', {
        t: 'ADUs in Tampa',
        to: '/services/accessory-dwelling-units/tampa/'
      }, ' and for ', {
        t: 'additions in Tampa',
        to: '/services/home-additions/tampa/'
      }, ' and ', {
        t: 'St. Petersburg',
        to: '/services/home-additions/st-petersburg/'
      }, '.']
    }]
  }, {
    h2: 'Kitchenette or full kitchen, by jurisdiction',
    blocks: [{
      p: "The stove is the line that changes the permit. A wet bar or a kitchenette can be legal inside one house and illegal the moment it is a second cooking facility the code counts as a dwelling."
    }, {
      table: {
        caption: 'Family-suite kitchen rules we cite from the jurisdiction’s own pages',
        columns: ['Place', 'What the published rule separates', 'Source we use'],
        rows: [['City of Tampa', 'ADUs in mapped areas, with the city’s size and owner rules. Elsewhere the city has described an extended-family path. A Tampa mailing address in the county is not this map', 'City ADU page, standards PDF, and the 2024 update note'], ['Unincorporated Pinellas', 'An ADU needs its own entrance, sleeping, a bath, and a full kitchen. A second kitchen in one house needs one entrance, one address, and no separate meter', 'County news post, September 9, 2024, and the section 138-3210 affidavit'], ['Unincorporated Sarasota County', 'ADUs in listed residential districts, owner in one of the units, not on barrier islands. The housing page states 750 square feet in RE and RSF', 'Housing page and Ordinance 2019-024'], ['Unincorporated Hillsborough', 'Zoning is the district on the parcel. A full kitchen can be what a reviewer treats as a second dwelling, and some planned districts prohibit that use', 'County zoning counseling. We do not invent a countywide cap'], ['Cities', 'St. Petersburg, Clearwater, Largo, Bradenton, and the City of Sarasota are their own desks', 'The city site, read for that parcel, not the county table']]
      }
    }, {
      p: ["Inside the City of Tampa, the planning page says ADUs may be built in mapped areas, and the standards guide states a maximum of 950 square feet, one parking space, a separate utility meter where permitted, a maximum of two unrelated adults, and that the owner resides on the property.", {
        t: 'the city’s ADU page',
        href: TAMPA_ADU
      }, ', the ', {
        t: 'standards PDF',
        href: TAMPA_ADU_GUIDE
      }, ', and the ', {
        t: '2024 update',
        href: TAMPA_ADU_NEWS
      }, '. The longer city write-up is the Tampa ADU page on this site. This page does not repeat it as if every family suite were an ADU.']
    }, {
      p: ["Unincorporated Pinellas County’s September 9, 2024 update says an ADU must have an entrance separate from the primary unit, its own sleeping quarters and bathroom, and a full kitchen with a sink, a cooking unit, and a refrigerator.", {
        t: 'the county update',
        href: PINELLAS_ADU
      }, "The affidavit for section 138-3210 adds the size: the unit shall not exceed 1,000 square feet, or 750 square feet in the Coastal Storm Area or the flood hazard areas in the county’s section 158-23, and unconditioned space that serves the unit counts.", {
        t: 'the county PDF',
        href: PINELLAS_AFF
      }, '. Largo addresses outside city limits are often this county. The ', {
        t: 'City of Largo',
        href: LARGO
      }, ' is a different desk.']
    }, {
      p: ["Sarasota County’s housing page says Ordinance 2019-024 allows ADUs in certain residential districts, Ordinance 2024-078 allows them in OUE and OUR, and Ordinance 2025-13 amended the size limit to 750 square feet in RE and RSF and addressed the line between an ADU and a guest house.", {
        t: 'housing summary',
        href: SARASOTA_HOUSING
      }, ' and ', {
        t: 'Ordinance 2019-024',
        href: SARASOTA_2019
      }, '. The City of Sarasota is not that county code. City lots use ', {
        t: 'sarasotafl.gov',
        href: SARASOTA_CITY
      }, '.']
    }, {
      p: ["Unincorporated Hillsborough County, including Brandon and Riverview, does not get a square-foot number from us, because the county’s public zoning page sends you to the Land Development Code and the map for that parcel, not to a single countywide cap.", {
        t: 'Hillsborough zoning',
        href: HILLS_ZONING
      }, '. We ask before we draw a range. Pasco County, including Wesley Chapel, is ', {
        t: 'Pasco',
        href: PASCO
      }, ', and we read that code the same way rather than borrowing Pinellas numbers. Manatee County, including the Manatee side of Lakewood Ranch and the unincorporated area around Bradenton, is ', {
        t: 'Manatee',
        href: MANATEE
      }, '. The ', {
        t: 'City of Bradenton',
        href: BRADENTON
      }, ' is its own desk. We do not paste another county’s cap onto a Manatee parcel.']
    }]
  }, {
    h2: 'Aging in place, without calling a private house a public building',
    blocks: [{
      p: ["The people who ask for this page are usually planning for a parent who should not climb the stairs in a two-story house in Carrollwood, Clearwater, or Sarasota.", {
        t: 'walk-in shower',
        to: '/services/bathroom-remodeling/walk-in-showers/'
      }, ' page or, when the curb has to disappear, the ', {
        t: 'curbless shower',
        to: '/services/bathroom-remodeling/curbless-roll-in-showers/'
      }, ' page. A tub with a door is ', {
        t: 'walk-in tubs',
        to: '/services/bathroom-remodeling/walk-in-tubs/'
      }, '.']
    }, {
      p: ["The U.S. Access Board’s bathing guide is a reference for clearances when you want them. A private single-family house is not automatically reviewed as a public bathing room.", {
        t: 'the bathing rooms guide',
        href: ACCESS
      }, '. Door widths, lever handles, and a bedroom that does not require stairs are design choices on this page. They are not a claim that the suite is an ADA unit.']
    }, {
      p: "Lighting and a night path to the bath matter more than a second living room. We put those circuits in the electrical plan."
    }, {
      figure: {
        src: '/images/service-additions.webp',
        alt: 'A one-story house addition with windows, the kind of attached room a family suite can be',
        caption: 'An attached suite that stays one dwelling is an addition. A suite with its own kitchen and entrance is the ADU case.'
      }
    }]
  }, {
    h2: 'What the proposal will and will not say',
    blocks: [{
      p: "The proposal names the zoning path: one dwelling or an ADU, the jurisdiction, and the kitchen that path allows. It names the bath, the entrance, the meter question, and whether engineering for wind or flood is still open."
    }, {
      p: ['The license is CGC1542451 on the ', {
        t: 'DBPR record',
        href: DBPR
      }, "Plumbing, electrical, and mechanical work are licensed specialty trade partners. Workmanship is two years."]
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a price for an in-law suite',
  quoteText: 'Tell us the city and whether you need a stove and a separate door. We read the zoning for that parcel first. The proposal says one dwelling or an ADU, and it prices the path the code allows.',
  cta: 'Request an in-law suite estimate',
  faqs: [{
    q: 'What is a mother-in-law suite?',
    a: "A living space for a parent, an adult child, or a caregiver, with a place to sleep and bathe and, when the zoning allows, a place to cook. It can be attached, detached, or a converted garage."
  }, {
    q: 'Is an in-law suite the same as an ADU?',
    a: "Only when it is a second dwelling. A suite inside the house, reached through conditioned space, with the kitchen rules that jurisdiction allows for one address, is not the ADU ordinance."
  }, {
    q: 'Can I add an in-law suite in the City of Tampa?',
    a: "A true ADU is allowed only where the city’s map allows it. The standards guide states a 950-square-foot maximum, parking, a meter where permitted, and owner occupancy."
  }, {
    q: 'What does Pinellas County allow for a family suite?',
    a: "In the unincorporated county, the September 9, 2024 update says an ADU needs a separate entrance, sleeping quarters, a bathroom, and a full kitchen."
  }, {
    q: 'How big can an ADU be in Sarasota County?',
    a: "The county’s zoning FAQ, updated February 3, 2026, says an ADU cannot exceed 750 square feet in the RE and RSF districts. It also says ADUs are not allowed on the barrier islands or in cluster subdivisions."
  }, {
    q: 'Does Hillsborough County allow a second kitchen?',
    a: "It depends on the zoning district. The county’s zoning counseling page points you to the Land Development Code and the map, not to one countywide square-foot cap."
  }, {
    q: 'What about Manatee, Pasco, and Lakewood Ranch?',
    a: "Manatee County and Pasco County each have their own land development code. We read the current section on that county’s site before a kitchen is drawn."
  }, {
    q: 'Can the suite have its own electric meter?',
    a: "Only on the zoning path that allows a separate dwelling. Pinellas expressly allows separate meters for an ADU and bars them on the one-house second-kitchen path."
  }, {
    q: 'Does the owner have to live on the property?',
    a: "Where the jurisdiction says so, yes. Tampa’s ADU guide says the owner resides on the property."
  }, {
    q: 'Can I rent the suite?',
    a: "Only if that zoning path allows it. Some ADU ordinances are written for a family member or for affordable housing, and some allow a rental with the owner on site."
  }, {
    q: 'Will a flood zone stop the suite?',
    a: "It can change it. The FEMA map sets the zone."
  }, {
    q: 'How do you plan the suite for an older parent?',
    a: "One level, no step at the door they will use, a bath with blocking for bars, and a path that is lit at night. A private house is not automatically a public accessibility project."
  }, {
    q: 'Do I need a permit?',
    a: "Yes. Adding a bath, a kitchen, or a dwelling is construction under Florida Statutes section 553.79."
  }, {
    q: 'How much does an in-law suite cost?',
    a: "The written proposal after the zoning read is the price. An interior suite with a bath is not a detached cottage with a kitchen, a meter, and a flood elevation."
  }, {
    q: 'What warranty covers the suite?',
    a: "Two years on workmanship under CGC1542451. Plumbing, electrical, and mechanical work are licensed specialty trade partners, and their licenses are not the general contractor license. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval."
  }],
  related: [{
    label: 'Accessory dwelling units',
    to: '/services/accessory-dwelling-units/'
  }, {
    label: 'ADUs in Tampa',
    to: '/services/accessory-dwelling-units/tampa/'
  }, {
    label: 'Garage conversions',
    to: '/services/garage-conversions/'
  }, {
    label: 'Home additions',
    to: '/services/home-additions/'
  }, {
    label: 'FEMA 50 percent rule',
    to: '/guides/fema-50-percent-rule/'
  }, {
    label: 'Walk-in showers',
    to: '/services/bathroom-remodeling/walk-in-showers/'
  }]
};
