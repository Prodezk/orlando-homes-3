// ============================================================
// PROJECT DATA
// Edit this file to update prices, inventory, or add projects.
// After editing, commit + push — the site redeploys automatically.
// ============================================================

export const projects = [
  {
    id: 'kindred',
    rank: 1,
    name: 'Kindred',
    builder: 'D.R. Horton',
    tagline: "Best price-to-budget match — verified under-construction inventory right in the sweet spot",
    zone: 'East Kissimmee (34744)',
    address: '1508 Park Side Ave, Kissimmee, FL 34744',
    link: 'https://www.drhorton.com/florida/osceola-county/kissimmee/kindred',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    phase: 'Phase 3B/3C/3D actively selling — new phase now selling',
    phaseStatus: 'UNDER CONSTRUCTION',
    phaseColor: 'active',
    distanceDisney: '~22 min',
    distanceUniversal: '~28 min',
    priceRange: '$351,990 – $493,665',
    inBudget: [
      { addr: '2093 Walnut Creek Dr', price: '$399,990', beds: 3, baths: 2, sqft: '1,614', status: 'Under Construction' },
    ],
    nearBudget: [
      { addr: '1905 Howard Mesa Dr', price: '$407,990', beds: 3, baths: 2, sqft: '1,504', status: 'Under Construction' },
      { addr: '2078 Walnut Creek Dr', price: '$414,990', beds: 3, baths: 2, sqft: '1,504', status: 'Under Construction' },
      { addr: '1925 Howard Mesa Dr', price: '$414,990', beds: 3, baths: 2, sqft: '1,614', status: 'Under Construction' },
    ],
    commission: {
      pays: true,
      rate: '2.5% – 3%',
      notes: 'D.R. Horton has a formal agent program. Register via "I am a Real Estate Agent" option on the builder site. QMI bonuses common in 2025-26.',
      rulesLevel: 'standard'
    },
    payment: {
      earnest: '$5,000 – $10,000 typical for this price range (1-3% of base)',
      downPayment: 'Standard loan programs (FHA/VA/Conventional). 3.5%–20% depending on loan.',
      incentives: 'Main Street Stars: $1,000 closing-cost credit for military, law enforcement, firefighters, healthcare, educators. Rate buy-downs currently offered on select inventory.',
      preferredLender: 'DHI Mortgage (in-house) — additional incentives if used'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: "Osceola County zoning generally permits STR with a Conditional Use Permit + DBPR license. Kindred is marketed as a primary-residence master-plan, which typically means the HOA CCRs restrict rentals under 6-12 months — but I have NOT pulled the specific Kindred CCR document. Call the HOA management office directly before advising the client this is or is not an STR property. Long-term rentals are permitted."
    },
    highlights: [
      '~3,500-home master-plan surrounded by conservation',
      'Resort pool, clubhouse, fitness center, beach volleyball, dog park',
      'Quartz counters, luxury vinyl plank, smart-home tech included',
      'Schools: Neptune Elementary, Neptune Middle, Gateway High'
    ]
  },
  {
    id: 'aden-south',
    rank: 2,
    name: 'Aden South at Westview',
    builder: 'Taylor Morrison',
    tagline: "Lowest entry price of the six — starting floor sits right under your buyer's ceiling",
    zone: 'South Kissimmee / Poinciana (34758)',
    address: 'Westview master-plan, off Poinciana Pkwy, Kissimmee, FL 34758',
    link: 'https://www.taylormorrison.com/fl/orlando/kissimmee/aden-south-at-westview',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    phase: 'Now Selling — multiple phases under active construction',
    phaseStatus: 'UNDER CONSTRUCTION',
    phaseColor: 'active',
    distanceDisney: '~18 min',
    distanceUniversal: '~25 min',
    priceRange: 'From $329,999',
    inBudget: [
      { addr: 'Spruce plan (base)', price: 'From $329,999', beds: 3, baths: 2, sqft: '1,603', status: 'Spec available' },
    ],
    nearBudget: [
      { addr: 'Elm / Holly plans', price: '$355K – $385K est.', beds: 3, baths: 2, sqft: '1,700–1,900', status: 'Under Construction' },
    ],
    commission: {
      pays: true,
      rate: '3%',
      notes: 'Canvas / Preferred Broker program active. Register at first sales-office contact. Some Westview spec homes stacking up to $30,300 in credits.',
      rulesLevel: 'standard'
    },
    payment: {
      earnest: 'Typically 5% of purchase price for to-be-built, $5K–$10K for spec/QMI',
      downPayment: 'Standard FHA/VA/Conventional. 3.5%–20%.',
      incentives: 'Rate buy-down promotions. Up to $30,300 in builder credits advertised on neighboring Aden North specs. Design-center credits on to-be-built homes.',
      preferredLender: 'Taylor Morrison Home Funding — additional closing credit if used'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: "Westview is a large 2,500-acre master-plan with multiple sub-communities. STR permission varies by sub-community HOA. Taylor Morrison's core product line targets primary residents. Verify the specific Aden South HOA CCR with the sales office — do not assume either way. Long-term rental allowed."
    },
    highlights: [
      '2,500-acre Westview master-plan with protected wetlands and trails',
      'Amenities: tot lot, splash park, sport courts, dog park, Monarch Butterfly Garden',
      'Direct Poinciana Pkwy access — cleanest shot to Disney',
      'Taylor Morrison "Canvas" curated design packages available'
    ]
  },
  {
    id: 'evergreen-park',
    rank: 3,
    name: 'Evergreen Park',
    builder: 'D.R. Horton',
    tagline: "Closest D.R. Horton community to Disney — lowest starting price, but verify detached vs attached",
    zone: 'West Kissimmee / Disney-side (34746)',
    address: 'Kissimmee, FL 34746',
    link: 'https://www.drhorton.com/florida/osceola-county/kissimmee/evergreen-park',
    image: 'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=1200&q=80',
    phase: 'Now Selling — 9 homes currently for sale',
    phaseStatus: 'UNDER CONSTRUCTION',
    phaseColor: 'active',
    distanceDisney: '~12 min',
    distanceUniversal: '~22 min',
    priceRange: 'From $325,000s',
    inBudget: [
      { addr: 'Base 3BR/2.5BA plans', price: 'From $325K', beds: 3, baths: 2.5, sqft: '1,463+', status: 'Multiple under construction' },
    ],
    nearBudget: [],
    commission: {
      pays: true,
      rate: '2.5% – 3%',
      notes: 'Same D.R. Horton agent program as Kindred. Register on first contact.',
      rulesLevel: 'standard'
    },
    payment: {
      earnest: '$5,000 – $10,000 typical',
      downPayment: 'FHA/VA/Conventional accepted. 3.5%–20% depending on loan.',
      incentives: 'Main Street Stars: $1,000 closing credit for heroes. Rate buy-downs on select inventory. Contract by 09/30/2026 to qualify.',
      preferredLender: 'DHI Mortgage — extra incentives when used'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'D.R. Horton positions Evergreen Park as primary-residence. HOA CCR not publicly confirmed. Ask the sales office directly about STR allowance and review the HOA governing documents before closing. Long-term rental allowed.'
    },
    highlights: [
      'Closest to Disney of the six (~12 min to Magic Kingdom)',
      'Smart-home tech, quartz counters, luxury vinyl plank included',
      'Main Street Stars hero program eligible',
      '⚠️ Confirm each lot is DETACHED single-family, not attached villa'
    ],
    warning: 'Evergreen Park mixes detached homes and attached villas. Some listings are 2-story 3BR/2.5BA with 1-car garage — ask the sales office to show you only DETACHED single-family lots to match the "no apartments/townhomes" requirement.'
  },
  {
    id: 'knightsbridge',
    rank: 4,
    name: 'Knightsbridge',
    builder: 'Lennar',
    tagline: 'Premium Disney-side location with large floorplans — need to negotiate to hit budget',
    zone: 'West Kissimmee / Disney-side (34746)',
    address: '1367 Brentwood Dr, Kissimmee, FL 34746',
    link: 'https://www.lennar.com/new-homes/florida/orlando/kissimmee/knightsbridge',
    image: 'https://images.unsplash.com/photo-1592595896616-c37162298647?w=1200&q=80',
    phase: 'Under Construction — active selling',
    phaseStatus: 'UNDER CONSTRUCTION',
    phaseColor: 'active',
    distanceDisney: '~15 min',
    distanceUniversal: '~25 min',
    priceRange: '$375,000 – $479,440',
    inBudget: [
      { addr: 'Durham plan (base)', price: '$375K – $399K est.', beds: 3, baths: 2, sqft: '1,555', status: 'Available' },
    ],
    nearBudget: [
      { addr: 'Hartford plan (UC spec)', price: '$409,990', beds: 4, baths: 2, sqft: '1,936', status: 'Under Construction' },
    ],
    commission: {
      pays: 'conditional',
      rate: '2.5% – 3% (when offered)',
      notes: 'STRICTEST POLICY of all six. Lennar does NOT pay in every community — confirm in writing BEFORE first contact. Must register agent at FIRST point of contact (call, web form, visit). Must accompany buyer on first visit. Registration valid 60 days.',
      rulesLevel: 'strict'
    },
    payment: {
      earnest: '$5,000 – 5% depending on QMI or to-be-built',
      downPayment: 'FHA/VA/Conventional. Lennar Mortgage offers in-house financing.',
      incentives: "Everything's Included® package (no upgrade surprises). Rate buy-downs through Lennar Mortgage periodically.",
      preferredLender: 'Lennar Mortgage — required for most advertised incentives'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'Lennar markets Knightsbridge as primary-residence. HOA CCR not publicly confirmed — verify STR allowance with sales office and review governing documents. Long-term rental allowed.'
    },
    highlights: [
      'Closest master-plan to Walt Disney World via US-192',
      "Everything's Included®: appliances, smart-home, quartz, blinds, W/D",
      'Amenities: pool, tot lot, volleyball, walking trails',
      'Schools: Sunrise Elementary, Horizon Middle, Poinciana High'
    ]
  },
  {
    id: 'tohoqua',
    rank: 5,
    name: 'Tohoqua',
    builder: 'Pulte Homes',
    tagline: 'Largest amenity set of the six — base plans just under budget, QMI incentive active',
    zone: 'East Kissimmee (34744)',
    address: '2663 Clear Night Ave, Kissimmee, FL 34744',
    link: 'https://www.pulte.com/homes/florida/orlando/kissimmee/tohoqua-210548',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
    phase: 'Multiple phases under construction (1-4) + Tohoqua Reserve (55+)',
    phaseStatus: 'UNDER CONSTRUCTION',
    phaseColor: 'active',
    distanceDisney: '~25 min',
    distanceUniversal: '~30 min',
    priceRange: '$334,990 – $556,990',
    inBudget: [
      { addr: 'Camden plan', price: '~$385K', beds: 3, baths: 2, sqft: '1,553+', status: 'To be built' },
    ],
    nearBudget: [
      { addr: "Garden Series 40' homesites", price: '$395K – $420K', beds: 3, baths: 2, sqft: '1,600–1,800', status: 'Multiple UC' },
    ],
    commission: {
      pays: true,
      rate: '3%',
      notes: 'Pulte Realtor Rewards program active. Online sales specialists ask for agent name on initial inquiry — register your buyer BEFORE they call or fill a web form.',
      rulesLevel: 'standard'
    },
    payment: {
      earnest: '5% of base price typical for to-be-built; $5K–$10K for QMI',
      downPayment: 'FHA/VA/Conventional. Pulte Mortgage available.',
      incentives: 'QMI Promotion: contract by 4/30/2026, close by 6/30/2026 for advertised rate/credit package. Design center allowance on to-be-built.',
      preferredLender: 'Pulte Mortgage — additional credit when used'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'Tohoqua is a 730-acre primary-residence master-plan. Pulte markets to owner-occupants. Standard HOA CCRs for Pulte primary communities typically require minimum lease terms (often 6-12 months), but verify the specific Tohoqua CCR before advising the client. Long-term rental allowed.'
    },
    highlights: [
      '730-acre master-plan — largest in Kissimmee',
      'Two completed amenity centers, resort pool, fitness, tennis',
      'Planned Village Center: shops, restaurants, medical, farmers market',
      'New K-8 and high school planned within community',
      '20 floorplans — widest selection of the six'
    ]
  },
  {
    id: 'storey-creek',
    rank: 6,
    name: 'Storey Creek',
    builder: 'Lennar',
    tagline: 'Strong Disney-side location but tight inventory — move fast if client likes it',
    zone: 'West Kissimmee (34746)',
    address: '2009 Myrtle Pine St, Kissimmee, FL 34746',
    link: 'https://www.lennar.com/new-homes/florida/orlando/kissimmee/storey-creek',
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80',
    phase: 'Multiple phases selling; Manor Collection entry-tier, Estate Collection premium',
    phaseStatus: 'LIMITED INVENTORY',
    phaseColor: 'warning',
    distanceDisney: '~14 min',
    distanceUniversal: '~24 min',
    priceRange: '$236,990 (Manor start) – $540K',
    inBudget: [
      { addr: 'Manor Collection base plans', price: '$360K – $400K', beds: 3, baths: 2, sqft: '1,444–1,800', status: 'Check daily releases' },
    ],
    nearBudget: [],
    commission: {
      pays: 'conditional',
      rate: '2.5% – 3% (when offered)',
      notes: 'Same Lennar Broker Participation Policy — register at FIRST contact, accompany on first visit, get written agreement BEFORE contract. No exceptions.',
      rulesLevel: 'strict'
    },
    payment: {
      earnest: '$5,000 – 5% depending on QMI vs to-be-built',
      downPayment: 'FHA/VA/Conventional through Lennar Mortgage.',
      incentives: "Everything's Included® package. Rate buy-downs through Lennar Mortgage when advertised.",
      preferredLender: 'Lennar Mortgage — required for most incentives'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'Storey Creek is a Lennar primary-residence community with included lawn maintenance — oriented to owner-occupants. HOA CCR not publicly confirmed for STR. Verify with sales office before advising client. Long-term rental allowed.'
    },
    highlights: [
      '1,048 planned lots across Manor + Estate collections',
      'Amenities: pool, clubhouse, fitness, basketball/tennis/volleyball',
      'HOA $154–168/mo includes lawn maintenance',
      'Tax rate ~1.27% (includes CDD assessment)'
    ]
  }
];
