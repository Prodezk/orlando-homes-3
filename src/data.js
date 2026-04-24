// ============================================================
// DATOS DE LOS PROYECTOS
// Edita este archivo para actualizar precios o inventario.
// Después de editar, haz commit + push — el sitio se publica solo.
// ============================================================

export const projects = [
  {
    id: 'kindred',
    rank: 1,
    name: 'Kindred',
    builder: 'D.R. Horton',
    tagline: 'Excelente relación calidad-precio — inventario verificado en construcción, dentro del presupuesto.',
    zone: 'Este de Kissimmee (34744)',
    address: '1508 Park Side Ave, Kissimmee, FL 34744',
    link: 'https://www.drhorton.com/florida/osceola-county/kissimmee/kindred',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80',
    phase: 'Fases 3B/3C/3D en venta activa — nueva fase disponible ahora',
    phaseStatus: 'EN CONSTRUCCIÓN',
    phaseColor: 'active',
    distanceDisney: '~22 min',
    distanceUniversal: '~28 min',
    priceRange: '$351,990 – $493,665',
    inBudget: [
      { addr: '2093 Walnut Creek Dr', price: '$399,990', beds: 3, baths: 2, sqft: '1,614', status: 'En construcción' },
    ],
    nearBudget: [
      { addr: '1905 Howard Mesa Dr', price: '$407,990', beds: 3, baths: 2, sqft: '1,504', status: 'En construcción' },
      { addr: '2078 Walnut Creek Dr', price: '$414,990', beds: 3, baths: 2, sqft: '1,504', status: 'En construcción' },
      { addr: '1925 Howard Mesa Dr', price: '$414,990', beds: 3, baths: 2, sqft: '1,614', status: 'En construcción' },
    ],
    payment: {
      earnest: '$5,000 – $10,000 es lo típico en este rango de precio (1-3% del precio base).',
      downPayment: 'Efectivo, préstamo Foreign National (30–40% de enganche) o convencional si tienes crédito en EE.UU.',
      incentives: 'Programa "Main Street Stars": $1,000 de crédito para profesionales de salud, educación, militares, policía y bomberos. Promociones de reducción de tasa (rate buy-down) en inventario seleccionado.',
      preferredLender: 'DHI Mortgage (del constructor) — incentivos adicionales si se utiliza.'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'El condado de Osceola permite alquileres de corto plazo en ciertas zonas con los permisos adecuados. Kindred se vende como residencia principal y típicamente las reglas de la HOA restringen rentas menores a 6-12 meses — pero hay que confirmarlo con la oficina de ventas antes de comprar si piensas usar la casa como Airbnb/VRBO. Alquileres a largo plazo sí están permitidos.'
    },
    highlights: [
      'Comunidad planificada de ~3,500 casas rodeada de áreas de conservación',
      'Piscina tipo resort, casa club, gimnasio, voleibol de playa y parque para perros',
      'Encimeras de cuarzo, pisos vinílicos de lujo y tecnología smart-home incluida',
      'Escuelas: Neptune Elementary, Neptune Middle, Gateway High'
    ]
  },
  {
    id: 'aden-south',
    rank: 2,
    name: 'Aden South at Westview',
    builder: 'Taylor Morrison',
    tagline: 'El precio de entrada más bajo de las seis — el piso de precios queda justo debajo de tu presupuesto.',
    zone: 'Sur de Kissimmee / Poinciana (34758)',
    address: 'Westview master-plan, junto a Poinciana Pkwy, Kissimmee, FL 34758',
    link: 'https://www.taylormorrison.com/fl/orlando/kissimmee/aden-south-at-westview',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80',
    phase: 'En venta — múltiples fases en construcción activa',
    phaseStatus: 'EN CONSTRUCCIÓN',
    phaseColor: 'active',
    distanceDisney: '~18 min',
    distanceUniversal: '~25 min',
    priceRange: 'Desde $329,999',
    inBudget: [
      { addr: 'Plan Spruce (base)', price: 'Desde $329,999', beds: 3, baths: 2, sqft: '1,603', status: 'Spec disponible' },
    ],
    nearBudget: [
      { addr: 'Planes Elm / Holly', price: '$355K – $385K est.', beds: 3, baths: 2, sqft: '1,700–1,900', status: 'En construcción' },
    ],
    payment: {
      earnest: 'Típicamente 5% del precio para casas por construir; $5K–$10K para casas QMI (listas).',
      downPayment: 'Efectivo, préstamo Foreign National (30–40% de enganche) o convencional si tienes crédito en EE.UU.',
      incentives: 'Promociones de rate buy-down. Hasta $30,300 en créditos del constructor en casas spec vecinas. Crédito para el design center en casas por construir.',
      preferredLender: 'Taylor Morrison Home Funding — crédito adicional al cierre si se utiliza.'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'Westview es una comunidad maestra de 2,500 acres con varias sub-comunidades; las reglas de alquiler varían. Taylor Morrison enfoca su producto en residentes principales. Verifica el reglamento específico de Aden South con la oficina de ventas antes de comprar para alquiler vacacional. El alquiler a largo plazo está permitido.'
    },
    highlights: [
      'Comunidad maestra de 2,500 acres con humedales protegidos y senderos',
      'Amenidades: área infantil, splash park, canchas deportivas, parque de perros, jardín de mariposas monarca',
      'Acceso directo a Poinciana Pkwy — la ruta más rápida a Disney',
      'Paquetes de diseño curados "Canvas" de Taylor Morrison disponibles'
    ]
  },
  {
    id: 'evergreen-park',
    rank: 3,
    name: 'Evergreen Park',
    builder: 'D.R. Horton',
    tagline: 'La comunidad de D.R. Horton más cercana a Disney — precio de entrada bajo, pero verificar si es casa independiente.',
    zone: 'Oeste de Kissimmee / lado de Disney (34746)',
    address: 'Kissimmee, FL 34746',
    link: 'https://www.drhorton.com/florida/osceola-county/kissimmee/evergreen-park',
    image: 'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=1200&q=80',
    phase: 'En venta — 9 casas disponibles actualmente',
    phaseStatus: 'EN CONSTRUCCIÓN',
    phaseColor: 'active',
    distanceDisney: '~12 min',
    distanceUniversal: '~22 min',
    priceRange: 'Desde $325,000s',
    inBudget: [
      { addr: 'Planes base 3BR/2.5BA', price: 'Desde $325K', beds: 3, baths: 2.5, sqft: '1,463+', status: 'Varias en construcción' },
    ],
    nearBudget: [],
    payment: {
      earnest: '$5,000 – $10,000 típico.',
      downPayment: 'Efectivo, préstamo Foreign National (30–40% de enganche) o convencional si tienes crédito en EE.UU.',
      incentives: 'Programa "Main Street Stars": $1,000 de crédito al cierre. Reducción de tasa en inventario seleccionado. Contratar antes del 30/09/2026 para calificar.',
      preferredLender: 'DHI Mortgage — incentivos adicionales si se utiliza.'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'D.R. Horton presenta Evergreen Park como residencia principal. El reglamento de la HOA no está confirmado públicamente. Pregunta a la oficina de ventas sobre alquiler de corto plazo y revisa los documentos antes del cierre. El alquiler a largo plazo está permitido.'
    },
    highlights: [
      'La más cercana a Disney de las seis (~12 min a Magic Kingdom)',
      'Tecnología smart-home, encimeras de cuarzo, pisos vinílicos incluidos',
      'Elegible para programa "Main Street Stars"',
      '⚠️ Confirmar que el lote sea casa INDEPENDIENTE, no villa adjunta'
    ],
    warning: 'Evergreen Park mezcla casas independientes y villas adjuntas. Algunas publicaciones son de 2 pisos, 3BR/2.5BA con garaje de 1 carro — pide a la oficina de ventas que te muestre solo lotes INDEPENDIENTES para cumplir con tu criterio de "no townhome".'
  },
  {
    id: 'knightsbridge',
    rank: 4,
    name: 'Knightsbridge',
    builder: 'Lennar',
    tagline: 'Ubicación premium cerca de Disney con planos amplios — hay que negociar para encajar en presupuesto.',
    zone: 'Oeste de Kissimmee / lado de Disney (34746)',
    address: '1367 Brentwood Dr, Kissimmee, FL 34746',
    link: 'https://www.lennar.com/new-homes/florida/orlando/kissimmee/knightsbridge',
    image: 'https://images.unsplash.com/photo-1592595896616-c37162298647?w=1200&q=80',
    phase: 'En construcción — venta activa',
    phaseStatus: 'EN CONSTRUCCIÓN',
    phaseColor: 'active',
    distanceDisney: '~15 min',
    distanceUniversal: '~25 min',
    priceRange: '$375,000 – $479,440',
    inBudget: [
      { addr: 'Plan Durham (base)', price: '$375K – $399K est.', beds: 3, baths: 2, sqft: '1,555', status: 'Disponible' },
    ],
    nearBudget: [
      { addr: 'Plan Hartford (spec UC)', price: '$409,990', beds: 4, baths: 2, sqft: '1,936', status: 'En construcción' },
    ],
    payment: {
      earnest: '$5,000 – 5% del precio, dependiendo si es casa lista (QMI) o por construir.',
      downPayment: 'Efectivo, préstamo Foreign National (30–40% de enganche) o convencional si tienes crédito en EE.UU. Lennar Mortgage ofrece financiamiento interno.',
      incentives: 'Paquete "Everything\'s Included®": sin sorpresas de upgrades. Reducción de tasa periódica a través de Lennar Mortgage.',
      preferredLender: 'Lennar Mortgage — requerido para la mayoría de los incentivos anunciados.'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'Lennar presenta Knightsbridge como residencia principal. El reglamento de la HOA no está confirmado públicamente — verificar con la oficina de ventas antes de comprar si piensas usar la casa como alquiler vacacional. El alquiler a largo plazo está permitido.'
    },
    highlights: [
      'Comunidad maestra más cercana a Walt Disney World por US-192',
      '"Everything\'s Included®": electrodomésticos, smart-home, cuarzo, persianas, lavadora/secadora',
      'Amenidades: piscina, área infantil, voleibol, senderos',
      'Escuelas: Sunrise Elementary, Horizon Middle, Poinciana High'
    ]
  },
  {
    id: 'tohoqua',
    rank: 5,
    name: 'Tohoqua',
    builder: 'Pulte Homes',
    tagline: 'El mayor conjunto de amenidades de las seis — planes base apenas debajo del presupuesto, con promoción QMI activa.',
    zone: 'Este de Kissimmee (34744)',
    address: '2663 Clear Night Ave, Kissimmee, FL 34744',
    link: 'https://www.pulte.com/homes/florida/orlando/kissimmee/tohoqua-210548',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80',
    phase: 'Múltiples fases en construcción (1-4) + Tohoqua Reserve (55+)',
    phaseStatus: 'EN CONSTRUCCIÓN',
    phaseColor: 'active',
    distanceDisney: '~25 min',
    distanceUniversal: '~30 min',
    priceRange: '$334,990 – $556,990',
    inBudget: [
      { addr: 'Plan Camden', price: '~$385K', beds: 3, baths: 2, sqft: '1,553+', status: 'Por construir' },
    ],
    nearBudget: [
      { addr: "Garden Series, lotes de 40'", price: '$395K – $420K', beds: 3, baths: 2, sqft: '1,600–1,800', status: 'Varias en construcción' },
    ],
    payment: {
      earnest: '5% del precio base es típico para casas por construir; $5K–$10K para casas QMI.',
      downPayment: 'Efectivo, préstamo Foreign National (30–40% de enganche) o convencional si tienes crédito en EE.UU. Pulte Mortgage disponible.',
      incentives: 'Promoción QMI: contratar antes del 30/04/2026 y cerrar antes del 30/06/2026 para el paquete de tasa/crédito anunciado. Crédito para el design center en casas por construir.',
      preferredLender: 'Pulte Mortgage — crédito adicional si se utiliza.'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'Tohoqua es una comunidad maestra de 730 acres para residencia principal. Pulte se enfoca en dueños-ocupantes. Típicamente el reglamento de la HOA requiere arrendamientos mínimos (6-12 meses), pero confirma antes de comprar si piensas usar la casa como Airbnb/VRBO. El alquiler a largo plazo está permitido.'
    },
    highlights: [
      'Comunidad maestra de 730 acres — la más grande de Kissimmee',
      'Dos centros de amenidades completos: piscina resort, gimnasio, tenis',
      'Village Center planificado: tiendas, restaurantes, clínicas, mercado de agricultores',
      'Nueva escuela K-8 y preparatoria planificadas dentro de la comunidad',
      '20 planos disponibles — la selección más amplia de las seis'
    ]
  },
  {
    id: 'storey-creek',
    rank: 6,
    name: 'Storey Creek',
    builder: 'Lennar',
    tagline: 'Excelente ubicación cerca de Disney pero inventario limitado — moverse rápido si al cliente le gusta.',
    zone: 'Oeste de Kissimmee (34746)',
    address: '2009 Myrtle Pine St, Kissimmee, FL 34746',
    link: 'https://www.lennar.com/new-homes/florida/orlando/kissimmee/storey-creek',
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80',
    phase: 'Múltiples fases en venta; Colección Manor (entrada), Colección Estate (premium)',
    phaseStatus: 'INVENTARIO LIMITADO',
    phaseColor: 'warning',
    distanceDisney: '~14 min',
    distanceUniversal: '~24 min',
    priceRange: '$236,990 (inicio Manor) – $540K',
    inBudget: [
      { addr: 'Colección Manor, planes base', price: '$360K – $400K', beds: 3, baths: 2, sqft: '1,444–1,800', status: 'Revisar lanzamientos diarios' },
    ],
    nearBudget: [],
    payment: {
      earnest: '$5,000 – 5% del precio, dependiendo si es casa QMI o por construir.',
      downPayment: 'Efectivo, préstamo Foreign National (30–40% de enganche) o convencional si tienes crédito en EE.UU. A través de Lennar Mortgage.',
      incentives: 'Paquete "Everything\'s Included®". Reducciones de tasa a través de Lennar Mortgage cuando se anuncian.',
      preferredLender: 'Lennar Mortgage — requerido para la mayoría de incentivos.'
    },
    shortTerm: {
      allowed: 'unverified',
      detail: 'Storey Creek es una comunidad Lennar de residencia principal con mantenimiento de jardín incluido — orientada a dueños-ocupantes. El reglamento de la HOA no está confirmado públicamente respecto a STR. Verifica con la oficina de ventas antes de comprar si piensas usar la casa como alquiler vacacional. El alquiler a largo plazo está permitido.'
    },
    highlights: [
      '1,048 lotes planificados entre las colecciones Manor y Estate',
      'Amenidades: piscina, casa club, gimnasio, canchas de básquet/tenis/voleibol',
      'HOA $154–168/mes incluye mantenimiento de jardín',
      'Tasa de impuestos ~1.27% (incluye evaluación CDD)'
    ]
  }
];
