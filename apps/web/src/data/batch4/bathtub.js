import { BSC_WATER, CVV, DATE, DBPR, FBC, HILLS, MANATEE, PASCO, PINELLAS, S553, S553_79, SARASOTA_CITY, SARASOTA_CO, TAMPA, TAMPA_INSPECT, byline } from './sources.js';
const sources = [{
  href: TAMPA_INSPECT,
  label: 'City of Tampa residential inspection list, including the tub set inspection'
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
  href: BSC_WATER,
  label: 'Building Science Corporation, how water moves through a house'
}, {
  href: CVV,
  label: '2025 Cost vs. Value Report, Sarasota market, Journal of Light Construction'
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
}];
export const bathtubPage = {
  path: '/services/bathroom-remodeling/bathtub-replacement/',
  kind: 'service',
  date: DATE,
  h1: 'Bathtub Replacement in Tampa Bay & Sarasota',
  metaTitle: 'Bathtub Replacement in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Alcove, drop-in, and freestanding bathtub replacement in Tampa Bay and Sarasota. Drain, valve, and wet-wall checks come first. CGC1542451.',
  serviceType: 'Bathtub replacement',
  serviceName: 'Bathroom Remodeling',
  defaultCity: 'Hillsborough County',
  image: '/images/project-bath.webp',
  imageAlt: 'Soaking bathtub in a finished bathroom with a glass opening beside it',
  photo: '/images/bathroom.webp',
  photoAlt: 'Bathroom with a tub and a glass shower enclosure in the same room',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling'
  }, {
    label: 'Bathtub replacement'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'What does a bathtub replacement involve in a Tampa Bay or Sarasota house?',
  answer: "Bathtub replacement in Tampa Bay and Sarasota puts a new alcove, drop-in, or freestanding tub on a drain that can take it, after the wall behind the surround is checked. Brothers Remodelers coordinates the bath. A licensed plumbing specialty trade partner sets the drain and the valve. The valve is tested before the surround closes.",
  stats: [{
    num: 'Tub set',
    label: 'City of Tampa inspection that fills the tub to overflow before the walls close'
  }, {
    num: '3 shapes',
    label: 'Alcove, drop-in, and freestanding. The drain decides which ones fit'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor coordinating the bathroom'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }],
  sections: [{
    h2: 'Alcove, drop-in, and freestanding',
    blocks: [{
      p: "The shape is a plumbing question before it is a catalog question. An alcove tub sits between three walls, usually 60 inches long, with a flange that tucks behind the surround."
    }, {
      table: {
        caption: 'Bathtub shapes for Tampa Bay and Sarasota bathrooms',
        columns: ['Shape', 'What has to already be true', 'What usually changes', 'Where it fails in these houses'],
        rows: [['Alcove', 'Three walls and a drain at one end, often a 60-inch opening', 'The tub, the valve, and the surround', 'A wall that is out of plumb, or a flange that cannot tuck behind new board'], ['Drop-in', 'A deck framed to the rim, and a drain under that deck', 'The deck structure, the access panel, and the waterproof rim', 'A deck with no way to reach the trap after the tile is on'], ['Freestanding', 'A floor that can take the filled weight, and a drain you can put where the tub sits', 'Floor finish, faucet location, and often a drain move', 'A slab drain that is not where the new tub wants to sit'], ['Soaking alcove', 'The same three walls, with a deeper well', 'Overflow height and the valve reach from outside the well', 'A deep well on a water heater that cannot refill it between baths']]
      }
    }, {
      p: "An alcove replacement is the job we see in 1960s and 1970s block houses in Clearwater and St. Petersburg, and in the hall baths of Brandon and Riverview. The opening is already a tub."
    }, {
      p: "A freestanding tub in a primary bath in south Tampa or a villa in Lakewood Ranch looks simple in a photo and is the opposite on a slab. The drain in a slab-on-grade house is a pipe in the concrete."
    }, {
      figure: {
        src: '/images/plumbing-valve.webp',
        alt: 'Close view of a plumbing valve and supply lines',
        caption: 'The valve and the drain are set and tested before the surround closes.'
      }
    }]
  }, {
    h2: 'Acrylic, cast iron, and enameled steel',
    blocks: [{
      p: "The material changes the carry into the house, the feel underfoot, and what you can do the day the finish chips. It does not change the rule that the drain and the wall have to be sound first."
    }, {
      table: {
        caption: 'Bathtub materials compared for a Gulf Coast bathroom',
        columns: ['Material', 'What it is good at', 'What it asks of the room', 'Repair story'],
        rows: [['Acrylic', 'A warm surface, lighter to carry through a hall, many shapes', 'A level deck or alcove so the shell does not twist', 'A chip can often be filled. A crack at a poorly supported rim is a support problem, not a polish problem'], ['Cast iron', 'A stable, quiet shell that holds heat in the water', 'The floor and the people who have to carry it in. Many upper-floor condos cannot take the path', 'Enamel can be professionally refinished when the iron is sound. A crack through the iron is a replacement'], ['Enameled steel', 'A lighter steel shell with a porcelain enamel face, common in older alcoves', 'A mortar bed or a support the maker calls for, or the floor of the tub flexes', 'Flex that cracks the enamel is why these tubs get replaced. Refinishing a flexing pan does not stop the flex']]
      }
    }]
  }, {
    h2: 'The drain, the valve, and the tub set inspection',
    blocks: [{
      p: ["City of Tampa's residential inspection list, for one- and two-family dwellings, includes a tub set inspection. The tub or shower is in place, the drains are connected, the fixture is filled to overflow, and the water piping and diverter are tested before anything covers them.", {
        t: 'city inspection page',
        href: TAMPA_INSPECT
      }, '. That is a Tampa list. Hillsborough County, Pinellas County, Pasco County, Manatee County, and Sarasota County, and the cities inside them, publish their own. We file where the parcel sits. A Brandon or Riverview address is often the county, not the City of Tampa.']
    }, {
      p: "On a slab, the trap for an alcove tub is often under the concrete, with a short riser into the tub shoe. If that riser is intact and the new tub shoe lands on it, the underground pipe can stay."
    }, {
      p: ["The valve is the other half of the rough-in. A pressure-balance or thermostatic valve, the stops, and the tub spout are set at heights the new apron and the new surround can live with.", {
        t: 'section 553.79',
        href: S553_79
      }, '. A true like-for-like swap that the building department agrees does not alter the piping is a question we ask that department. We do not guess "no permit" because the tub looks the same from the hallway.']
    }, {
      p: "Overflow and the test matter in a humid house. The tub is filled to the overflow on purpose so a leak at the shoe or the waste shows up while the wall is still open."
    }]
  }, {
    h2: 'What the price is, and what a published bathroom figure is not',
    blocks: [{
      p: ['The 2025 Cost vs. Value Report lists a Sarasota midrange bathroom at a job cost of $26,113 and a universal-design bathroom at $41,630. Those are whole rooms in that report, published by the Journal of Light Construction. The table is here: ', {
        t: 'Sarasota market',
        href: CVV
      }, "A bathtub replacement is not either row. The lines that move a tub price are the material, whether the drain moves, whether the slab or the ceiling below opens, what the wall looks like after the surround comes off, and whether the valve is reused."]
    }, {
      p: ['The parent service is ', {
        t: 'bathroom remodeling',
        to: '/services/bathroom-remodeling/'
      }, '. Room-level benchmarks, with the same warning, are on the ', {
        t: 'bathroom remodel cost',
        to: '/guides/bathroom-remodel-cost/'
      }, ' page. Financing, when the bath is larger than the tub, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The license on the job is CGC1542451, which you can read on the ', {
        t: 'DBPR record',
        href: DBPR
      }, '. The Florida Building Code edition is the one in force on the permit-application date. The 9th Edition (2026) has been in effect since Dec 31, 2026. That date is on the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, ' site and in ', {
        t: 'section 553.73',
        href: S553
      }, '.']
    }, {
      p: "An association in Lakewood Ranch, a tower in downtown Tampa, or a condo on the Pinellas coast can add an alteration form and a shutoff that the city permit does not include."
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a price for a bathtub replacement',
  quoteText: 'Tell us the city and whether the tub is staying in the same alcove. We open the question of the drain, the valve, and the wall, and we send a line-item proposal that names the shape, the material, and whether any piping has to move.',
  cta: 'Request a bathroom estimate',
  faqs: [{
    q: 'How much does bathtub replacement cost in Tampa Bay?',
    a: "The local price is the written proposal after the alcove, the drain, and the wall are seen."
  }, {
    q: 'Can you replace a bathtub without demolishing the walls?',
    a: "Sometimes the end walls can stay if the new tub is the same length, the flange still tucks behind a sound surround, and the drain does not move. We still open enough of the surround to see the studs and the apron."
  }, {
    q: 'What is the difference between an alcove tub and a freestanding tub?',
    a: "An alcove tub sits between three walls and uses the drain at the end of that opening. A freestanding tub sits on the floor and needs the drain and usually the faucet where the new shell sits."
  }, {
    q: 'What is a drop-in tub?',
    a: "A tub set into a deck, with the rim supported by that deck. The deck needs a way to reach the trap later, and the joint at the rim has to stay dry."
  }, {
    q: 'Should I choose acrylic, cast iron, or enameled steel?',
    a: "Acrylic is lighter and needs the support the maker prints. Cast iron is quiet and heavy, and it is a candidate for refinishing only when the iron is sound."
  }, {
    q: 'Is refinishing cheaper than replacing the tub?',
    a: "When the shell and the drain are sound and the complaint is the color, refinishing is the smaller scope. When the iron is cracked, the flange is rusted out, or the wall behind the surround is wet, refinishing paints over the failure."
  }, {
    q: 'Who moves the drain and the valve?',
    a: "A licensed plumbing specialty trade partner. Brothers Remodelers coordinates the bathroom under CGC1542451 and does not perform plumbing under that general contractor license."
  }, {
    q: 'Does Tampa inspect a new bathtub?',
    a: "The City of Tampa residential inspection list includes a tub set inspection. The tub is in place, the drain is connected, and the fixture is filled to overflow before the walls are covered."
  }, {
    q: 'Do I need a permit to replace a bathtub?',
    a: "Altering the building needs a permit under Florida Statutes section 553.79. A new drain, a moved valve, or a rebuilt wet wall is that kind of work."
  }, {
    q: 'What if the wall behind the tub is moldy?',
    a: "The surround comes off and the stained or soft material is in the scope before a new tub is set against it. A slow flange leak in a humid Florida bath can wet the plate without ever dripping into the hall."
  }, {
    q: 'Can you replace a tub in a condo?',
    a: "Often, when the association allows the fixture and gives a shutoff window for the stack. Upper floors also have to accept the weight and the path of the new shell."
  }, {
    q: 'Will a new tub match a curbless shower later?',
    a: "A tub and a curbless shower are different floors. If you might remove the tub in a few years, say so now."
  }, {
    q: 'How long does a bathtub replacement take?',
    a: "A same-place alcove with a dry wall is a short sequence: demo, set, inspection, surround. A drain move, a wet wall, a freestanding tub, or an association shutoff changes the calendar. We write the days after the visit."
  }, {
    q: 'Does the Florida Building Code edition change the tub?',
    a: "The edition in force on the permit-application date is the one that applies. The 9th Edition (2026) has been in effect since Dec 31, 2026. A tub set in a house is still a plumbing and waterproofing job under whichever edition the application date selects."
  }, {
    q: 'What warranty covers the new tub?',
    a: "Two years on workmanship under CGC1542451. The tub shell carries the manufacturer warranty we hand you at closeout. Financing on a larger bathroom, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval."
  }],
  related: [{
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling/'
  }, {
    label: 'Curbless and roll-in showers',
    to: '/services/bathroom-remodeling/curbless-roll-in-showers/'
  }, {
    label: 'Walk-in tub cost',
    to: '/guides/walk-in-tub-cost-florida/'
  }, {
    label: 'Walk-in tubs',
    to: '/services/bathroom-remodeling/walk-in-tubs/'
  }, {
    label: 'Tub to shower conversion',
    to: '/services/bathroom-remodeling/tub-to-shower-conversion/'
  }, {
    label: 'Bathroom remodel cost',
    to: '/guides/bathroom-remodel-cost/'
  }]
};
