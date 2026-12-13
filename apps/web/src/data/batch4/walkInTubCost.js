import { CVV, DATE, DBPR, FBC, HILLS, MANATEE, PASCO, PINELLAS, S553, S553_79, SARASOTA_CITY, SARASOTA_CO, TAMPA, TAMPA_INSPECT, byline } from './sources.js';
const sources = [{
  href: CVV,
  label: '2025 Cost vs. Value Report, Sarasota market, Journal of Light Construction'
}, {
  href: TAMPA_INSPECT,
  label: 'City of Tampa residential inspection list, tub set and plumbing rough-in'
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
}];
export const walkInTubCostPage = {
  path: '/guides/walk-in-tub-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Walk-In Tub Cost in Florida: Installed Prices for Tampa Bay & Sarasota Homes',
  metaTitle: 'Walk-In Tub Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Walk-in tub cost drivers in Tampa Bay and Sarasota versus a curbless shower: fill, drain, and power. The on-site visit sets the scope.',
  serviceType: 'Walk-in tub',
  serviceName: 'Bathroom Remodeling',
  defaultCity: 'Hillsborough County',
  image: '/images/bathroom.webp',
  imageAlt: 'Bathroom with a bathtub and a glass shower side by side',
  photo: '/images/walk-in-shower.webp',
  photoAlt: 'Walk-in shower with a seat, the bathing option that is not a tub',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Walk-in tub cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does a walk-in tub cost in Tampa Bay and Sarasota?',
  answer: "The 2025 Cost vs. Value Sarasota market prices a midrange bath that still includes a standard tub at $26,113 and a universal-design bath that removes the tub for a curbless shower at $41,630. A walk-in tub is neither project. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '$41,630',
    label: '2025 Sarasota universal-design bathroom job cost, a whole room, not a tub'
  }, {
    num: '56.2%',
    label: 'Cost recouped on that Sarasota universal-design bathroom, a whole room'
  }, {
    num: 'Door last',
    label: 'The watertight door opens after the well has drained, not before'
  }, {
    num: 'Written bid',
    label: 'The only installed price. A catalog tub is not this job'
  }],
  sections: [{
    h2: 'A walk-in tub and a curbless shower are different baths',
    blocks: [{
      p: "The search is often “walk-in,” and the household means “I do not want to climb. ” A walk-in tub and a curbless shower both lower the step."
    }, {
      table: {
        caption: 'Walk-in tub versus a curbless roll-in shower in a Tampa Bay or Sarasota bath',
        columns: ['Choice', 'How you bathe', 'What the house has to provide', 'When it is the wrong tool'],
        rows: [['Walk-in tub', 'Sit in a filled well. Open the door only after it drains', 'A drain that empties the well, hot water for the fill, a path for the shell', 'Someone who will not wait to get out, or a water heater that cannot refill'], ['Curbless shower', 'Stand or sit and rinse. Water leaves while you bathe', 'A floor that can slope to a linear drain, and waterproofing that turns up the walls', 'A slab that cannot be recessed and a household that refuses a low curb'], ['Standard alcove tub', 'Climb the rim', 'The opening you already have', 'A person who cannot make that climb. That is a different page'], ['Tub with jets', 'The walk-in shell plus a pump', 'A dedicated GFCI circuit, and a service panel that has room', 'A panel that is already full, unless the electrical scope is in the price']]
      }
    }, {
      p: ['The fixture, the door, and the grab-bar blocking are the ', {
        t: 'walk-in tub',
        to: '/services/bathroom-remodeling/walk-in-tubs/'
      }, ' service. This guide does not reuse that page’s title. A zero-threshold shower, including the slab recess, is the ', {
        t: 'curbless and roll-in shower',
        to: '/services/bathroom-remodeling/curbless-roll-in-showers/'
      }, ' page. Keeping a conventional tub and only changing the shell is ', {
        t: 'bathtub replacement',
        to: '/services/bathroom-remodeling/bathtub-replacement/'
      }, '. If the person can shower and the floor can take a slope, we will say the shower is the simpler daily bath. You will see both scopes. A soaking well is a choice, not a default for every aging-in-place remodel.']
    }, {
      p: "The wait is the part catalogs skip. The door seals while the tub is full."
    }, {
      figure: {
        src: '/images/project-bath.webp',
        alt: 'Soaking tub without a side door, in a finished bathroom',
        caption: 'A soaking tub you climb into is not a walk-in tub. The door, the drain time, and the path into the room are the difference.'
      }
    }]
  }, {
    h2: 'The drain, the slab, and the tub set inspection',
    blocks: [{
      p: ["City of Tampa’s residential inspection list includes a tub set inspection for one- and two-family houses. The tub is in place, the drain is connected, and the fixture is filled to overflow before the walls are covered.", {
        t: 'city inspection list',
        href: TAMPA_INSPECT
      }, "A walk-in tub in the City of Tampa is still a tub on that list. Hillsborough County outside the city, and Pinellas, Pasco, Manatee, and Sarasota, use their own lists."]
    }, {
      p: "On a slab, the existing tub drain is a pipe in the concrete. A walk-in shell often wants that drain in a slightly different place, or it wants a larger waste."
    }, {
      p: ['Altering the piping is a permit under Florida Statutes section 553.79. The statute is ', {
        t: 'section 553.79',
        href: S553_79
      }, "A licensed plumbing specialty trade partner pulls the plumbing scope. Brothers Remodelers coordinates the bathroom under CGC1542451 and does not perform that piping under the general contractor number."]
    }]
  }, {
    h2: 'Jets, heaters, and a circuit that is not the bathroom lights',
    blocks: [{
      p: "A plain soaker with a door is a plumbing fixture. A model with a pump, jets, or an inline heater is also an appliance."
    }, {
      p: "The electrical permit is separate from the plumbing permit in the jurisdictions that split them, and it is the same building permit in the ones that do not. Either way the inspector has to see the device."
    }, {
      p: "A heated seat or a whirlpool that the household will not use is money. We ask."
    }]
  }, {
    h2: 'The doorway, the turn, and what resale figures actually measure',
    blocks: [{
      p: "The shell arrives whole. Tempered soaking wells do not fold."
    }, {
      p: ["Inside the room, the door of the tub swings or slides into a clear spot. It cannot hit the toilet, the vanity, or a grab bar.", {
        t: 'bathroom remodeling',
        to: '/services/bathroom-remodeling/'
      }, ' page.']
    }, {
      p: ["Resale is the question people attach to a specialty tub. The 2025 Cost vs. Value Report, Sarasota market, lists a universal-design bathroom at a job cost of $41,630 and a resale value of $23,387, which the report shows as 56.2 percent of the cost recouped.", {
        t: 'Sarasota Cost vs. Value',
        href: CVV
      }, "A walk-in tub is not that universal-design row. That row is not a promise that a door on a tub returns 56 percent at sale in Riverview or Sarasota.", {
        t: 'bathroom remodel cost',
        to: '/guides/bathroom-remodel-cost/'
      }, ' page.']
    }, {
      cards: [{
        tag: 'Path',
        name: 'Measure before you order',
        fact: "Every door and turn from the truck to the alcove.",
        note: ""
      }, {
        tag: 'Fill',
        name: 'Heater capacity',
        fact: "A deep well can outrun a small tank.",
        note: "The water heater guide is where that equipment is chosen."
      }, {
        tag: 'Drain',
        name: 'Door opens last',
        fact: "The well empties before the seal releases.",
        note: "A slow waste is a plumbing line, not a surprise."
      }, {
        tag: 'Power',
        name: 'GFCI for a pump',
        fact: "A dedicated circuit when the shell has a pump or a heater.",
        note: "A full panel is its own scope."
      }]
    }]
  }, {
    h2: 'Associations, financing, and the edition of the code',
    blocks: [{
      p: "Fifty-five-and-over communities in Sun City Center and parts of Lakewood Ranch often ask for this fixture, and they also have alteration rules the city permit does not replace. A color, a skirt, or a shutoff window can be theirs to approve."
    }, {
      p: ['Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. We do not describe the tub as a medical device, and we do not bill an insurer for it. The license on the coordination is CGC1542451, on the ', {
        t: 'DBPR record',
        href: DBPR
      }, '. The Florida Building Code edition is the one in force on the permit-application date. The 9th Edition (2026) has been in effect since Dec 31, 2026, which the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, ' and ', {
        t: 'section 553.73',
        href: S553
      }, ' both set out. A tub set is still plumbing, and electrical when there is a pump, under whichever edition that application date selects.']
    }, {
      p: "The schedule we write after the visit includes the order lead time, the shutoff, the inspection before the walls close, and the day the door can be used. The catalog “installed in a day” line leaves out the permit and the path. Our proposal does not."
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a walk-in tub price',
  quoteText: 'Tell us the city and whether you are comparing a tub to a curbless shower. We measure the alcove and the door path, look at the water heater, and send a line-item proposal that names the shell, the drain, and any new circuit.',
  cta: 'Request a bathroom estimate',
  faqs: [{
    q: 'How much does a walk-in tub cost installed in Florida?',
    a: "The installed price is the written proposal after the alcove, the door path, and the water heater are seen."
  }, {
    q: 'Is a walk-in tub cheaper than a curbless shower?',
    a: "Not as a rule. A tub can avoid cutting a slab for a linear drain, and it can add a pump circuit and a deep-fill heater the shower would not need."
  }, {
    q: 'Why can’t I open the door while the tub is full?',
    a: "The door is a seal. It holds the water in."
  }, {
    q: 'Will my water heater fill a walk-in tub?',
    a: "Maybe. A deep well can take more stored hot water than a standard alcove bath, and a second bath before the tank recovers can run cool."
  }, {
    q: 'Does a walk-in tub need its own circuit?',
    a: "A soaker with no pump is a plumbing fixture. A shell with a pump, jets, or an inline heater gets a dedicated circuit on a GFCI device, on the nameplate amperage, run by a licensed electrical specialty trade partner."
  }, {
    q: 'Who does the plumbing and the electrical?',
    a: "A licensed plumbing specialty trade partner does the drain, the valve, and any water heater change. A licensed electrical specialty trade partner does the circuit."
  }, {
    q: 'Do I need a permit?',
    a: "Connecting a new drain and valve alters the building. Section 553.79 is the permit statute."
  }, {
    q: 'Can the tub fit through my doors?',
    a: "We measure the path before we order: garage or front door, hall, bedroom, and the bath door, including the turns. A shell that cannot pass is a different model or a jamb that comes off for the delivery, written first."
  }, {
    q: 'Can you install one in a condo or a 55-and-over community?',
    a: "Often on the ground floor, when the association approves the alteration and the shutoff. Upper floors also have to accept the weight and the path."
  }, {
    q: 'Does a walk-in tub raise the home’s resale value?',
    a: "The 2025 Cost vs. Value Report shows the Sarasota universal-design bathroom, a whole defined room, at a $41,630 job cost and a $23,387 resale value, 56.2 percent recouped."
  }, {
    q: 'Will insurance or a medical plan pay for the tub?',
    a: "The proposal is a bathroom price. Financing, if you want it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Those are lenders, not an insurance claim."
  }, {
    q: 'How is this different from replacing a regular bathtub?',
    a: "A regular replacement can keep the same drain and the same alcove. A walk-in shell adds a door, a seat, a drain-before-you-exit sequence, a path wide enough for the crate, and often a pump circuit."
  }, {
    q: 'What if a shower would be easier to live with?',
    a: "We will say that. A curbless shower with a seat lets you bathe without waiting for a well to drain, when the floor can take the slope. Some people still want to soak. You will see both proposals."
  }, {
    q: 'How long does installation take?',
    a: "The lead time is often the shell, then the permit, the shutoff, and the inspection before the surround closes. A pump and a panel change add electrical days. We write the calendar after the measure."
  }, {
    q: 'What warranty covers a walk-in tub?',
    a: "Two years on workmanship under CGC1542451. The shell, the door seal, and the pump follow the manufacturer warranties in the closeout. A seal is a wearing part. That is not how the fixture works."
  }],
  related: [{
    label: 'Walk-in tubs',
    to: '/services/bathroom-remodeling/walk-in-tubs/'
  }, {
    label: 'Curbless and roll-in showers',
    to: '/services/bathroom-remodeling/curbless-roll-in-showers/'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling/'
  }, {
    label: 'Bathtub replacement',
    to: '/services/bathroom-remodeling/bathtub-replacement/'
  }, {
    label: 'Water heater replacement cost',
    to: '/guides/water-heater-replacement-cost-florida/'
  }, {
    label: 'Bathroom remodel cost',
    to: '/guides/bathroom-remodel-cost/'
  }]
};
