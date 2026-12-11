import { DATE, DBPR, FBC, HILLS, MANATEE, PASCO, PINELLAS, S553, S553_79, SARASOTA_CITY, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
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
}];
export const countertopPage = {
  path: '/services/kitchen-remodeling/countertop-installation/',
  kind: 'service',
  date: DATE,
  h1: 'Countertop Installation in Tampa Bay & Sarasota: Quartz, Granite & More',
  metaTitle: 'Countertop Installation in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Quartz, granite, quartzite, and porcelain countertops in Tampa Bay and Sarasota. Templating, overhangs, and cutouts. The bid is written.',
  serviceType: 'Countertop installation',
  serviceName: 'Kitchen Remodeling',
  defaultCity: 'Hillsborough County',
  image: '/images/project-kitchen-island.webp',
  imageAlt: 'Kitchen island with a stone top, wood stools, and pendant lights',
  photo: '/images/project-kitchen-sink.webp',
  photoAlt: 'Kitchen sink and faucet set in a stone counter',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Kitchen remodeling',
    to: '/services/kitchen-remodeling'
  }, {
    label: 'Countertop installation'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'Which countertop makes sense in a humid Gulf Coast kitchen?',
  answer: "Countertop installation in Tampa Bay and Sarasota is a templated slab of quartz, granite, quartzite, or porcelain, cut after the cabinets are set. Brothers Remodelers coordinates the template and the set under CGC1542451. A licensed plumbing specialty trade partner reconnects the sink. The written proposal after we measure the cabinets is the price.",
  stats: [{
    num: '4 slabs',
    label: 'Quartz, granite, quartzite, and porcelain, compared on this page'
  }, {
    num: 'After cabinets',
    label: 'When the laser template is taken, not from the old top'
  }, {
    num: 'CGC1542451',
    label: 'Florida certified general contractor coordinating the kitchen'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }],
  sections: [{
    h2: 'Quartz, granite, quartzite, and porcelain in a Florida kitchen',
    blocks: [{
      p: "Humidity is the background condition, not a special case. A kitchen in Largo that never sees salt spray still sits in air that is wet for months."
    }, {
      table: {
        caption: 'Countertop materials for humid Tampa Bay and Sarasota kitchens',
        columns: ['Slab', 'What it is', 'What humidity and sun do', 'What we write on the proposal'],
        rows: [['Quartz', 'Stone aggregate bound in resin, made in a plant', 'Does not want a penetrating sealer. Resin can discolor with sustained heat or strong sun at a bare window', 'Brand, thickness, and that a hot pan is not a test we recommend'], ['Granite', 'Natural igneous stone, every slab different', 'Pores can take oil and water if the sealer is skipped or worn out', 'The sealer schedule the stone actually needs, not a lifetime claim'], ['Quartzite', 'Natural metamorphic stone, often harder than granite', 'Also porous. Shops sometimes label a resin slab or a soft stone as quartzite', 'A confirmation of what the slab is before it is cut, from the supplier’s identification'], ['Porcelain', 'A sintered slab, often thinner than 3-centimeter stone', 'Stable in heat and ultraviolet. Brittle, so cutouts need the rails the maker prints', 'Thickness, edge, and the sink or cooktop the slab is rated to carry']]
      }
    }, {
      p: "Quartz is the slab most households in new Wesley Chapel and Lakewood Ranch kitchens ask about, because the pattern repeats and the surface does not take a sealer. That convenience has a limit."
    }, {
      p: "Granite still belongs in houses that want a one-of-a-kind slab and a surface that can take a hotter pot. It is not maintenance-free."
    }]
  }, {
    h2: 'Laser templating after the cabinets, not before',
    blocks: [{
      p: "A slab is cut once. The template is the only chance to match the walls you actually have."
    }, {
      p: "New cabinets have to be done before that visit. If we are replacing the boxes, the template waits until they are fastened and the fillers are in."
    }, {
      p: "Shop time sits between the template and the install. A stock color can move faster than a slab that has to be pulled from a particular bundle so the vein continues across a seam."
    }, {
      figure: {
        src: '/images/kitchen.webp',
        alt: 'Kitchen with light stone counters, an island, and a window over the sink',
        caption: 'The template is taken from the finished cabinet run, including an island that will carry an overhang.'
      }
    }]
  }, {
    h2: 'Island overhangs and the support the slab maker prints',
    blocks: [{
      p: "An island in an open kitchen is where people lean. The overhang that makes a knee space for stools is a cantilever."
    }, {
      p: "The support has to be in the drawing before the stone is cut, because the bracket location can change the cabinet and the electrical for a pop-up outlet. Brackets that land in the knee, where a shin hits them, are the wrong brackets."
    }, {
      table: {
        caption: 'What decides whether an island overhang needs more than the cabinet',
        columns: ['Check', 'Why it is not a guess', 'What changes the price'],
        rows: [['Manufacturer span sheet', 'Thickness and material change the cantilever the maker allows', 'A deeper stool space than that sheet allows'], ['Point loads', 'A stool, a mixer, or a person leaning is not a uniform load', 'Steel or brackets when the sheet requires them'], ['Seam location', 'A seam in the cantilever is a hinge', 'An extra slab, or a seam moved back over the cabinet'], ['Dishwasher and outlets', 'The door and any pop-up power have to clear the overhang', 'A cabinet change before the stone is cut']]
      }
    }]
  }, {
    h2: 'Sink and cooktop cutouts, and the trades that reconnect them',
    blocks: [{
      p: "A cutout removes the middle of the slab and leaves rails at the front and the back. Those rails are what keep the sink from folding the stone."
    }, {
      p: "The cooktop is the same problem with heat added. The cutout has to match the model, including the radius at the corners the maker draws."
    }, {
      p: ["The sink is plumbing. The dishwasher, the disposal, and the supply lines come off before the old top leaves, and they go back on after the new top is set.", {
        t: 'city',
        href: TAMPA
      }, '. Unincorporated Hillsborough uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. Pinellas, Pasco, Manatee, and Sarasota split the same way between city limits and the county: ', {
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
      }, '.']
    }]
  }, {
    h2: 'Seams, edges, and a kitchen that stays flat',
    blocks: [{
      p: "The install day is a fit, not a remodel of the cabinets. Pieces are dry-fitted, seams are pulled tight with the adhesive the slab system wants, and the top is checked for rocking before anyone calls it done."
    }, {
      p: "Edges are the profile you picked: eased, half-bullnose, mitered waterfall. A waterfall leg is a second piece with a miter, and the floor has to be considered so the leg does not swing past the cabinet and miss the tile."
    }, {
      p: ['The rest of the kitchen, including cabinets and layout, is ', {
        t: 'kitchen remodeling',
        to: '/services/kitchen-remodeling/'
      }, '. New doors on boxes that are staying are ', {
        t: 'cabinet refacing',
        to: '/services/cabinet-refacing/'
      }, '. A full cabinet install is a different scope from a top-only day, and the template still waits until those boxes are set. Published room benchmarks, which are not a countertop price, are on the ', {
        t: 'kitchen remodel cost',
        to: '/guides/kitchen-remodel-cost/'
      }, ' page.']
    }]
  }, {
    h2: 'What we will not put on the invoice',
    blocks: [{
      p: "We will not call a resin slab quartzite. We will not set stone on cabinets that twist."
    }, {
      p: ['The license on the kitchen is CGC1542451, on the ', {
        t: 'DBPR record',
        href: DBPR
      }, "Plumbing and electrical are licensed specialty trade partners. Their licenses are not the general contractor license.", {
        t: 'Florida Building Commission',
        href: FBC
      }, ' and ', {
        t: 'section 553.73',
        href: S553
      }, '.']
    }, {
      cards: [{
        tag: 'Do',
        name: 'Read the span sheet',
        fact: "Overhang support follows the slab you bought.",
        note: "A stool space past that sheet gets steel or brackets."
      }, {
        tag: 'Do',
        name: 'Name the sink first',
        fact: "The cutout is cut for a model, not for a category.",
        note: "A different sink on install day does not fit."
      }, {
        tag: 'Do not',
        name: 'Template the old laminate',
        fact: "Walls in these houses are out of square.",
        note: "The laser visit is after the cabinets are level."
      }, {
        tag: 'Do not',
        name: 'Treat porcelain like 3-centimeter quartz',
        fact: "The rails and the flatness requirement change.",
        note: "A thin slab shows a twisted cabinet immediately."
      }]
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a price for new countertops',
  quoteText: 'Tell us the city, whether the cabinets are staying, and which slab you are considering. We look at the runs and the sink, then send a line-item proposal. The template locks the cutouts before the stone is cut.',
  cta: 'Request a kitchen estimate',
  faqs: [{
    q: 'How much does countertop installation cost in Tampa Bay?',
    a: "The local price is the written proposal after we see the runs and, when the cabinets are ready, after the template. Slab, thickness, edge, splash, seams, cutouts, and whether the sink or the cooktop moves are the lines."
  }, {
    q: 'Is quartz better than granite in a Florida kitchen?',
    a: "They fail differently. Quartz does not take a penetrating sealer, and the resin can mark under a hot pan or strong sun."
  }, {
    q: 'What is the difference between quartz and quartzite?',
    a: "Quartz on a countertop order is an engineered slab bound with resin. Quartzite is a natural stone."
  }, {
    q: 'Is porcelain a good countertop in the humidity?',
    a: "Porcelain slab is stable in heat and ultraviolet, which matters on a run that faces a west window. It is thinner and more brittle than a 3-centimeter stone."
  }, {
    q: 'When do you template the counters?',
    a: "After the cabinets are set, fastened, and level. A laser template taken from the old laminate, or from a plan, misses the out-of-square walls in older Tampa and Pinellas houses."
  }, {
    q: 'How long does countertop installation take?',
    a: "Install day is the set, the seams, and the reconnect. The calendar before that day is the template and the shop, which is longer when the slab is a specific bundle instead of a stock color."
  }, {
    q: 'How far can an island overhang without support?',
    a: "As far as that slab manufacturer’s span sheet allows for that thickness, and no farther. Quartz, granite, quartzite, and porcelain do not share one number."
  }, {
    q: 'Who reconnects the sink and the cooktop?',
    a: "A licensed plumbing specialty trade partner reconnects the sink, the dishwasher, and the disposal. A licensed electrical specialty trade partner reconnects an electric cooktop."
  }, {
    q: 'Do I need a permit to replace countertops?',
    a: "A top that leaves the sink and the cooktop connections where they are is confirmed with the building department, because cities differ. Moving the sink or changing the cooktop circuit is an alteration."
  }, {
    q: 'Can you set a new top on my old cabinets?',
    a: "Only if the boxes are tight to the wall, level, and stiff enough for the slab. A dipped rail or a twisted corner becomes a crack, especially in porcelain."
  }, {
    q: 'Where should the seams go?',
    a: "Where the slab size forces them, and not through a sink rail or a cooktop cutout. You see the seam on the template drawing before the stone is cut."
  }, {
    q: 'Will Florida sun fade a quartz counter?',
    a: "Strong ultraviolet at an uncovered window can affect the resin in some quartz. Porcelain is the slab we discuss when sun is the main exposure. A manufacturer fade claim is whatever that product sheet says, quoted, not invented."
  }, {
    q: 'Do granite counters need to be sealed in this climate?',
    a: "If the stone is porous, yes. The interval is the one the supplier prints for that stone, not a slogan."
  }, {
    q: 'Can the backsplash be part of the same job?',
    a: "Yes. The sequence is written so the stone and the tile meet on a line."
  }, {
    q: 'What warranty covers the countertops?',
    a: "Two years on workmanship under CGC1542451. The slab, the sink, and the cooktop carry their manufacturer warranties."
  }],
  related: [{
    label: 'Kitchen remodeling',
    to: '/services/kitchen-remodeling/'
  }, {
    label: 'Kitchen remodel cost',
    to: '/guides/kitchen-remodel-cost/'
  }, {
    label: 'Cabinet refacing',
    to: '/services/cabinet-refacing/'
  }, {
    label: 'Kitchen remodeling in Venice',
    to: '/services/kitchen-remodeling/venice/'
  }, {
    label: 'Kitchen remodeling in Palm Harbor',
    to: '/services/kitchen-remodeling/palm-harbor/'
  }, {
    label: 'Outdoor kitchens',
    to: '/services/outdoor-kitchens/'
  }]
};
