import { DATE, DBPR, DOE_GUIDE, DOE_TANKLESS, ESTAR_UEF, FBC, FBC_REPORT, ICC_WH, PINELLAS, S553, SARASOTA_CITY, TAMPA, USGS_SPRING, byline } from './sources.js';
const sources = [{
  href: DOE_GUIDE,
  label: 'U.S. Department of Energy, Building America measure guideline, Transitioning to a Tankless Water Heater (September 2012)'
}, {
  href: DOE_TANKLESS,
  label: 'U.S. Department of Energy, Building America: Tankless Gas Water Heater Performance'
}, {
  href: ESTAR_UEF,
  label: 'ENERGY STAR, What is Uniform Energy Factor and why does it matter (April 29, 2024)'
}, {
  href: USGS_SPRING,
  label: 'U.S. Geological Survey, Floridan aquifer discharge temperatures on the Florida Gulf Coast'
}, {
  href: ICC_WH,
  label: '2026 Florida Building Code, Residential, Ninth Edition, Chapter 28, Water Heaters'
}, {
  href: S553,
  label: 'Florida Statutes § 553.73, Florida Building Code adoption'
}, {
  href: FBC_REPORT,
  label: 'Florida Building Commission annual report, FY 2025–2026'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: DBPR,
  label: 'Florida DBPR license detail for CGC1542451'
}];
export const tanklessPage = {
  path: '/guides/tankless-water-heater-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Tankless Water Heater Cost in Florida: Installed Prices for Tampa Bay & Sarasota',
  metaTitle: 'Tankless Water Heater Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Tankless water heater cost in Tampa Bay and Sarasota: gas versus electric, warm inlet water, gas-line or panel work, and permits. The bid is written. CGC1542451.',
  serviceType: 'Tankless water heater installation',
  serviceName: 'Plumbing',
  defaultCity: 'Hillsborough County',
  image: '/images/plumbing-valve.webp',
  imageAlt: 'Hands turning a brass plumbing valve beside a water heater tank and supply piping',
  photo: '/images/odessa-house.webp',
  photoAlt: 'One-story Florida stucco house with a palm, pines, and an attached garage',
  crumbs: [{
    label: 'Plumbing',
    to: '/services/plumbing'
  }, {
    label: 'Tankless water heater cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does a tankless water heater cost installed in Tampa Bay?',
  answer: "A September 2012 Department of Energy Building America guideline put new-construction initial cost at $1,160 for a conventional gas tankless heater and $1,760 for a condensing gas unit. Those are national industry averages for the equipment, not a Tampa Bay install. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: '0.82–0.94',
    label: 'Gas tankless energy factor in a 2012 DOE guide, not a 2026 bid'
  }, {
    num: 'About 12%',
    label: 'Upper end of electric tankless energy savings vs an electric tank, same 2012 guide'
  }, {
    num: '70–72°F',
    label: 'Floridan aquifer discharge on the Gulf Coast north of Tampa Bay, USGS'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor coordinating the permit'
  }],
  sections: [{
    h2: 'What you are buying when you say tankless',
    blocks: [{
      p: "A tankless water heater, also called a demand heater, starts when flow opens and stops when the tap closes. There is no 40- or 50-gallon tank standing in the garage."
    }, {
      p: ["The U.S. Department of Energy Building America program published a measure guideline in September 2012 on moving from a tank to a tankless heater. In that new-construction comparison, tankless equipment was modeled at about one and a half to two times the initial cost of a tank heater.", {
        t: 'Transitioning to a Tankless Water Heater',
        href: DOE_GUIDE
      }, '.']
    }, {
      p: ['This page is only the tankless question. Choosing among a tank, a heat-pump tank, and a tankless unit is the ', {
        t: 'water heater replacement cost guide',
        to: '/guides/water-heater-replacement-cost-florida/'
      }, '. The plumbing service that coordinates the work is ', {
        t: 'plumbing',
        to: '/services/plumbing/'
      }, '.']
    }, {
      figure: {
        src: '/images/stock/water-heater-laundry.webp',
        alt: 'White storage water heater standing beside a washing machine in a laundry closet',
        width: 1600,
        height: 960,
        // TODO: swap for CompanyCam job photo
        caption: 'A storage tank in a laundry closet. A tankless unit does not look like this and does not store 40 gallons. Photo: Alex Tyson / Pexels.'
      }
    }]
  }, {
    h2: 'Gas tankless versus electric tankless on the Gulf Coast',
    blocks: [{
      p: ["The 2012 DOE guideline separates the fuels. Gas-fired tankless units in that write-up typically showed an energy factor of about 0.82 to 0.94, against about 0.57 to 0.70 for common gas tanks of that era.", {
        t: 'What uniform energy factor means',
        href: ESTAR_UEF
      }, '.']
    }, {
      table: {
        caption: 'Gas versus electric tankless for a Tampa Bay or Sarasota house',
        columns: ['Question', 'Gas tankless', 'Electric tankless'],
        rows: [['What the 2012 DOE guide emphasized', 'Larger operating-cost gap versus a gas tank', 'Smaller gap versus an electric tank, about 12 percent at the top of that guide'], ['House-side upgrade that shows up on bids', 'Gas line size, sometimes the meter, and a vent or intake path', 'Panel space, breaker size, and often a service change'], ['Power during an outage', 'Most fan-assisted units still need a receptacle for controls, so a dark house is a cold shower unless that circuit is backed up', 'The heater is entirely electric, so it stops when the service stops'], ['Where it tends to fit', 'Houses that already have gas and a path for the vent', 'Houses with no gas, if the panel can actually feed the amperage'], ['Who installs it', 'Licensed plumbing specialty trade partner for the heater, water, and gas', 'Same plumbing partner for the water side, plus a licensed electrical specialty trade partner for the circuits']]
      }
    }, {
      p: "We do not tell you gas is always the winner. A Clearwater house with a 100-amp panel and no gas meter is a different project from a Sarasota house that already has a gas range and a gas dryer."
    }]
  }, {
    h2: 'Why warm Florida inlet water changes the math',
    blocks: [{
      p: ["A tankless unit raises incoming water by a set number of degrees. Colder inlet water means less flow at the shower temperature you want.", {
        t: 'Detection of coastal and submarine discharge on the Florida Gulf Coast',
        href: USGS_SPRING
      }, '.']
    }, {
      p: ["Warmer inlet water is why a unit that looks undersized on a northern chart can still serve a Gulf Coast house, and why copying a northern gallons-per-minute chart without the temperature rise is sloppy. It does not mean every fixture can run at once.", {
        t: 'Tankless Gas Water Heater Performance',
        href: DOE_TANKLESS
      }, '.']
    }, {
      p: "Hard water is the other local fact. Mineral scale coats the heat exchanger and the shower heads."
    }]
  }, {
    h2: 'The gas line, the panel, and the vent',
    blocks: [{
      p: "The unit on the shelf is not the job. Gas tankless heaters draw more gas at full fire than the tank they replace."
    }, {
      p: "Electric tankless heaters are the opposite problem. The water side is simple and the electric side is not."
    }, {
      p: "Combustion air and clearance come from the listing, not from a guess. A garage install has to respect the ignition-source rules that apply to that model."
    }]
  }, {
    h2: 'Permits, the 2026 code date, and who is allowed to install',
    blocks: [{
      p: ["Replacing a water heater is plumbing work. A licensed plumbing specialty trade partner pulls the plumbing permit and sets the unit.", {
        t: 'DBPR license detail',
        href: DBPR
      }, '.']
    }, {
      p: ["The Florida Building Commission annual report for fiscal year 2025–2026 states that the approved changes for the Florida Building Code, 9th Edition (2026), have been in effect since Dec 31, 2026.", {
        t: 'section 553.73',
        href: S553
      }, ', and the commission report is on ', {
        t: 'floridabuilding.org',
        href: FBC_REPORT
      }, '. The 9th Edition residential water-heater chapter, which also points installers to the fuel-gas provisions, is published by the ', {
        t: 'International Code Council',
        href: ICC_WH
      }, '.']
    }, {
      p: ['Inside the City of Tampa the building department is the city. Unincorporated Hillsborough, including much of Brandon and Riverview, is the county. St. Petersburg and Clearwater review their own city limits. Unincorporated Pinellas, including Palm Harbor, is ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, '. The City of Sarasota and Sarasota County are different desks. Start with ', {
        t: 'tampa.gov',
        href: TAMPA
      }, ' or ', {
        t: 'sarasotafl.gov',
        href: SARASOTA_CITY
      }, ' only after the parcel map says the address is inside that city.']
    }]
  }, {
    h2: 'Is a tankless heater worth it here, including hurricane season',
    blocks: [{
      p: "Worth it is an operating-cost question plus an install-cost question. If the gas line and the vent are short, the 2012 finding that operating cost can run lower is the part of the story that still matters, and the premium is mostly the unit and the labor."
    }, {
      p: "Hurricane season is the other test. A tank still holds hot water for a while after the power fails."
    }, {
      p: "Endless hot water is marketing. The unit delivers its rated flow at a temperature rise."
    }]
  }, {
    h2: 'What the proposal includes, and what it leaves out',
    blocks: [{
      p: "The proposal lists the unit, the vent material, the gas or electric changes, the permit, the haul-off of the old tank if one is coming out, and any scale treatment. It does not include a guessed utility-bill cut."
    }, {
      p: ['Workmanship is warranted for two years. The heat exchanger and parts follow the manufacturer warranty we hand you at closeout. Financing, if you use it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', {
        t: 'financing',
        to: '/financing/'
      }, '. For the tank, heat-pump, and code-pan comparison, use the ', {
        t: 'replacement cost guide',
        to: '/guides/water-heater-replacement-cost-florida/'
      }, ' and then come back here if tankless is the finalist.']
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a tankless price for this house',
  quoteText: 'Tell us gas or electric, and whether a tank is already in the garage. A plumbing specialty trade partner measures the line and the vent. You get a line-item proposal, not a carton price.',
  cta: 'Request a plumbing estimate',
  faqs: [{
    q: 'How much does a tankless water heater cost to install in Florida?',
    a: "The installed cost is the proposal after we see the gas line or the electric panel. A 2012 Department of Energy new-construction comparison put tankless equipment at about one and a half to two times a tank, with lower operating cost."
  }, {
    q: 'Is a tankless water heater worth it in Tampa Bay?',
    a: "It is worth pricing when you want to stop storing 40 or 50 gallons of hot water and the gas line or the panel can feed the unit without a second project."
  }, {
    q: 'Should I choose a gas or an electric tankless heater?',
    a: "Gas showed the larger operating-cost gap versus a tank in the 2012 DOE guideline. Electric tankless savings versus an electric tank were smaller in that guide, about 12 percent at the top."
  }, {
    q: 'Does warm Florida water make tankless work better?',
    a: "A warmer inlet means less temperature rise, so the unit can deliver more flow at shower temperature than the same unit on colder groundwater. USGS reported Floridan aquifer discharge north of Tampa Bay at 70 to 72 degrees Fahrenheit."
  }, {
    q: 'Will I need a bigger gas line?',
    a: "Often, yes. Tankless gas units fire harder than the tank they replace, and the old line may be too small at full flow."
  }, {
    q: 'Will an electric tankless heater need a new panel?',
    a: "Whole-house electric models draw a large share of the service. A full panel or a small service becomes its own line, priced by a licensed electrical specialty trade partner."
  }, {
    q: 'Do I need a permit to install a tankless water heater?',
    a: "Yes. It is plumbing work, and gas or new circuits add their own inspections. The city or the county that owns the parcel reviews it. We coordinate the filing. The plumbing specialty trade partner is the one licensed to do the piping."
  }, {
    q: 'Which Florida Building Code edition applies?',
    a: "The edition in effect on the permit application date governs that permit, under Florida Statutes section 553.73(7)(d). The 9th Edition (2026) has been in effect since Dec 31, 2026."
  }, {
    q: 'How long does a tankless installation take?',
    a: "A straight swap with a usable gas line and vent is a shorter day than a line that has to be upsized across the house. We write the schedule after the measure."
  }, {
    q: 'Who is allowed to install a tankless water heater in Florida?',
    a: "A licensed plumbing contractor. Brothers Remodelers coordinates the project under CGC1542451 and brings a licensed plumbing specialty trade partner for the heater, the water, and the gas. Electrical changes are a licensed electrical specialty trade partner."
  }, {
    q: 'Will a tankless heater run during a hurricane outage?',
    a: "Not by itself. Electric units need the service."
  }, {
    q: 'Does tankless mean I will never run out of hot water?',
    a: "It means you will not empty a stored tank. You can still outrun the unit if too many fixtures open at once, or if scale has cut the flow. Sizing is gallons per minute at the temperature rise your inlet water requires."
  }, {
    q: 'How long does a tankless water heater last?',
    a: "The 2012 DOE guideline said tankless heaters were generally considered to last up to about 20 years, with the usual caveat that water quality and maintenance change that. Scale maintenance is part of keeping a manufacturer warranty."
  }, {
    q: 'Are the Department of Energy dollar figures my quote?',
    a: "The useful part of that study is the ratio and the fuel split. Your quote is a line-item proposal for this address."
  }, {
    q: 'Can I finance a tankless water heater?',
    a: "Yes, through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. Financing does not change the gas-line scope. The proposal is still the price."
  }],
  related: [{
    label: 'Water heater replacement cost',
    to: '/guides/water-heater-replacement-cost-florida/'
  }, {
    label: 'Plumbing',
    to: '/services/plumbing/'
  }, {
    label: 'Plumbing in Tampa',
    to: '/services/plumbing/tampa/'
  }, {
    label: 'Electrical',
    to: '/services/electrical/'
  }, {
    label: 'Financing',
    to: '/financing/'
  }, {
    label: 'Remodeling permits',
    to: '/guides/remodeling-permits-tampa-bay-sarasota/'
  }]
};
