import { ACCESS, BRADENTON, CLEARWATER, DATE, DBPR, FBC, GLASS_IMPACT, GLASS_WET, HILLS, LARGO, MANATEE, PASCO, PINELLAS, S553, S553_79, SARASOTA_CITY, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
  href: GLASS_WET,
  label: '2023 Florida Building Code, Residential, R308.4.5, glazing and wet surfaces'
}, {
  href: GLASS_IMPACT,
  label: '2023 Florida Building Code, Building, Chapter 24, glass and glazing'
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
  href: ACCESS,
  label: 'U.S. Access Board, bathing rooms guide'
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
  href: CLEARWATER,
  label: 'City of Clearwater'
}, {
  href: LARGO,
  label: 'City of Largo'
}, {
  href: BRADENTON,
  label: 'City of Bradenton'
}];
export const showerDoorPage = {
  path: '/services/bathroom-remodeling/shower-door-installation/',
  kind: 'service',
  date: DATE,
  h1: 'Shower Door Installation in Tampa Bay & Sarasota: Frameless & Semi-Frameless',
  metaTitle: 'Shower Door Installation in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Frameless, semi-frameless, and bypass shower doors in Tampa Bay and Sarasota. Tempered safety glass, coatings, and curb details. CGC1542451.',
  serviceType: 'Shower door installation',
  serviceName: 'Bathroom Remodeling',
  defaultCity: 'Hillsborough County',
  image: '/images/walk-in-shower.webp',
  imageAlt: 'Glass walk-in shower enclosure with a wall valve and a tiled wet wall',
  photo: '/images/project-bath.webp',
  photoAlt: 'Bathroom with a soaking tub and a glass opening toward the wet area',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling'
  }, {
    label: 'Shower door installation'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'What kind of shower door belongs on a Tampa Bay or Sarasota bath?',
  answer: "A shower door in Tampa Bay and Sarasota is tempered safety glass, templated after the tile is finished, in a frameless, semi-frameless, or bypass style. Brothers Remodelers installs the door. The curb or the curbless pan decides the bottom detail. Hinges land on blocking, so the glass is ordered only after the tile is set.",
  stats: [{
    num: '60 in',
    label: 'Height in the residential code that makes shower glazing a hazardous location'
  }, {
    num: 'Category II',
    label: 'Impact class the Building code assigns to doors and shower enclosures'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor on the project'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }],
  sections: [{
    h2: 'Frameless, semi-frameless, and bypass',
    blocks: [{
      p: "Three door families cover almost every opening we measure in these five counties. They are not style names for the same panel. The hardware path is different, the glass thickness that makes sense is different, and the way water leaves the opening is different."
    }, {
      table: {
        caption: 'Shower door types for Tampa Bay and Sarasota bathrooms',
        columns: ['Type', 'What carries the glass', 'Where it fits', 'What it asks of the wall'],
        rows: [['Frameless hinge', 'The glass itself, on hinges or a pivot, with clamps at the jamb', 'A square, plumb opening with a curb or a detailed threshold', 'Solid blocking behind the tile at every hinge and clamp'], ['Semi-frameless', 'A metal jamb, a header, or both, with glass that is still mostly open', 'An opening that is a little out of plumb, or a wider span', 'A continuous anchor line, still into framing, not into board alone'], ['Bypass', 'A top track and a bottom guide, with two panels that slide past each other', 'A tub or a shower that is too wide for one swinging door', 'A header that can carry the track, and a curb that can take the guide'], ['Fixed panel only', 'Clamps and a brace, no swinging leaf', 'A walk-in that wants a splash screen and a curtain, or no door at all', 'The same blocking rule, plus a bottom detail that does not dam the water']]
      }
    }, {
      p: "A frameless door is the one people ask for in a primary bath in south Tampa or a villa in Lakewood Ranch. The glass is the structure."
    }, {
      p: "A semi-frameless door spends a little metal to forgive a wall that a 1970s block house in Clearwater or St. Petersburg was never going to make perfectly plumb. The header can also keep a wide panel from racking."
    }]
  }, {
    h2: 'Tempered glass, the 60-inch line, and 3/8 versus 1/2',
    blocks: [{
      p: ["Residential section R308.4. 5, in the 2023 Florida Building Code, Residential, says glazing in a wall or enclosure containing or facing a shower is a hazardous location when the bottom exposed edge is less than 60 inches above any standing or walking surface.", {
        t: 'R308.4.5',
        href: GLASS_WET
      }, '.']
    }, {
      p: ["The Building volume, Chapter 24, says that where safety glazing is required it is tested to CPSC 16 CFR Part 1201 and meets Category II, unless a table says otherwise.", {
        t: 'Chapter 24, glass and glazing',
        href: GLASS_IMPACT
      }, '. Annealed glass, the ordinary window lite, is not a shower door. It breaks into long shards. Tempered glass breaks into small cubes. That difference is the point of the test.']
    }, {
      p: "The permanent mark has to stay on the pane. It identifies the maker and the standard. A sticker that the cleaner peels off is not the mark. If a panel arrives without a mark, it does not go in the opening."
    }, {
      p: "Three-eighths of an inch and one-half inch are both common tempered thicknesses for frameless hardware. The code section above does not name either one."
    }, {
      figure: {
        src: '/images/bathroom.webp',
        alt: 'Glass shower enclosure beside a separate tub in a finished bathroom',
        caption: 'Glass is templated after the tile is set, so the hinges land on blocking and the sweep meets the curb.'
      }
    }]
  }, {
    h2: 'The curb, the curbless pan, and where the water is supposed to go',
    blocks: [{
      p: ['A door is the close of a shower, not the waterproofing. The membrane, the slope, and the drain are already decided on the ', {
        t: 'walk-in shower',
        to: '/services/bathroom-remodeling/walk-in-showers/'
      }, ' page when a curb remains, and on the ', {
        t: 'curbless and roll-in shower',
        to: '/services/bathroom-remodeling/curbless-roll-in-showers/'
      }, ' page when the dam is gone. This page starts when that wet area is tiled and ready to template.']
    }, {
      p: "On a curb, the sweep or the vinyl at the bottom of the door has to meet the curb across the whole width."
    }, {
      p: "On a curbless pan the rule flips. A bottom track or a tall sweep can become the curb you just removed, and it can push water out onto the bathroom floor instead of back to the linear drain."
    }, {
      cards: [{
        tag: 'With a curb',
        name: 'Sweep on the dam',
        fact: "The bottom seal meets the curb for the full width of the opening.",
        note: "A crowned curb is measured. It is not averaged away."
      }, {
        tag: 'No curb',
        name: 'No new dam',
        fact: "The bottom detail lets water return to the linear drain.",
        note: "A track that stops the water is a curb with a different name."
      }, {
        tag: 'Tub',
        name: 'Bypass or a slider',
        fact: "The leaf has to miss the toilet and the vanity.",
        note: "The tub deck has to accept the guide without a leak at the joint."
      }, {
        tag: 'Not this',
        name: 'Glass before tile',
        fact: "Hinges land on the finished wall, not on a stud we hope is still there.",
        note: "Template day is after the tile, not before demo."
      }]
    }]
  }, {
    h2: 'Anchoring into the wall, and the plumbing that has to stay put',
    blocks: [{
      p: "A hinge pulls out of the wall every time the door opens. Cement board and thinset are not a structural anchor."
    }, {
      p: "Clamps at the bottom and braces at the top follow the same rule. A brace that lands in a niche, or on a valve plate, is in the wrong place."
    }, {
      p: ["Moving a valve or a drain is a plumbing permit. Florida Statutes section 553.79 is the permit requirement for altering a building.", {
        t: 'city',
        href: TAMPA
      }, '. Unincorporated Hillsborough, including Brandon and Riverview, uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. Many Largo addresses outside the city limits use ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, '. Clearwater uses the ', {
        t: 'city',
        href: CLEARWATER
      }, '. Wesley Chapel is ', {
        t: 'Pasco County',
        href: PASCO
      }, '. Bradenton uses the ', {
        t: 'city',
        href: BRADENTON
      }, ' when the parcel is inside the city, and ', {
        t: 'Manatee County',
        href: MANATEE
      }, ' when it is not. Sarasota splits the same way between the ', {
        t: 'city',
        href: SARASOTA_CITY
      }, ' and ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, '.']
    }]
  }, {
    h2: 'Condos, HOAs, and what the price is not',
    blocks: [{
      p: "A glass-only job in a house is often a one-day set after the template comes back from the shop. The lead time is the shop, not the screwdriver."
    }, {
      p: ['The parent bathroom service is ', {
        t: 'bathroom remodeling',
        to: '/services/bathroom-remodeling/'
      }, '. A tub that is leaving, when the new opening will get this glass, is the ', {
        t: 'tub-to-shower conversion',
        to: '/services/bathroom-remodeling/tub-to-shower-conversion/'
      }, '. Grab-bar reach and a seat, when the household is planning to age in the same room, are described by the ', {
        t: 'Access Board bathing guide',
        href: ACCESS
      }, ' as a reference. A private house is not automatically reviewed as a public bathing room. We still keep the door swing out of the seat and the bars.']
    }, {
      p: ["We do not publish a dollar per door. Width, height, thickness, coating, and whether the wall has to be opened for blocking are the lines.", {
        t: 'DBPR record',
        href: DBPR
      }, '. The Florida Building Code edition that applies is the one in force on the permit-application date. The 9th Edition (2026) has been in effect since Dec 31, 2026. That date and the application-date rule are on the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, ' site and in ', {
        t: 'section 553.73',
        href: S553
      }, '.']
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a price for a shower door',
  quoteText: 'Tell us the city and whether the shower is already tiled. We measure the opening, check the blocking, and send a line-item proposal that names the door type, the glass thickness, and whether any piping has to move.',
  cta: 'Request a bathroom estimate',
  faqs: [{
    q: 'How much does shower door installation cost in Tampa Bay?',
    a: "The local price is the written proposal after the opening is measured. Width, height, frameless versus semi-frameless versus bypass, 3/8-inch versus 1/2-inch glass, a coating, and whether the wall has to be opened for blocking are the lines that move it."
  }, {
    q: 'What is the difference between frameless and semi-frameless?',
    a: "A frameless door hangs on hinges or a pivot, and the glass is the structure."
  }, {
    q: 'When is a bypass door the right choice?',
    a: "When the opening is wide and a swinging leaf would hit the toilet, the vanity, or the door to the room. Bypass panels slide on a track."
  }, {
    q: 'Does Florida code require tempered glass in a shower door?',
    a: "Shower glazing with a bottom edge less than 60 inches above the floor is a hazardous location under the 2023 Florida Building Code, Residential, section R308.4. 5."
  }, {
    q: 'Is 1/2-inch glass required, or is 3/8 inch allowed?',
    a: "The code sections we cite do not name a thickness. They name an impact class."
  }, {
    q: 'What does ANSI Z97.1 have to do with a shower door?',
    a: "ANSI Z97.1 is a safety-glazing test. In the Florida Building Code, Building, Chapter 24, the ANSI path is the exception for glazing that is not in a door and not in a tub or shower enclosure."
  }, {
    q: 'Will a coating stop hard-water spots?',
    a: "A factory coating can make water sheet off so minerals bond more slowly. It does not stop spotting if the glass is left wet, and a cleaner the product sheet forbids can etch the pane."
  }, {
    q: 'Can you install a door on an existing curb?',
    a: "Yes, when the curb is sound, the opening is within what the hardware can absorb, and the hinges can hit blocking or studs. We measure plumb and level before glass is ordered."
  }, {
    q: 'Can you put a framed door on a curbless shower?',
    a: "A bottom track can recreate the curb and push water onto the bathroom floor. On a zero-threshold pan we detail the bottom so water returns to the linear drain, often with a fixed panel or a sweep that is not a dam."
  }, {
    q: 'When is the glass measured?',
    a: "After the tile is set and the curb or the threshold is finished. Tempered glass cannot be recut."
  }, {
    q: 'Who moves the shower valve if the door hits it?',
    a: "A licensed plumbing specialty trade partner. Brothers Remodelers coordinates the bathroom under CGC1542451. A valve that can stay is planned around. A valve that cannot stay is in the proposal before the wall closes."
  }, {
    q: 'Do I need a permit to replace a shower door?',
    a: "A glass-only replacement that does not alter plumbing or electrical is a question for the building department that owns the parcel, and we ask it."
  }, {
    q: 'How long does installation take?',
    a: "The set itself is short once the glass is in the shop and the opening is ready. The calendar is the template, the fabrication, and any association shutoff. We write those days after we see the room."
  }, {
    q: 'Will the door work with grab bars?',
    a: "The swing and the panel have to miss the bars and the seat. Blocking for bars goes in while the wall is open, which is also when door-hinge blocking goes in."
  }, {
    q: 'What warranty covers the door?',
    a: "Two years on workmanship under CGC1542451. The glass, the coating, and the hardware carry the manufacturer warranties we hand you at closeout."
  }],
  related: [{
    label: 'Walk-in showers',
    to: '/services/bathroom-remodeling/walk-in-showers/'
  }, {
    label: 'Curbless and roll-in showers',
    to: '/services/bathroom-remodeling/curbless-roll-in-showers/'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling/'
  }, {
    label: 'Tub to shower conversion',
    to: '/services/bathroom-remodeling/tub-to-shower-conversion/'
  }, {
    label: 'Bathroom remodel cost',
    to: '/guides/bathroom-remodel-cost/'
  }, {
    label: 'Tile floor installation',
    to: '/services/flooring/tile-installation/'
  }]
};
