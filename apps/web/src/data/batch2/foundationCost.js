import { DATE, DBPR, FBC, FEMA_MSC, HILLS, MANATEE, PASCO, PINELLAS, S627_SINK, S627_TEST, SARASOTA_CITY, SARASOTA_CO, STPETE, TAMPA, USGS_KARST, USGS_WSP, byline } from './sources.js';
const sources = [{
  href: USGS_KARST,
  label: 'USGS Circular 1182, Sinkholes, West-Central Florida'
}, {
  href: USGS_WSP,
  label: 'USGS Water-Supply Paper 2409, Upper Floridan aquifer, west-central Florida'
}, {
  href: S627_SINK,
  label: 'Florida Statutes section 627.706, sinkhole insurance definitions'
}, {
  href: S627_TEST,
  label: 'Florida Statutes section 627.7072, sinkhole testing standards'
}, {
  href: FBC,
  label: 'Florida Building Commission'
}, {
  href: FEMA_MSC,
  label: 'FEMA Flood Map Service Center'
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
  href: STPETE,
  label: 'City of St. Petersburg'
}, {
  href: "https://www.nahb.org/-/media/NAHB/advocacy/docs/legal-issues/construction-liability/white-papers/lets-talk-dirt.pdf",
  label: "NAHB, Let's Talk Dirt (fill-related structural repair averages)"
}];
export const foundationCostPage = {
  path: '/guides/foundation-repair-cost-florida/',
  kind: 'guide',
  date: DATE,
  h1: 'Foundation Repair Cost in Florida: Slab, Sinkhole & Settlement Pricing for Tampa Bay & Sarasota',
  metaTitle: 'Foundation Repair Cost in Tampa Bay & Sarasota | Brothers Remodelers',
  metaDescription: 'Foundation repair cost drivers in Tampa Bay: sandy soil, karst, Florida sinkhole testing, and engineer-sealed repairs. The bid is written.',
  serviceType: 'Foundation repair',
  serviceName: 'Concrete & Foundations',
  defaultCity: 'Hillsborough County',
  image: '/images/concrete-texture.webp',
  imageAlt: 'Close view of a textured concrete surface',
  photo: '/images/concrete-footing.webp',
  photoAlt: 'Concrete placed in a footing excavation',
  crumbs: [{
    label: 'Remodeling costs',
    to: '/guides/remodeling-cost-tampa-bay'
  }, {
    label: 'Foundation repair cost'
  }],
  hero: "",
  byline,
  bylineNote: "Published figures on this page are labeled with their source and year. They are not a Brothers Remodelers bid.",
  answerHeading: 'How much does foundation repair cost in Tampa Bay and Sarasota?',
  answer: "NAHB's Let's Talk Dirt white paper says nationwide it costs an average of over $50,000 to investigate and repair a structural failure caused by fill dirt, and that in some states the average exceeds $100,000. That is a national fill-failure figure, not a Tampa Bay crack price. The written on-site proposal sets the exact price for your house.",
  stats: [{
    num: 'Karst',
    label: 'The limestone geology USGS describes under west-central Florida'
  }, {
    num: '627.706',
    label: 'Florida statute that defines sinkhole loss and catastrophic collapse'
  }, {
    num: 'Engineer',
    label: 'The seal on the repair design, which is not our contractor license'
  }, {
    num: '2 years',
    label: 'Workmanship warranty on the installation we perform'
  }],
  sections: [{
    h2: 'Sandy soil, limestone, and what a crack is allowed to mean',
    blocks: [{
      p: ["Most of Florida sits on thick carbonate rock that circulating groundwater can dissolve. In west-central Florida the limestone is covered by sand and clay.", {
        t: 'USGS Circular 1182, Sinkholes, West-Central Florida',
        href: USGS_KARST
      }, '.']
    }, {
      p: ["A later USGS water-supply paper on the Upper Floridan aquifer notes that cover-collapse and cover-subsidence sinkholes become more common as the confining layer thickens, including in northwest Hillsborough, Pinellas, and southwest Pasco. Thin sandy cover near the coast produces many small sinks.", {
        t: 'Water-Supply Paper 2409',
        href: USGS_WSP
      }, "None of this means a stair-step crack in a Brandon screen room is a sinkhole. It means the geology is real enough that a photo of a crack is not a diagnosis."]
    }, {
      figure: {
        src: '/images/concrete-rebar.webp',
        alt: 'Steel reinforcement being placed before a concrete pour',
        // TODO: swap for CompanyCam job photo
        caption: 'Reinforcement belongs in new structural concrete. A repair uses the steel the sealed plan calls for. Photo: Lintang Samudera / Pexels.'
      }
    }]
  }, {
    h2: 'Repair methods an engineer may specify',
    blocks: [{
      p: "The method is the one on the sealed plan. Pressed pilings, helical piers, and grouting are different tools for different soils and different failures."
    }, {
      table: {
        caption: 'How common foundation scopes differ, without a published unit price',
        columns: ['Scope', 'What it is for', 'What it is not', 'Who seals it'],
        rows: [['Monitor and maintain', 'A hairline shrinkage crack that is not moving and is not at a bearing wall', 'A sinkhole repair', 'No structural seal if nothing structural is being altered'], ['Cosmetic or non-structural patch', 'A surface that is sound and the owner wants it closed', 'A promise the settlement stopped', 'The proposal says cosmetic, in those words'], ['Underpinning or piers', 'A structural settlement the engineer traces to weak support', 'A flat price per pier copied from another state', 'A Florida professional engineer'], ['Grouting', 'Voids the borings show, when the plan calls for fill rather than piers', 'A substitute chosen because it was faster', 'The same sealed plan'], ['Plumbing leak under the slab', 'A wet spot, a hot floor, or a bill that jumped', 'A karst repair', 'A licensed plumbing specialty trade partner for the pipe']]
      }
    }, {
      p: "A plumbing leak under a slab is common in older Tampa and St. Petersburg houses and it can mimic settlement. The pipe repair is a licensed plumbing specialty trade partner."
    }]
  }, {
    h2: 'What actually changes the price',
    blocks: [{
      p: "There is no Sarasota market row for foundation repair in the cost tables we cite on other guides, and we will not borrow a kitchen number and pretend. These are the lines that move a Hillsborough, Pinellas, Pasco, Manatee, or Sarasota proposal."
    }, {
      table: {
        caption: 'Cost drivers for slab and settlement repair in Tampa Bay and Sarasota',
        columns: ['Driver', 'Why a flat rate fails', 'When it shows up'],
        rows: [['Engineering and geology', 'The diagnosis is a professional service with its own fee', 'Before a structural repair is drawn'], ['Access', 'Interior finishes, a pool cage, or a tight side yard change the work', 'Almost every occupied house'], ['Method and extent', 'Two piers and twenty piers are not the same contract', 'Only after the plan says how many and where'], ['Plumbing under the slab', 'A leak is a different trade and a different permit', 'When the floor is wet or the water bill moved'], ['Permit and inspections', 'City fees and special inspections are not in a pier cartoon', 'Every structural repair'], ['Flood zone', 'A large repair can meet the substantial-improvement rule', 'Lots in a Special Flood Hazard Area'], ['Insurance timeline', 'A carrier investigation is not our schedule', 'When you have opened a claim'], ['Finish restoration', 'Tile, flooring, and paint after the structure is closed', 'When the work came through the living space']]
      }
    }, {
      p: "Cosmetic crack filler sold by the tube is not this guide. If that is all the house needs, the proposal will say so and it will be a small number for an honest reason."
    }]
  }, {
    h2: 'Permits, flood zones, and who reviews the address',
    blocks: [{
      p: ['Structural repair is permitted. The reviewer is the building department that owns the parcel. City of Tampa uses ', {
        t: 'tampa.gov',
        href: TAMPA
      }, '. Unincorporated Hillsborough, including Brandon, Riverview, and much of the northwest county the USGS paper flags, uses ', {
        t: 'Hillsborough County',
        href: HILLS
      }, '. The City of St. Petersburg uses ', {
        t: 'stpete.org',
        href: STPETE
      }, '. Unincorporated Pinellas uses ', {
        t: 'Pinellas County',
        href: PINELLAS
      }, '. Pasco, including Wesley Chapel and southwest Pasco where the USGS notes thicker cover, uses ', {
        t: 'Pasco County',
        href: PASCO
      }, '. Bradenton is not the same desk as ', {
        t: 'Manatee County',
        href: MANATEE
      }, '. City of Sarasota lots use ', {
        t: 'sarasotafl.gov',
        href: SARASOTA_CITY
      }, '. Other Sarasota County lots, and Lakewood Ranch parcels on that side of the county line, use ', {
        t: 'Sarasota County',
        href: SARASOTA_CO
      }, '.']
    }, {
      p: ['The repair itself is built under the Florida Building Code edition that applies to that permit. The code home is the ', {
        t: 'Florida Building Commission',
        href: FBC
      }, '. An engineer seal is required when the work is structural. We submit the sealed sheets. We do not ask a reviewer to accept a contractor sketch of a pier layout.']
    }, {
      p: ['If the house is in a Special Flood Hazard Area, a large repair can interact with the substantial-improvement rule. Look up the panel on the ', {
        t: 'FEMA Flood Map Service Center',
        href: FEMA_MSC
      }, ' before you add the repair to a kitchen and a bath in the same year. The way that 50 percent test works is on our ', {
        t: 'FEMA 50 percent rule',
        to: '/guides/fema-50-percent-rule/'
      }, ' page. We check it when the lot is in a mapped flood zone. We do not assume a Wesley Chapel lot and a Shore Acres lot share a flood rule.']
    }]
  }, {
    h2: 'How to hire this without buying the wrong repair',
    blocks: [{
      p: ["Start with the symptom written down: where the crack is, whether doors stick, whether the floor is wet, whether a depression is visible in the yard. Then the right professional.", {
        t: 'DBPR license detail',
        href: DBPR
      }, '. We are not the geologist. The parent service for footings, slabs, and structural concrete is ', {
        t: 'concrete and foundations',
        to: '/services/concrete-foundations/'
      }, '. This guide stays on cost drivers and on the difference between a crack, a leak, and karst.']
    }, {
      p: ['Financing, if a repair is large enough that you want it, is Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. See ', {
        t: 'financing',
        to: '/financing/'
      }, "Workmanship on the installation we perform is two years. An engineer report is that engineer work product."]
    }, {
      p: "HOA and condo buildings add a layer. A villa in Lakewood Ranch may need architectural approval before equipment sits in the side yard."
    }, {
      sources
    }]
  }],
  quoteHeading: 'Get a repair scope for this slab',
  quoteText: 'Tell us what the crack or the floor is doing. If the cause is structural, an engineer seals the repair, and we price that plan.',
  cta: 'Request a concrete and foundation estimate',
  faqs: [{
    q: 'How much does foundation repair cost in Florida?',
    a: "The price is the proposal after the cause is known. There is no honest rate per crack or per pier on this page."
  }, {
    q: 'How much does slab foundation repair cost?',
    a: "A slab crack that is stable and non-structural is a different scope from a slab that has lost support. If a plumbing leak is the cause, a licensed plumbing specialty trade partner repairs the pipe and the slab is patched after."
  }, {
    q: 'Are cracks in a Florida slab normal?',
    a: "Hairline shrinkage cracks are common on slabs poured on grade in a hot climate."
  }, {
    q: 'What is the difference between settlement and a sinkhole?',
    a: "Settlement is the building moving because support changed. Sinkhole activity, in section 627.706, is settlement or weakening only when soil or rock is moving now into voids created by water dissolving limestone or similar rock."
  }, {
    q: 'Does homeowners insurance cover foundation repair?',
    a: "A catastrophic ground-cover collapse, as section 627.706 defines it, is coverage property insurers must provide. It requires an abrupt collapse, a visible depression, structural damage including the foundation, and the building condemned and ordered vacated."
  }, {
    q: 'Who is allowed to test for a sinkhole?',
    a: "Section 627.7072 is the testing standard, and section 627.706 defines the professional engineer and the professional geologist who do this work. Brothers Remodelers does not seal that report. A letter from a contractor is not the test the statute describes."
  }, {
    q: 'Do I need an engineer before a repair?',
    a: "Yes when the repair is structural. The pier layout, the grouting, or the decision to monitor comes from a Florida professional engineer. We build that plan under CGC1542451."
  }, {
    q: 'What are helical piers and underpinning?',
    a: "They are ways to carry the house load past weak soil to a deeper stratum, when the sealed plan specifies them. A helical pier is turned into the ground."
  }, {
    q: 'Can a plumbing leak look like foundation failure?',
    a: "Yes. A wet carpet, a hot spot in the slab, or a water bill that jumped can be a supply or drain line under the house."
  }, {
    q: 'Do I need a permit for foundation repair?',
    a: "Structural repair is permitted by the city or the county that owns the parcel. Tampa, St. Petersburg, and Sarasota city limits are city desks."
  }, {
    q: 'Does a flood zone change the repair?',
    a: "It can. In a Special Flood Hazard Area, a large repair combined with other work can trip the substantial-improvement rule."
  }, {
    q: 'Which counties are more prone to sinkholes?',
    a: "USGS describes sinkholes as common across west-central Florida mantled karst, and notes cover-collapse and cover-subsidence where the confining layer thickens, including parts of northwest Hillsborough, Pinellas, and southwest Pasco. That is geology, not a ranking of your street."
  }, {
    q: 'How long does a foundation repair take?',
    a: "The schedule follows access, the engineer, the number of points on the plan, inspections, and any insurance investigation. A monitored crack is not a full underpinning. We write the days after the plan exists."
  }, {
    q: 'Who performs the repair?',
    a: "Brothers Remodelers builds the repair under Florida certified general contractor license CGC1542451. The engineer or geologist who diagnoses sinkhole activity is that licensed professional, not the contractor license."
  }, {
    q: 'Can the repair be financed?',
    a: "Financing is available through Service Finance, Ygrene, Renew Financial, or GreenSky, subject to credit approval. It does not replace the engineer seal or the permit. The proposal is still the scope and the price."
  }],
  related: [{
    label: 'Concrete and foundations',
    to: '/services/concrete-foundations/'
  }, {
    label: 'FEMA 50 percent rule',
    to: '/guides/fema-50-percent-rule/'
  }, {
    label: 'Remodeling permits',
    to: '/guides/remodeling-permits-tampa-bay-sarasota/'
  }, {
    label: 'Remodeling costs in Tampa Bay',
    to: '/guides/remodeling-cost-tampa-bay/'
  }, {
    label: 'Plumbing',
    to: '/services/plumbing/'
  }, {
    label: 'Financing',
    to: '/financing/'
  }]
};
