import { BSC_FLOOR, DATE, DBPR, HILLS, PINELLAS, SARASOTA_CO, TAMPA, byline } from './sources.js';
const sources = [{
  href: BSC_FLOOR,
  label: 'Building Science Corporation, BSI-003: Concrete Floor Problems'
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
  href: SARASOTA_CO,
  label: 'Sarasota County'
}];
export const tilePage = {
  path: '/services/flooring/tile-installation/',
  kind: 'service',
  date: DATE,
  h1: 'Tile Floor Installation in Tampa Bay & Sarasota',
  metaTitle: 'Tile Floor Installation in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Porcelain and ceramic tile on Tampa Bay and Sarasota slabs, with crack isolation, lanai thresholds, and wet-area ratings. The proposal is the price.',
  serviceType: 'Tile floor installation',
  serviceName: 'Flooring',
  defaultCity: 'Hillsborough County',
  image: '/images/floor-tile.webp',
  imageAlt: 'Large dark floor tile in an open living area with white walls',
  photo: '/images/floor-transition.webp',
  photoAlt: 'Brown and white floor tiles meeting at a change of material',
  crumbs: [{
    label: 'Services',
    to: '/services'
  }, {
    label: 'Flooring',
    to: '/services/flooring'
  }, {
    label: 'Tile installation'
  }],
  hero: "",
  byline,
  bylineNote: "",
  answerHeading: 'What does tile installation cost in a Tampa Bay or Sarasota house?',
  answer: "Tile installation on a Tampa Bay or Sarasota slab starts with flatness, a crack-isolation plan, and the mortar the tile needs, not with the carton. Brothers Remodelers sets the floor under CGC1542451. Wet rooms get a waterproofing layer before the tile. The written proposal after the walk-through is the price.",
  stats: [{
    num: 'CGC1542451',
    label: 'Florida certified general contractor on the contract'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation'
  }, {
    num: 'Slab',
    label: 'The floor under a typical house in these five counties'
  }, {
    num: 'ANSI A326.3',
    label: 'The slip test we ask the tile sheet to name for a wet room'
  }],
  sections: [{
    h2: 'Porcelain, ceramic, and large-format tile on a Gulf Coast slab',
    blocks: [{
      p: "The carton has to say what the body is. Porcelain is the dense tile."
    }, {
      p: "Large-format tile is a size, not a material. A 24-by-48 rectangle can be porcelain."
    }, {
      table: {
        caption: 'Tile bodies compared for houses in Hillsborough, Pinellas, Pasco, Manatee, and Sarasota',
        columns: ['Body', 'Where it belongs', 'What we refuse to hide', 'What the proposal names'],
        rows: [['Porcelain', 'Living rooms, kitchens, baths, and lanai thresholds that get wet', 'A ceramic carton sold with a stone photograph', 'Body, size, and the wet-area rating on the sheet'], ['Ceramic', 'Dry rooms, and some walls, when the sheet allows the use', 'A bath floor or a slider path the sheet does not rate', 'The room list, so it does not wander into the wet path'], ['Large format', 'Open floors where you want fewer joints', 'A wavy slab, a curled control joint, or a thinset that does not support the center', 'Flatness repair and whether each piece is back-buttered'], ['Mosaic and small tile', 'Shower floors and any slope that a big tile would facet', 'Using it on a flat living room only because the leftover box was handy', 'The slope, the drain, and the membrane under it']]
      }
    }]
  }, {
    h2: 'Why the slab, not the tile, decides the job',
    blocks: [{
      p: "Houses in Tampa, St. Petersburg, Largo, Wesley Chapel, Riverview, Bradenton, and Lakewood Ranch are almost always on a concrete slab. The tile bonds to that slab, or to a membrane on that slab."
    }, {
      p: ["Building Science Corporation describes what happens when a finish that will not let vapor through is stuck to concrete that is wet or alkaline. Many adhesives and some thinsets are sensitive to the high pH of concrete, so the bond lets go.", {
        t: 'BSI-003, Concrete Floor Problems',
        href: BSC_FLOOR
      }, '. When the product sheet for the mortar or the membrane asks for a moisture reading, we take it and we keep it in the closeout.']
    }, {
      p: "Old cutback adhesive, paint, and carpet glue are not a substrate. They come up."
    }, {
      figure: {
        src: '/images/service-flooring.webp',
        alt: 'Wood-look flooring in a hallway, shown beside the tile discussion as a different floor',
        caption: 'Plank is the other slab floor we install often. It is a different assembly from tile.'
      }
    }]
  }, {
    h2: 'Humidity, grout, and the materials that live in a Florida house',
    blocks: [{
      p: "The setting material has to match the tile and the sheet. A large porcelain piece that is back-buttered gets mortar under the center, not a picture-frame of thinset that leaves a drum."
    }, {
      p: "Grout is a separate choice from the tile. Cement grout is the common joint."
    }, {
      p: "Mold in a Florida floor is usually a wet assembly, not a bad color. If the slab is staying damp, or a shower membrane was never there, no grout additive fixes it."
    }]
  }, {
    h2: 'What changes the installed price',
    blocks: [{
      p: "The Journal of Light Construction cost tables we use on other pages do not publish a standalone tile-floor project for the Sarasota market. Borrowing a kitchen or a bathroom row and calling it a tile price would be false."
    }, {
      table: {
        caption: 'Price drivers for tile installation in Tampa Bay and Sarasota',
        columns: ['Line', 'Why it is separate', 'When it shows up'],
        rows: [['Tile and trim pieces', 'Body, size, and rectified edges change the supplier price', 'Every job, as an allowance until the tile is chosen'], ['Membrane and mortar system', 'Crack isolation and the right thinset are not included in a carton', 'Slabs with joints, cracks, or a sheet that requires the layer'], ['Flatness repair', 'Large tile will not bridge a hump', 'Older slabs in south Tampa, Seminole Heights, and mid-century Sarasota houses'], ['Removal and haul-off', 'Carpet, old tile, and adhesive are labor', 'Almost every replacement'], ['Thresholds, base, and doors', 'Reducers at plank rooms and undercut doors are finish work', 'Every opening that meets another floor or a slider'], ['Plumbing resets', 'A toilet or a dishwasher that must come up is a licensed plumbing scope', 'Baths and kitchens, priced with the plumbing specialty trade partner']]
      }
    }, {
      p: ["Flooring by itself usually does not need a building permit. The moment the floor is inside a permitted kitchen, bath, or wall change, it rides in that permit.", {
        t: 'City of Tampa',
        href: TAMPA
      }, ', ', {
        t: 'Hillsborough County',
        href: HILLS
      }, ', ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, ', or ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, ' page for the desk that owns the parcel.']
    }, {
      p: ['Financing, when you want it, is through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. The ', {
        t: 'financing page',
        to: '/financing/'
      }, ' explains the offer. The license is verifiable on the ', {
        t: 'DBPR license detail',
        href: DBPR
      }, '. The workmanship warranty is two years. The tile and the mortar carry the manufacturer warranties printed for those products.']
    }]
  }, {
    h2: 'Where tile fits next to the rest of the house',
    blocks: [{
      p: ['The parent service is ', {
        t: 'flooring',
        to: '/services/flooring/'
      }, ', which also covers plank and wood. The Tampa city page is ', {
        t: 'flooring in Tampa',
        to: '/services/flooring/tampa/'
      }, '. A waterproof plank, and the moisture test that goes with it, is ', {
        t: 'luxury vinyl plank',
        to: '/services/flooring/luxury-vinyl-plank/'
      }, '. A garage slab that needs a coating is ', {
        t: 'epoxy flooring',
        to: '/services/epoxy-flooring/'
      }, '.']
    }, {
      p: ['Kitchens that are changing cabinets at the same time should be read with the ', {
        t: 'kitchen remodel cost',
        to: '/guides/kitchen-remodel-cost/'
      }, ' guide. Those Sarasota benchmarks are defined kitchens, not a tile rate. Baths that are being rebuilt belong with the ', {
        t: 'bathroom remodel',
        to: '/services/bathroom-remodeling/'
      }, ' and the ', {
        t: 'bathroom remodel cost',
        to: '/guides/bathroom-remodel-cost/'
      }, ' guide.']
    }, {
      cards: [{
        tag: 'Strong fit',
        name: 'Slab living areas',
        fact: "Porcelain over a flat slab, with a membrane where the concrete is jointed.",
        note: "The common floor in a Tampa or Bradenton house that wants a hard, cool surface."
      }, {
        tag: 'Strong fit',
        name: 'Wet paths',
        fact: "Tile the sheet rates for a wet interior, at the slider and in the dry zone of a bath.",
        note: "The shower pan itself is a bathroom scope, with its own membrane and slope."
      }, {
        tag: 'Poor fit',
        name: 'A moving crack',
        fact: "Tile locked across a crack that is still opening will become the crack.",
        note: "We stop. A membrane is for a tight joint, not for a slab that is losing support."
      }, {
        tag: 'Poor fit',
        name: 'A glossy floor in a wet room',
        fact: "A showroom shine is not a slip rating.",
        note: "We follow the manufacturer use category."
      }]
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a tile price for these rooms',
  quoteText: 'Tell us the city, the rooms, and whether the new floor is going over tile, carpet, or bare slab. We check flatness and the product sheet, then send the line-item proposal.',
  cta: 'Request a flooring estimate',
  faqs: [{
    q: 'How much does tile installation cost in Tampa Bay?',
    a: "The carton is the smallest part of many jobs. Flatness repair, a crack-isolation membrane, removal, thresholds, and baseboards are the lines that move a Tampa or Sarasota number. You get them in a written proposal after the walk-through, under license CGC1542451."
  }, {
    q: 'Is porcelain or ceramic better in a Florida house?',
    a: "Porcelain is the denser body and the one we specify on wet paths, including a lanai threshold and a bath floor outside the shower. Ceramic can be right in a dry room when the sheet allows it."
  }, {
    q: 'What tile is best on a concrete slab?',
    a: "A tile the slab can support. That means the slab is flat enough for the size you chose, joints and tight cracks are isolated when they need to be, and the mortar matches the sheet."
  }, {
    q: 'Do you need a crack-isolation membrane under tile?',
    a: "When the slab has control joints, a patched trench, or a tight crack that would telegraph through a rigid tile. A crack that is still moving, or a slab that is hollow, is not a membrane job."
  }, {
    q: 'Why does tile crack on Florida slabs?',
    a: "Usually because the tile was locked to a joint or a crack, or because the thinset did not cover the center of a large piece. Humidity does not crack porcelain by itself."
  }, {
    q: 'Can you tile over existing tile?',
    a: "Yes, when the old tile is bonded, the floor is flat, and the added height still clears the sliding doors, the dishwasher, and the toilet flange. Hollow tile comes up. We measure the stack before the order."
  }, {
    q: 'What grout should I use in a humid bathroom?',
    a: "The grout named for that wet room, not the one that matched a photo. Cement grout is common and usually needs the sealer its sheet calls for."
  }, {
    q: 'How do you handle the floor at a lanai door?',
    a: "We keep exterior water from pitching back into the house. If the slab already slopes the wrong way, the new tile does not hide it."
  }, {
    q: 'What is a DCOF, and does my tile need one?',
    a: "DCOF is the wet slip measurement in ANSI A326.3. The manufacturer publishes the number and the use, such as interior wet."
  }, {
    q: 'Does a tile floor need a permit?',
    a: "A flooring replacement by itself usually does not. If the same project moves plumbing, opens a wall, or sits inside a larger permitted remodel, that permit covers the job."
  }, {
    q: 'How long does tile installation take?',
    a: "The schedule follows the square footage, the removal, the flatness repair, and the cure time the mortar sheet requires before grout and before furniture. A single room is not a whole house. We write the days on the proposal."
  }, {
    q: 'Can tile go in a condo?',
    a: "On the ground floor, usually, once the association alteration form is signed. On an upper floor, only if the declaration allows a hard surface and we install the underlayment the association named."
  }, {
    q: 'Who installs the tile?',
    a: "Brothers Remodelers installs the flooring under Florida license CGC1542451. If a toilet, a dishwasher, or a drain has to be reset, a licensed plumbing specialty trade partner does that connection. We coordinate it. The plumbing license is not the general contractor license."
  }, {
    q: 'What warranty covers the tile?',
    a: "Two years on workmanship. The tile, the mortar, and the grout carry the manufacturer warranties we hand you at closeout."
  }, {
    q: 'Do you finance a tile floor?',
    a: "Financing is available through Service Finance, Ygrene, Renew Financial, and GreenSky, subject to credit approval. The proposal is still a scope and a price. Financing is a way to pay that price, not a change to the floor assembly."
  }],
  related: [{
    label: 'Flooring',
    to: '/services/flooring/'
  }, {
    label: 'Luxury vinyl plank',
    to: '/services/flooring/luxury-vinyl-plank/'
  }, {
    label: 'Flooring in Tampa',
    to: '/services/flooring/tampa/'
  }, {
    label: 'Bathroom remodeling',
    to: '/services/bathroom-remodeling/'
  }, {
    label: 'Walk-in showers',
    to: '/services/bathroom-remodeling/walk-in-showers/'
  }, {
    label: 'Curbless and roll-in showers',
    to: '/services/bathroom-remodeling/curbless-roll-in-showers/'
  }, {
    label: 'Epoxy garage floors',
    to: '/services/epoxy-flooring/'
  }]
};
