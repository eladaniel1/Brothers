import { BSC_SLAB, BSC_WATER, DATE, DBPR, FBC, HILLS, MANATEE, PASCO, PINELLAS, S553, SARASOTA_CITY, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
  href: BSC_WATER,
  label: 'Building Science Corporation, slab moisture tests including ASTM F1869 and ASTM F2170'
}, {
  href: BSC_SLAB,
  label: 'Building Science Corporation, BSI-003, concrete floor problems'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: S553,
  label: 'Florida Statutes section 553.73, code edition by permit-application date'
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
  href: "https://www.jlconline.com/products-tools/epoxy-garage-floor-coating_o/",
  label: "Journal of Light Construction, Quikrete epoxy garage floor kit, April 14, 2014"
}, {
  href: "https://www.jlconline.com/products-tools/interior/glossy-concrete-epoxy_o/",
  label: "Journal of Light Construction, DaiHard epoxy kit, October 12, 2022"
}];
export const epoxyCostPage = {
  path: '/guides/epoxy-garage-floor-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Epoxy Garage Floor Cost in Florida: Prices for Tampa Bay & Sarasota Garages',
  metaTitle: 'Epoxy Garage Floor Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Epoxy versus polyaspartic garage floor cost drivers on Tampa Bay slabs: moisture, grinding, and hot tires. The proposal is the price.',
  serviceType: 'Garage floor coating',
  serviceName: 'Epoxy Garage Floors',
  defaultCity: 'Hillsborough County',
  image: '/images/epoxy-garage.webp',
  imageAlt: 'Residential garage interior with a concrete slab',
  photo: '/images/concrete-texture.webp',
  photoAlt: 'Close view of a cured concrete surface',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Epoxy garage floor cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does an epoxy garage floor cost in Tampa Bay and Sarasota?',
  answer: "Journal of Light Construction reported a one-car Quikrete epoxy kit at about 28 cents a square foot on April 14, 2014, and a 250-square-foot DaiHard kit retailing for under $130 on October 12, 2022. Those are shelf kits, not an installed Tampa Bay floor. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: 'F2170',
    label: 'In-slab relative humidity test Building Science names for concrete moisture'
  }, {
    num: 'F1869',
    label: 'Calcium-chloride vapor test, which the same article calls erratic'
  }, {
    num: '100% solids',
    label: 'A product-sheet claim we require in writing, not a slogan on a kit'
  }, {
    num: 'Written bid',
    label: 'The only local price. This page does not invent a square-foot rate'
  }],
  sections: [{
    h2: 'Polyaspartic, 100-percent-solids epoxy, and a box kit',
    blocks: [{
      p: "Three products get called “epoxy” in a garage. Only one of them is a 100-percent-solids epoxy."
    }, {
      table: {
        caption: 'Garage floor coatings compared for Florida slabs',
        columns: ['System', 'What the film is', 'What it asks of the slab', 'Where it struggles in these garages'],
        rows: [['100-percent-solids epoxy', 'A high-build resin the data sheet says has little or no carrier to evaporate', 'A clean, profiled surface and a moisture number the sheet accepts', 'A long cure in a closed garage, and ambering if the resin is left in direct sun'], ['Polyaspartic', 'A faster aliphatic chemistry, often used as the body or as the topcoat', 'The same profile, plus a crew that can place it before it sets', 'A short working time on a hot slab. Rushing it shows as roller marks'], ['Epoxy body, polyaspartic top', 'Build from the epoxy, sunlight resistance from the topcoat', 'Two products that the sheets say can be stacked', 'A topcoat applied before the body is ready, which wrinkles'], ['DIY kit', 'Whatever solids the can lists, often a thin film', 'The same moisture truth, which the can may mention in small type', 'Hot-tire pickup and peeling where the etch never opened the paste']]
      }
    }, {
      p: "A 100-percent-solids claim is a line on a technical data sheet, not a word on a store display. We attach the sheet to the proposal."
    }, {
      p: "Polyaspartic is the resin people choose when the car has to be back in the garage sooner, and when the door faces west and the afternoon sun sits on the floor. Many epoxy resins amber under ultraviolet light."
    }, {
      p: ['The coating work itself is ', {
        t: 'epoxy garage floors',
        to: '/services/epoxy-flooring/'
      }, '. Interior floors, tile, and plank are ', {
        t: 'flooring',
        to: '/services/flooring/'
      }, '. A garage coating is not luxury vinyl, and it is not a kitchen tile. If the concrete itself is cracked, settled, or heaved, read ', {
        t: 'concrete and foundations',
        to: '/services/concrete-foundations/'
      }, ' before you price a decorative film over a slab that is still moving.']
    }]
  }, {
    h2: 'Moisture vapor, and why a pretty floor peels',
    blocks: [{
      p: ["Concrete holds water from the day it is cast, and a slab on grade can keep taking vapor from the ground. Building Science Corporation’s article on reading a house for water walks through the two tests finish-floor people argue about.", {
        t: 'water in the house',
        href: BSC_WATER
      }, '.']
    }, {
      p: ['The same organization, in BSI-003, explains why a plastic sheet under a slab is there: to stop vapor rising from the soil into the concrete. When that sheet is missing, punctured, or the sand above it is wet, the slab is a wick. The insight is ', {
        t: 'BSI-003',
        href: BSC_SLAB
      }, "A garage in a 1970s house in Clearwater or a 1990s slab in Wesley Chapel may or may not have that sheet. We test."]
    }, {
      p: "A test on a Tuesday does not describe July. The Building Science article says these tests are a reading at the time they are taken, not a forecast."
    }, {
      figure: {
        src: '/images/garage-section.webp',
        alt: 'House with a garage door and a concrete driveway',
        // TODO: swap for CompanyCam job photo
        caption: 'The sunny garage door is where ultraviolet light and a hot tire meet the slab inside. This photo shows the outside of that kind of garage, not a finished coating.'
      }
    }]
  }, {
    h2: 'Diamond grinding versus an acid etch',
    blocks: [{
      p: "A coating sticks to a profile, a texture you can feel, not to a slick paste left by a power trowel. Florida garage slabs are often that slick."
    }, {
      p: "Diamond grinding cuts a profile the data sheet can name, usually as a concrete surface profile number. It also removes the tire shine, the old sealer, and the loose cream that acid would have polished."
    }, {
      p: "Cracks and spalls are not hidden by flake. A moving crack will telegraph."
    }, {
      cards: [{
        tag: 'Grind',
        name: 'Profile the sheet names',
        fact: "Diamonds open a hard-troweled Florida slab.",
        note: "Dust control is part of the line, not an extra we invent later."
      }, {
        tag: 'Etch',
        name: 'Only if the sheet allows it',
        fact: "Acid on a sealed or tight slab often does not open the paste.",
        note: "A kit instruction is not a pass on a slab the resin maker rejects."
      }, {
        tag: 'Patch',
        name: 'Spalls before flake',
        fact: "Flake does not rebuild a broken edge at the door track.",
        note: "A moving crack is honored, not buried."
      }, {
        tag: 'Test',
        name: 'Moisture before resin',
        fact: "F2170 or the method the sheet requires.",
        note: "Over the limit means a different primer, or no coat."
      }]
    }]
  }, {
    h2: 'Hot-tire pickup, UV, and the door that faces the sun',
    blocks: [{
      p: "A car that just drove across a Tampa summer brings a hot tire onto the film. Some films soften enough that the tire’s plasticizers print into them or lift them."
    }, {
      p: "Ultraviolet light is the other Florida test. A garage door that stays open, a west wall of glass block, or a carport that is really a coated slab in the sun will amber many epoxy resins."
    }, {
      p: "Flake and quartz are texture, not waterproofing. They hide a small roller mark and they add grip when the topcoat is specified for a wet shoe."
    }, {
      figure: {
        src: '/images/garage-palms.webp',
        alt: 'Garage of a house with palms nearby',
        caption: 'A garage that stays open in the afternoon is the one where an epoxy resin can amber.'
      }
    }]
  }, {
    h2: 'What a fair coating quote includes',
    blocks: [{
      p: "Compare these lines, not a single square-foot brag. The measured area, including the stem walls if the coat turns up them."
    }, {
      p: ['A coating is usually not a building-permit project by itself. If we are also cutting the slab, adding a drain, or changing the door, the permit question changes. The door, including a wind-rated replacement, is the ', {
        t: 'garage door replacement cost',
        to: '/guides/garage-door-replacement-cost-florida/'
      }, ' guide and the garage-door service, not a line to hide in the floor. The approach outside the door is the ', {
        t: 'driveway cost',
        to: '/guides/driveway-cost-florida/'
      }, ' guide. We do not coat the public sidewalk.']
    }, {
      p: ["An association in Lakewood Ranch or a condominium garage in St. Petersburg can restrict color, odor during cure, and the hours a grinder may run. We read that rule before we book the machine.", {
        t: 'DBPR record',
        href: DBPR
      }, '. When a permit is actually required, the Florida Building Code edition is the one in force on the application date. The 9th Edition (2026) has been in effect since Dec 31, 2026, on the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, ' calendar and in ', {
        t: 'section 553.73',
        href: S553
      }, '. A coating-only day often never opens that question. We do not invent a code edition to decorate a data sheet.']
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a garage floor coating price',
  quoteText: 'Tell us the city and how many bays. We look at the slab, test moisture, and send a line-item proposal that names the prep, the resin, and when a car can return.',
  cta: 'Request a garage floor estimate',
  faqs: [{
    q: 'How much does an epoxy garage floor cost in Florida?',
    a: "The local price is the written proposal after the slab is measured and the moisture is tested. Area, grinding, patches, a 100-percent-solids body, flake or a solid color, and a polyaspartic topcoat are the lines."
  }, {
    q: 'Is polyaspartic better than epoxy?',
    a: "It is different. A 100-percent-solids epoxy builds film and can amber in direct sun if it is the resin that ambers."
  }, {
    q: 'What does 100 percent solids mean?',
    a: "The data sheet says the resin you spread is the film you keep, without a large share of water or solvent leaving as it cures. A kit that will not state solids is not described as a high-build floor."
  }, {
    q: 'Can I use a DIY epoxy kit on a Florida slab?',
    a: "You can buy one. The slab still has to be dry enough and profiled enough for whatever is in the can."
  }, {
    q: 'What is ASTM F2170?',
    a: "It is the in-slab relative-humidity test Building Science Corporation describes: a hole into the concrete and a reading of the humidity inside, not just at the surface."
  }, {
    q: 'Why do epoxy floors peel in Florida?',
    a: "Moisture moving out of the slab, a surface that was never profiled, or a film that was too thin for hot tires. Grinding and a moisture test are how those three are faced before the resin goes down."
  }, {
    q: 'Is acid etching enough prep?',
    a: "Only when the product sheet allows it and the slab actually opens. Power-troweled and previously sealed garage slabs in these counties often do not."
  }, {
    q: 'What is hot-tire pickup?',
    a: "A hot tire softening or lifting a film that is thin, uncured, or not rated for that contact. It shows up as a print or a peeled patch where the car parks. We specify a system whose sheet addresses it."
  }, {
    q: 'Will the floor turn yellow in the sun?',
    a: "Many epoxy resins amber where ultraviolet light sits on them, which in these garages is the slab in front of an open door. An aliphatic or polyaspartic topcoat is the usual way the color stays."
  }, {
    q: 'How long before I can park on it?',
    a: "The data sheet and the season set it, and the proposal writes the hours for foot traffic and the hours for a car. A polyaspartic system is often sooner than a heavy epoxy. August heat changes the working time and the cure."
  }, {
    q: 'Do flakes make the floor less slippery?',
    a: "Flake and the topcoat together can add texture. The topcoat sheet is what says so."
  }, {
    q: 'Does a garage floor coating need a permit?',
    a: "A coating on an existing slab, with no plumbing, no electrical, and no structural cut, is often outside the building permit. Cutting the slab, adding a drain, or replacing the door can pull a permit in."
  }, {
    q: 'Can you coat a cracked or settled slab?',
    a: "Stable cracks can be filled. A crack that is still moving will telegraph."
  }, {
    q: 'What about moisture from irrigation or a bad gutter?',
    a: "A test can fail because water is still being added at the edge of the slab. A gutter that dumps on the stem wall, or a sprinkler aimed at the garage, will keep feeding a slab that a coating cannot hold."
  }, {
    q: 'What warranty covers the coating?',
    a: "Two years on workmanship under CGC1542451. The resin maker’s warranty is the one on the data sheet we hand you, and it assumes the prep and the moisture limits on that sheet."
  }],
  related: [{
    label: 'Epoxy garage floors',
    to: '/services/epoxy-flooring/'
  }, {
    label: 'Flooring',
    to: '/services/flooring/'
  }, {
    label: 'Concrete and foundations',
    to: '/services/concrete-foundations/'
  }, {
    label: 'Driveway cost',
    to: '/guides/driveway-cost-florida/'
  }, {
    label: 'Garage door replacement cost',
    to: '/guides/garage-door-replacement-cost-florida/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }]
};
