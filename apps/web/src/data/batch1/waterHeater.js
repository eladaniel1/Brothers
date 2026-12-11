import { BRADENTON, CLEARWATER, DATE, DBPR, ESTAR_CRIT, ESTAR_HP, ESTAR_UEF, FBC_REPORT, FEMA_MSC, HILLS, ICC_WH, MANATEE, PASCO, S553, byline } from './sources.js';
const ICC_PLUMBING = 'https://codes.iccsafe.org/content/FLPC2026V1.0/chapter-5-water-heaters';
const sources = [{
  href: ESTAR_UEF,
  label: 'ENERGY STAR, Uniform Energy Factor explained (April 29, 2024)'
}, {
  href: ESTAR_HP,
  label: 'ENERGY STAR, Is a heat pump water heater right for your home'
}, {
  href: ESTAR_CRIT,
  label: 'ENERGY STAR, residential water heater key product criteria'
}, {
  href: ICC_WH,
  label: '2026 Florida Building Code, Residential, Ninth Edition, Chapter 28'
}, {
  href: ICC_PLUMBING,
  label: '2026 Florida Building Code, Plumbing, Ninth Edition, Chapter 5'
}, {
  href: S553,
  label: 'Florida Statutes § 553.73'
}, {
  href: FBC_REPORT,
  label: 'Florida Building Commission annual report, FY 2025–2026'
}, {
  href: FEMA_MSC,
  label: 'FEMA Flood Map Service Center'
}, {
  href: DBPR,
  label: 'Florida DBPR license detail for CGC1542451'
}, {
  href: HILLS,
  label: 'Hillsborough County'
}, {
  href: PASCO,
  label: 'Pasco County'
}, {
  href: MANATEE,
  label: 'Manatee County'
}, {
  href: CLEARWATER,
  label: 'City of Clearwater'
}, {
  href: BRADENTON,
  label: 'City of Bradenton'
}, {
  href: "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_tanklesswh.pdf",
  label: "U.S. Department of Energy, Building America measure guideline, Transitioning to a Tankless Water Heater (September 2012)"
}];
export const waterHeaterPage = {
  path: '/guides/water-heater-replacement-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Water Heater Replacement Cost in Tampa Bay & Sarasota (Florida Pricing)',
  metaTitle: 'Water Heater Replacement Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Water heater replacement cost in Tampa Bay and Sarasota: tank, heat pump, or tankless, plus pan, relief valve, garage, and flood rules. Written bid. CGC1542451.',
  serviceType: 'Water heater replacement',
  serviceName: 'Plumbing',
  defaultCity: 'Pinellas County',
  image: '/images/stock/water-heater-laundry.webp',
  imageAlt: 'Storage water heater in a laundry closet next to a washing machine and supply piping',
  photo: '/images/plumbing-valve.webp',
  photoAlt: 'Close view of a brass valve being turned on a water heater supply line',
  crumbs: [{
    label: 'Plumbing',
    to: '/services/plumbing'
  }, {
    label: 'Water heater replacement cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does it cost to replace a water heater in Tampa Bay?',
  answer: "A September 2012 Department of Energy Building America table put new-construction initial cost at $500 for an electric tank, $700 for a gas tank, $1,400 for a heat-pump tank, and $1,160 to $1,760 for gas tankless units. Those are national equipment averages, not a Tampa Bay install. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '0.63–0.95',
    label: 'Uniform Energy Factor range ENERGY STAR gives for most traditional heaters'
  }, {
    num: '3.3–4.1',
    label: 'Typical UEF range ENERGY STAR cites for certified heat-pump heaters'
  }, {
    num: '18 in.',
    label: 'Garage ignition-source height in the 9th Edition residential code, unless the unit is listed otherwise'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }],
  sections: [{
    h2: 'Tank, heat pump, or tankless: pick the machine first',
    blocks: [{
      p: "Homeowners call and ask for a replacement price before they have picked the machine. The three common machines do not share a price, a circuit, or a closet."
    }, {
      table: {
        caption: 'Water heater types for a Tampa Bay or Sarasota replacement',
        columns: ['Type', 'What it is good at', 'What the house has to provide', 'Where the rest of the detail lives'],
        rows: [['Storage tank, gas or electric', 'A straight swap when the closet, the fuel, and the vent still work', 'The same footprint, a working vent or circuit, and a plan for the pan and relief valve', 'This page'], ['Heat-pump storage (hybrid)', 'Much higher rated efficiency by moving heat from room air into the tank', 'Space to breathe, a condensate drain, and usually a 240-volt circuit', 'This page'], ['Tankless, gas or electric', 'Hot water on demand, no stored tank', 'Gas-line or panel capacity, plus a vent path on gas models', 'The tankless cost guide']]
      }
    }, {
      p: ['Gas versus electric tankless sizing, warm Gulf inlet water, and the outage question are written on the ', {
        t: 'tankless water heater cost guide',
        to: '/guides/tankless-water-heater-cost-florida/'
      }, '. Read that page if you already know you do not want a tank. Stay here if you are still choosing, or if the old unit is a tank and you want another tank or a heat pump. The coordinating service is ', {
        t: 'plumbing',
        to: '/services/plumbing/'
      }, '.']
    }]
  }, {
    h2: 'How to read efficiency without treating it as a bid',
    blocks: [{
      p: ["Uniform Energy Factor is the Department of Energy metric ENERGY STAR uses to compare water heaters. A higher number means more of the energy goes into hot water.", {
        t: 'What is Uniform Energy Factor',
        href: ESTAR_UEF
      }, '.']
    }, {
      p: ["ENERGY STAR certification for an integrated heat-pump water heater asks for a Uniform Energy Factor of at least 3.30, a first-hour rating of at least 45 gallons, and a sealed-system warranty of at least six years.", {
        t: 'ENERGY STAR key product criteria',
        href: ESTAR_CRIT
      }, '.']
    }, {
      p: ["Heat-pump heaters pull heat from the air around them, so a tight closet starves them. ENERGY STAR describes a practical volume of about 700 cubic feet, roughly a 10-by-10-foot room with a 7-foot ceiling, and notes that efficiency suffers in a confined closet.", {
        t: 'Is a heat pump water heater right for your home',
        href: ESTAR_HP
      }, ' before you tuck one into a water-heater closet that used to hold a skinny electric tank.']
    }]
  }, {
    h2: 'Pan, relief valve, and expansion on a Florida permit',
    blocks: [{
      p: ["The 9th Edition (2026) Florida Building Code, Residential, Chapter 28, is the water-heater text we are quoting here. It has been in effect since Dec 31, 2026, according to the Florida Building Commission annual report."]
    }, {
      p: ["Where a storage tank sits in a place where a leak would cause damage, Chapter 28 requires a pan.", {
        t: 'Chapter 28, Water Heaters',
        href: ICC_WH
      }, '.']
    }, {
      p: ["Storage heaters need a temperature and pressure relief valve, or separate temperature and pressure valves. The temperature relief opens at not more than 210 degrees Fahrenheit.", {
        t: 'Chapter 5, Water Heaters',
        href: ICC_PLUMBING
      }, '.']
    }]
  }, {
    h2: 'Garage, attic, closet, and flood zone',
    blocks: [{
      p: "Most heaters we replace in this region stand in a garage or a closet on a slab. An attic tank exists in some two-story houses, and it is the one that ruins a ceiling when it fails."
    }, {
      p: "In a garage, a water heater with an ignition source has to sit so that source is at least 18 inches above the garage floor, unless the appliance is listed as flammable-vapor ignition resistant. Many modern gas tanks carry that listing and can stay on the floor."
    }, {
      p: ["Garages in flood zones are a second height problem. A Special Flood Hazard Area can require equipment to be considered against the flood map for that parcel.", {
        t: 'FEMA Flood Map Service Center',
        href: FEMA_MSC
      }, '. If a larger remodel is also in play, the ', {
        t: 'FEMA 50 percent guide',
        to: '/guides/fema-50-percent-rule/'
      }, ' is the page for substantial improvement. A water heater swap by itself is not that analysis.']
    }, {
      table: {
        caption: 'Location checks on a Tampa Bay or Sarasota water heater replacement',
        columns: ['Place', 'What usually matters', 'What we will not assume'],
        rows: [['Garage', 'Ignition height or a flammable-vapor listing, vehicle clearance, pan if a leak hits finished space', 'That the old blocks were optional decoration'], ['Interior closet', 'Pan and a drain path, combustion air on gas, door width for the new tank', 'That a heat pump will be happy in a closet built for a skinny tank'], ['Attic', 'Access, pan, and a drain you would see if it ran', 'That putting the same tank back is always the safe swap'], ['Flood zone garage or ground floor', 'The parcel flood map before the heater is set at floor level', 'A map result from the house next door']]
      }
    }]
  }, {
    h2: 'Permits across the five counties',
    blocks: [{
      p: ["A water heater change-out is a plumbing permit. Gas piping and a new circuit are inspected with it.", {
        t: 'DBPR record',
        href: DBPR
      }, '.']
    }, {
      p: ['The desk depends on the parcel. Unincorporated Hillsborough, Pasco, and Manatee use the county. Clearwater and Bradenton review work inside those cities. Largo reviews Largo. Lakewood Ranch can fall in Manatee or Sarasota depending on the lot, so the mailing address is not the permit. Useful starting points: ', {
        t: 'Hillsborough County',
        href: HILLS
      }, ', ', {
        t: 'Pasco County',
        href: PASCO
      }, ', ', {
        t: 'Manatee County',
        href: MANATEE
      }, ', ', {
        t: 'Clearwater',
        href: CLEARWATER
      }, ', and ', {
        t: 'Bradenton',
        href: BRADENTON
      }, '. The ', {
        t: 'permits guide',
        to: '/guides/remodeling-permits-tampa-bay-sarasota/'
      }, ' walks through how those desks differ on larger remodels.']
    }, {
      p: "Condo and HOA buildings add a shutoff window. The association tells us when the water can be off. That wait is part of the schedule in a St. Petersburg or Sarasota tower, and it is written down."
    }]
  }, {
    h2: 'What a fair replacement proposal shows',
    blocks: [{
      p: "Compare the same machine. One bid may be a 40-gallon electric tank in the same spot with a new pan and a new expansion tank."
    }, {
      p: "Our proposal names the model family, the fuel, the permit, the haul-off, the pan and expansion scope, and any electrical or gas change. Allowances are labeled."
    }, {
      p: ['Financing is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Details are on the ', {
        t: 'financing page',
        to: '/financing/'
      }, '. If the choice lands on tankless, leave this page and use the ', {
        t: 'tankless guide',
        to: '/guides/tankless-water-heater-cost-florida/'
      }, ' so the gas-line and electric-panel questions are not skipped.']
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a replacement price for this heater',
  quoteText: 'Tell us gas or electric, and whether the heater is in a garage, a closet, or an attic. The plumbing partner looks at the pan, the relief pipe, and the fuel. You get a written scope.',
  cta: 'Request a plumbing estimate',
  faqs: [{
    q: 'What does water heater replacement cost in Tampa Bay?',
    a: "It costs whatever the written scope costs after the plumbing partner sees the heater. A same-spot tank is a different project from a heat pump that needs a new circuit, and both are different from tankless."
  }, {
    q: 'Is it cheaper to repair a water heater than replace it?',
    a: "A leaking shell is a replacement. A failed electric element, thermostat, or gas igniter can be a repair when the tank is still sound and the part is available. The person who looks at the heater says which path it is."
  }, {
    q: 'How do I choose between a tank, a heat pump, and tankless?',
    a: "Choose a tank for a straight swap in a working closet. Choose a heat pump when you want the high Uniform Energy Factor and you have air volume and a condensate path."
  }, {
    q: 'What is a heat pump water heater Uniform Energy Factor?',
    a: "ENERGY STAR describes certified heat-pump heaters as often landing around 3.3 to 4.1, against about 0.63 to 0.95 for most traditional heaters. The certification floor for an integrated unit is 3.30, with a lower floor for some 120-volt models."
  }, {
    q: 'Will a heat pump water heater work in a Florida garage?',
    a: "Florida garage air is warm enough for the ambient range ENERGY STAR describes. The garage still has to give the unit air."
  }, {
    q: 'Does a replacement water heater need a drain pan?',
    a: "Chapter 28 of the 9th Edition residential code requires a pan where a leak from a storage tank would cause damage. On a replacement, if a pan drain was never installed, a pan drain is not required."
  }, {
    q: 'Why does my relief valve drip?',
    a: "The 9th Edition plumbing text says the relief valve is not the control for thermal expansion. On a closed system, heated water needs an expansion tank or another listed method."
  }, {
    q: 'Do garage water heaters have to be raised?',
    a: "If the unit has an ignition source and is not listed as flammable-vapor ignition resistant, the 9th Edition residential code says that source has to be at least 18 inches above the garage floor. A listed resistant unit can sit lower."
  }, {
    q: 'Can you replace an attic water heater?',
    a: "Yes, when it can be reached and the pan can drain somewhere you would notice."
  }, {
    q: 'What if my house is in a flood zone?',
    a: "We check the parcel on the FEMA map before we set a new heater on a garage floor that has flooded. Flood-zone rules are about that map, not about the neighborhood name."
  }, {
    q: 'Do I need a permit to replace a water heater in Florida?',
    a: "Yes. It is plumbing work. The city or the county for the parcel reviews it. Clearwater, Bradenton, Tampa, St. Petersburg, and the unincorporated counties are not interchangeable. We coordinate the permit. A licensed plumbing specialty trade partner does the installation."
  }, {
    q: 'Which code edition will the inspector use?',
    a: "The edition in effect on the day the permit application is filed, under section 553.73. The 9th Edition (2026) has been in effect since Dec 31, 2026."
  }, {
    q: 'How long does water heater replacement take?',
    a: "A same-location tank with parts on hand is a shorter visit than a heat pump that waits on a circuit, or a condo that waits on the association shutoff. The schedule is written after the visit."
  }, {
    q: 'What warranty comes with the replacement?',
    a: "Two years on workmanship. The manufacturer warranty on the tank, the heat pump sealed system, or the tankless exchanger is a separate document."
  }, {
    q: 'Can the replacement be financed?',
    a: "Service Finance, Ygrene, Renew Financial, and GreenSky can finance the work, subject to credit approval. The scope stays the scope. Financing is how the proposal is paid."
  }],
  related: [{
    label: 'Tankless water heater cost',
    to: '/guides/tankless-water-heater-cost-florida/'
  }, {
    label: 'Plumbing',
    to: '/services/plumbing/'
  }, {
    label: 'Electrical',
    to: '/services/electrical/'
  }, {
    label: 'FEMA 50 percent rule',
    to: '/guides/fema-50-percent-rule/'
  }, {
    label: 'Remodeling permits',
    to: '/guides/remodeling-permits-tampa-bay-sarasota/'
  }, {
    label: 'Financing',
    to: '/financing/'
  }]
};
