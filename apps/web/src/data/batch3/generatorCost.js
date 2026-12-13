import { DATE, DBPR, DOE_STANDBY, DUKE, FBC, FEMA_MSC, HILLS, MANATEE, NFPA, NFPA_37, PASCO, PINELLAS, S553, S553_79, SARASOTA_CITY, SARASOTA_CO, TAMPA, TECO, byline } from './sources.js';
const sources = [{
  href: DOE_STANDBY,
  label: 'U.S. Department of Energy, standby generator and automatic transfer switch summaries'
}, {
  href: NFPA_37,
  label: 'NFPA 37, 2024 edition, Tentative Interim Amendment 24-1, outdoor engine clearance'
}, {
  href: NFPA,
  label: 'National Fire Protection Association'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: S553,
  label: 'Florida Statutes section 553.73, code edition by permit-application date'
}, {
  href: S553_79,
  label: 'Florida Statutes section 553.79, building permits'
}, {
  href: FEMA_MSC,
  label: 'FEMA Flood Map Service Center'
}, {
  href: TECO,
  label: 'Tampa Electric'
}, {
  href: DUKE,
  label: 'Duke Energy'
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
  href: "https://www.jlconline.com/cost-vs-value/backup-power-generator/",
  label: "Cost vs. Value backup power generator specification, June 20, 2025"
}];
export const generatorCostPage = {
  path: '/guides/whole-house-generator-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Whole-House Generator Cost in Florida: Installed Prices for Tampa Bay & Sarasota',
  metaTitle: 'Whole-House Generator Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Whole-house generator cost in Tampa Bay and Sarasota: fuel, transfer switch, flood elevation, and permits. The on-site visit sets the scope.',
  serviceType: 'Whole-house generator',
  serviceName: 'Electrical',
  defaultCity: 'Hillsborough County',
  image: '/images/electrical-panel.webp',
  imageAlt: 'An open residential electrical panel, where a transfer switch has to land',
  photo: '/images/electrical-breakers.webp',
  photoAlt: 'Breaker handles in a residential panel, the circuits a load calculation has to count',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Whole-house generator cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does a whole-house generator cost in Tampa Bay and Sarasota?',
  answer: "The 2025 Cost vs. Value Sarasota market prices its backup-power project at $13,516. The June 20, 2025 specification is a 70-amp propane backup with an automatic transfer switch, assuming gas is already there, not every circuit in the house. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '5 ft',
    label: 'NFPA 37 clearance from wall openings and from combustible walls, with the exceptions in the standard'
  }, {
    num: 'ATS',
    label: 'Automatic transfer switch, the DOE description of how the house stays off the utility lines'
  }, {
    num: '70 amp',
    label: 'June 20, 2025 propane backup spec, not every circuit in the house'
  }, {
    num: 'Written bid',
    label: 'The only local price. A wattage sticker is not an installed cost'
  }],
  sections: [{
    h2: 'What “whole house” actually means on a bid',
    blocks: [{
      p: "Whole house is a sales phrase. The generator feeds the circuits the transfer equipment is built to carry."
    }, {
      p: ["The Department of Energy’s equipment summaries describe a standby generator as a system that supplies electricity when the grid is unavailable, and an automatic transfer switch as the device that transfers the load without backfeeding the utility. Those summaries are written for federal facilities.", {
        t: 'the DOE summaries',
        href: DOE_STANDBY
      }, '. A portable generator on an extension cord is not this page. A manual inlet and an interlock, which can be the right scope for a smaller budget, is a different piece of equipment. The electrical service page that coordinates either one is ', {
        t: 'electrical',
        to: '/services/electrical/'
      }, '.']
    }, {
      table: {
        caption: 'Cost drivers for a standby generator in Tampa Bay and Sarasota, without a published rate',
        columns: ['Line', 'Why a wattage sticker leaves it out', 'When it shows up'],
        rows: [['Load calculation', 'The code total, including motor starting, decides the machine', 'A central air conditioner, a well, or a large oven'], ['Transfer switch and panel', 'The switch has to fit the service. Some panels have no room', 'Older panels in south Tampa, St. Petersburg, and Clearwater'], ['Fuel', 'A gas meter upgrade is not a propane tank, and neither is free', 'Houses without a gas meter, or a meter too small for the generator'], ['Pad and clearance', 'NFPA 37 and the manufacturer both have distances', 'A small side yard on a Pinellas lot'], ['Flood elevation', 'Equipment in a mapped flood zone is not set on the grass', 'Canal lots and barrier-island houses'], ['Association rules', 'Sound and location can be limited by recorded rules', 'Lakewood Ranch, Wesley Chapel, and many Pinellas communities'], ['Permit and utility notice', 'The city or county electrical permit, plus the electric utility', 'Every job. The utility on the bill has to know']]
      }
    }]
  }, {
    h2: 'Natural gas and propane are different projects',
    blocks: [{
      p: "A natural-gas generator ties to the gas utility that already serves the house, if the meter and the piping can carry the generator’s demand on top of the furnace, the water heater, and the cooktop. Many houses in Hillsborough have gas."
    }, {
      p: "Propane is the fuel when there is no gas main, which is common on lots in Pasco, parts of Manatee, and the edges of Hillsborough and Sarasota. The tank is a pressure vessel."
    }, {
      p: "Hurricanes are why people ask in August. A standby set does nothing if it was not exercised, if the battery is dead, or if the fuel was never connected."
    }]
  }, {
    h2: 'The transfer switch, the load calculation, and the utility',
    blocks: [{
      p: "The automatic transfer switch is the safety device. It disconnects the house from the utility before the generator feeds the panel, so the generator cannot energize a line a utility worker is repairing."
    }, {
      p: ["The switch has to be listed for the use, sized for the load, and installed so the working clearance in the electrical code is still there. A panel in a closet that already violates clearance does not get a second piece of equipment stacked in front of it.", {
        t: 'NFPA',
        href: NFPA
      }, '. We do not quote an article number from memory when the adopted edition is what the inspector has. The specialty partner designs to that edition.']
    }, {
      p: ['The electric utility on the bill is notified. In this region that utility is often ', {
        t: 'Tampa Electric',
        href: TECO
      }, ' or ', {
        t: 'Duke Energy',
        href: DUKE
      }, "The bill is the authority, not a county stereotype. A generator that can operate in parallel with the grid, even for a moment, is a different agreement from a break-before-make transfer switch."]
    }, {
      figure: {
        src: '/images/hvac-house.webp',
        alt: 'A one-story house with an outdoor air conditioner, the motor load a generator calculation has to include',
        // TODO: swap for CompanyCam job photo
        caption: 'The air conditioner is usually the load that decides whether “whole house” is true. Photo already in the Brothers Remodelers library. Not labeled here as a specific job address.'
      }
    }]
  }, {
    h2: 'Five feet, flood elevation, and the neighbor’s window',
    blocks: [{
      p: ["NFPA 37 is the standard for stationary combustion engines.", {
        t: 'TIA 24-1',
        href: NFPA_37
      }, "The manufacturer’s installation manual can be stricter. The stricter distance is the one that goes on the plan."]
    }, {
      p: ['Flood elevation is not the same rule. A lot in a Special Flood Hazard Area, common on Pinellas canals, in low Hillsborough, and on Sarasota and Manatee barrier islands, cannot have electrical equipment sitting at grade if the local flood ordinance says otherwise. The zone comes from the ', {
        t: 'FEMA Flood Map Service Center',
        href: FEMA_MSC
      }, "The pad, the transfer switch, and the generator itself are set at the elevation the permit requires. Raising a machine changes the exhaust, the gas line, and the looks of the yard."]
    }, {
      p: "Sound and sight are the association’s document and the neighbor’s window. Some communities want the unit screened."
    }]
  }, {
    h2: 'Permits, hurricane season, and who holds the license',
    blocks: [{
      p: ['An electrical permit is required. Gas piping is a separate trade permit when the fuel is gas or propane. Florida Statutes section 553.79 is the building-permit statute for the alteration. The desk is the city or the county that owns the parcel. City of Tampa uses ', {
        t: 'tampa.gov',
        href: TAMPA
      }, '. Unincorporated Hillsborough, including Brandon and Riverview, uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. Pinellas, Pasco, Manatee, and Sarasota split between city limits and the county: ', {
        t: 'Pinellas',
        href: PINELLAS
      }, ', ', {
        t: 'Pasco',
        href: PASCO
      }, ', ', {
        t: 'Manatee',
        href: MANATEE
      }, ', ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, ', and the ', {
        t: 'City of Sarasota',
        href: SARASOTA_CITY
      }, '. The Florida Building Code edition is the one in force on the application date. The 9th Edition (2026) has been in effect since Dec 31, 2026. That is the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, ' date, under ', {
        t: 'section 553.73',
        href: S553
      }, '.']
    }, {
      p: "People shop for generators in June and want them before a named storm. The pad, the gas utility, the equipment lead time, and the inspection do not compress because a cone is on the map."
    }, {
      p: ['Electrical work and gas work are performed by licensed specialty trade partners. Brothers Remodelers coordinates them under CGC1542451. The ', {
        t: 'DBPR record',
        href: DBPR
      }, "is the general contractor license. It is not an electrical license and it is not a gas license."]
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a price for a standby generator',
  quoteText: 'Tell us the city, whether the house has natural gas, and whether a flood zone is already on the survey. A licensed electrical specialty trade partner sizes the load. The proposal lists the machine, the switch, the fuel, and the pad as separate lines.',
  cta: 'Request an electrical estimate',
  faqs: [{
    q: 'How much does a whole-house generator cost in Florida?',
    a: "In Hillsborough, Pinellas, Pasco, Manatee, and Sarasota, the price is the written proposal after the panel and the yard are seen."
  }, {
    q: 'Does “whole house” include the air conditioner?',
    a: "Only if the load calculation says the generator can start and run that condenser with the other loads you refused to shed. On a Florida house the air conditioner is usually the deciding motor."
  }, {
    q: 'What does the automatic transfer switch do?',
    a: "It moves the house from the utility to the generator when the utility fails, and it keeps the generator from backfeeding the utility lines. That is the description in the Department of Energy’s standby-generator and transfer-switch summaries."
  }, {
    q: 'Do I need a permit?',
    a: "Yes. The electrical permit covers the generator connection and the transfer equipment."
  }, {
    q: 'Is natural gas better than propane in a hurricane?',
    a: "They fail differently. Natural gas does not depend on a tank you forgot to fill, and it does depend on the gas utility staying up and on a meter that can carry the extra demand."
  }, {
    q: 'How far does the generator have to sit from the house?',
    a: "NFPA 37, in the 2024 amendment effective May 8, 2024, places an outdoor engine at least 5 feet from openings in walls and at least 5 feet from combustible walls, unless that standard’s exceptions for a one-hour wall, a fire test, or engineering calculations apply."
  }, {
    q: 'Can the generator sit in a flood zone?',
    a: "Only at the elevation the local flood ordinance and the permit require. The zone is read on the FEMA Flood Map Service Center for that parcel."
  }, {
    q: 'Will the homeowners association allow it?',
    a: "Read the covenants. Some communities in Lakewood Ranch, Wesley Chapel, and Pinellas regulate noise, location, and screening."
  }, {
    q: 'Who installs the generator?',
    a: "A licensed electrical specialty trade partner installs the wiring and the transfer switch. A licensed gas specialty trade partner installs the fuel piping or the tank connection."
  }, {
    q: 'Will a generator run the house for a week?',
    a: "Not as a promise. The Department of Energy notes that standby generators are for limited runtime and that maintenance is what makes them start."
  }, {
    q: 'What if my electrical panel is full?',
    a: "Then the transfer equipment may not fit, and the scope may be a panel change before the generator. That is common in older houses in Tampa, St. Petersburg, and Clearwater. The panel is its own line and its own inspection."
  }, {
    q: 'How long does installation take?',
    a: "The set itself follows the pad, the fuel, and the inspection. The calendar before that is equipment lead time, any gas-utility upgrade, and the permit."
  }, {
    q: 'Does the Florida Building Code edition matter?',
    a: "Yes. The edition in force on the permit-application date is the one the inspector uses, under section 553.73."
  }, {
    q: 'Can I finance a generator?',
    a: "When you want financing, the partners are Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. This page does not quote a payment."
  }, {
    q: 'What warranty covers the generator?',
    a: "Two years on the workmanship in our contract, under CGC1542451. The generator and the transfer switch carry the manufacturer warranties, which include the exercise and service conditions those warranties actually print. Specialty licenses cover the electrical and gas work."
  }],
  related: [{
    label: 'Electrical',
    to: '/services/electrical/'
  }, {
    label: 'HVAC',
    to: '/services/hvac/'
  }, {
    label: 'FEMA 50 percent rule',
    to: '/guides/fema-50-percent-rule/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }, {
    label: 'Home additions',
    to: '/services/home-additions/'
  }, {
    label: 'Plumbing',
    to: '/services/plumbing/'
  }]
};
