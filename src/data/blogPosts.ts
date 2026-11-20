export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  metaDescription: string;
  publishedAt: string;
  readTime: string;
  category: string;
  author: string;
  excerpt: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'taxi-barcelona-24-hores',
    title:
      'Taxi a Barcelona 24 hores: trasllats a l’Aeroport del Prat, estacions i tota l’Àrea Metropolitana',
    subtitle:
      'Guia completa de transport privat i taxi 24/7 a Barcelona, L’Hospitalet de Llobregat i connexions amb l’Aeroport del Prat i Sants.',
    metaDescription:
      'Guia oficial de transport i taxi 24 hores a Barcelona, L’Hospitalet de Llobregat i Àrea Metropolitana. Trasllats a l’Aeroport Josep Tarradellas Barcelona-El Prat, Sants Estació i contacte directe per WhatsApp.',
    publishedAt: '05 Setembre 2026',
    readTime: '6 min de lectura',
    category: 'Servei 24h & Aeroport',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Moure’s per Barcelona i la seva àrea metropolitana exigeix un transport ràpid, segur i disponible les 24 hores del dia. Descobreix la guia completa per trasllats a l’Aeroport del Prat (T1 i T2), Sants Estació, hotels i viatges interurbans.',
    tags: ['Aeroport El Prat', 'Taxi 24h', 'L’Hospitalet', 'Sants Estació', 'WhatsApp Taxi'],
  },
  {
    slug: 'tarifes-taxi-barcelona-aeroport-el-prat',
    title:
      'Tarifes de Taxi a Barcelona 2026 i Trasllats a l’Aeroport del Prat (T1 i T2): Com calcular el preu i reservar sense sorpreses',
    subtitle:
      'Guia oficial de preus de taxi a Barcelona, suplements de l’Aeroport i Sants, comparativa amb VTC i com demanar un pressupost transparent per WhatsApp.',
    metaDescription:
      'Descobreix quant costa un taxi des de l’Aeroport del Prat fins a Barcelona el 2026. Tarifes oficials AMB (T-1, T-2, T-3, T-4), suplements d’aeroport, temps de viatge per barris i consells d’estalvi amb RodaTaxi.',
    publishedAt: '06 Setembre 2026',
    readTime: '8 min de lectura',
    category: 'Tarifes & Consells',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Planifiques el teu trasllat entre l’Aeroport Josep Tarradellas Barcelona-El Prat i qualsevol punt de Barcelona o L’Hospitalet? Coneix les tarifes oficials de l’AMB, els suplements exactes, les diferències davant les VTC i com obtenir una tarifa estimada clara abans de viatjar.',
    tags: ['Tarifes Taxi Barcelona', 'Preu Taxi Aeroport', 'Terminal T1 T2', 'Suplements AMB', 'Taxi vs VTC'],
  },
  {
    slug: 'taxi-aeropuerto-barcelona',
    title: 'Taxi al Aeropuerto de Barcelona: Todo lo que Necesitas Saber en 2026',
    subtitle:
      'Guía completa sobre terminales T1 y T2, tarifas y precio cerrado, ventajas frente al transporte público y traslados directos desde L’Hospitalet, Cornellà y Barcelona.',
    metaDescription:
      'Descubre todo sobre el taxi aeropuerto barcelona en 2026: diferencias entre terminales T1 y T2, tarifas oficiales y precio cerrado, reserva rápida por WhatsApp y cobertura en L’Hospitalet, Cornellà y Esplugues.',
    publishedAt: '16 Septiembre 2026',
    readTime: '9 min de lectura',
    category: 'Aeropuerto & Tarifas',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Planifica tu viaje al Aeropuerto Josep Tarradellas Barcelona-El Prat. Descubre las diferencias entre la T1 y la T2, cómo conseguir un precio cerrado sin sorpresas en el taxímetro y por qué el taxi oficial es la opción más rápida y cómoda.',
    tags: [
      'taxi aeropuerto barcelona',
      'Terminal T1',
      'Terminal T2',
      'Precio Fijo Aeropuerto',
      'L’Hospitalet Aeropuerto',
      'WhatsApp Taxi',
    ],
  },
  {
    slug: 'taxi-lhospitalet-de-llobregat',
    title: 'Taxi en L\'Hospitalet de Llobregat: Servicio 24h para Todos los Barrios',
    subtitle:
      'Servicio prioritario 24/7 con recogida en 3-5 minutos en Bellvitge, Collblanc, Santa Eulàlia, Gornal, traslados a Fira Gran Via y enlace exprés con el Aeropuerto El Prat.',
    metaDescription:
      'Servicio oficial de taxi l\'hospitalet de llobregat 24 horas. Recogida rápida en Bellvitge, Collblanc, Santa Eulàlia y Gornal. Traslados a Fira Gran Via y Aeropuerto El Prat por WhatsApp.',
    publishedAt: '16 Septiembre 2026',
    readTime: '8 min de lectura',
    category: 'L’Hospitalet 24h',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Con base central en Passatge de Milans, RodaTaxi ofrece la respuesta más rápida en taxi en L’Hospitalet de Llobregat: cobertura en todos los distritos, atención médica urgente en Bellvitge y traslados a Fira Gran Via.',
    tags: [
      'taxi l\'hospitalet de llobregat',
      'Bellvitge',
      'Collblanc',
      'Santa Eulàlia',
      'Fira Gran Via',
      'Taxi 24h',
    ],
  },
  {
    slug: 'taxi-barcelona-precio-fijo',
    title: 'Precio Fijo en Taxi Barcelona: Sin Sorpresas, Sin Taxímetro',
    subtitle:
      'Conoce la Tarifa T-3 oficial del AMB: cómo funciona el taxi con precio cerrado, comparativa frente a taxímetro y plataformas VTC, rutas al aeropuerto y presupuesto inmediato por WhatsApp.',
    metaDescription:
      'Descubre las ventajas del taxi barcelona precio fijo: viaja sin sorpresas ni sobrecostes con la Tarifa T-3 oficial. Comparativa con taxímetro tradicional, traslados al aeropuerto y presupuesto por WhatsApp.',
    publishedAt: '16 Septiembre 2026',
    readTime: '8 min de lectura',
    category: 'Tarifas & Consejos',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Viaja con la total tranquilidad de conocer el importe exacto antes de subirte al vehículo. Descubre cómo la Tarifa T-3 de precio cerrado protege tu bolsillo frente a atascos o tarifas dinámicas abusivas.',
    tags: [
      'taxi barcelona precio fijo',
      'Tarifa T-3 AMB',
      'Sin Taxímetro',
      'Presupuesto Cerrado',
      'Taxi Aeropuerto',
      'Transparencia',
    ],
  },
  {
    slug: 'taxi-barcelona-estacion-sants',
    title: 'Taxi Estación de Sants Barcelona: Conexiones AVE, Aeropuerto y Tarifas 2026',
    subtitle:
      'Guía práctica para viajar desde la Estación de Barcelona-Sants: paradas oficiales de recogida, traslados directos al Aeropuerto El Prat y reserva sin colas.',
    metaDescription:
      'Servicio de taxi estación de sants barcelona 24 horas. Recogida directa en salidas AVE y Cercanías (Plaça Països Catalans y Joan Peiró). Enlace exprés al Aeropuerto El Prat.',
    publishedAt: '28 Septiembre 2026',
    readTime: '7 min de lectura',
    category: 'Estaciones & AVE',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      '¿Llegas en AVE a Barcelona o necesitas coger un tren en Sants con prisas? Evita las largas colas en las paradas exteriores reservando con antelación tu taxi oficial con precio transparente y recogida en el punto exacto.',
    tags: [
      'taxi estacion sants',
      'taxi ave barcelona',
      'sants al aeropuerto',
      'reserva taxi sants',
      'parada taxi sants',
      'traslado renfe barcelona',
    ],
  },
  {
    slug: 'taxi-fira-barcelona-gran-via',
    title: 'Taxi a Fira de Barcelona Gran Via i Montjuïc: Transport per a Congressos i Negocis',
    subtitle:
      'Servei prioritari de taxi corporatiu per a esdeveniments, MWC, Alimentaria i fires a L’Hospitalet de Llobregat i Barcelona: trasllats a hotels, aeroport i facturació.',
    metaDescription:
      'Taxi oficial per a Fira de Barcelona Gran Via i Montjuïc. Trasllats ràpids a l’Aeroport El Prat i hotels executius. Reserva per WhatsApp, tarifa regulada i factura oficial amb IVA.',
    publishedAt: '28 Setembre 2026',
    readTime: '8 min de lectura',
    category: 'Negocis & Fira Gran Via',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Durant els grans congressos com el Mobile World Congress o Alimentaria, moure’s entre Fira Gran Via (L’Hospitalet), els hotels de Barcelona i l’Aeroport El Prat requereix un servei de taxi prioritari sense demores.',
    tags: [
      'taxi fira barcelona',
      'fira gran via',
      'taxi mwc barcelona',
      'taxi congressos',
      'l’hospitalet fira',
      'trasllat executiu',
    ],
  },
  {
    slug: 'taxi-gran-capacitat-barcelona-7-8-places',
    title: 'Taxi de Gran Capacitat a Barcelona (7 i 8 Places): Monovolums per a Famílies i Grups',
    subtitle:
      'Viatja amb tota la família o grup en un sol vehicle ampli amb gran maleter: trasllats directes a l’Aeroport del Prat, Port de Creuers i estacions sense pagar dos taxis.',
    metaDescription:
      'Reserva el teu taxi de gran capacitat a Barcelona de 7 i 8 places. Furgonetes i monovolums oficials per a famílies, equipatge voluminós i trasllats al Port i Aeroport.',
    publishedAt: '28 Setembre 2026',
    readTime: '7 min de lectura',
    category: 'Gran Capacitat & Grups',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Viatjar en grup o amb molt d’equipatge no ha de significar contractar dos vehicles separats. Els taxis monovolum de 7 i 8 places de RodaTaxi ofereixen màxim confort, cadiretes infantils sota petició i estalvi garantit.',
    tags: [
      'taxi gran capacitat barcelona',
      'taxi 7 places',
      'taxi 8 places',
      'furgoneta taxi aeroport',
      'taxi per a grups',
      'monovolum barcelona',
    ],
  },
  {
    slug: 'taxi-puerto-barcelona-cruceros',
    title: 'Taxi al Puerto de Barcelona: Terminales de Cruceros, Moll Adossat y Conexión Aeropuerto',
    subtitle:
      'Todo lo que necesitas para tu embarque o desembarque de crucero en Barcelona: paradas en Moll Adossat, suplementos oficiales AMB, tiempos de trayecto y recogida sin esperas.',
    metaDescription:
      'Taxi oficial puerto de barcelona cruceros y Moll Adossat. Traslados directos entre el puerto, el Aeropuerto El Prat y la Estación de Sants con tarifa regulada y reserva por WhatsApp.',
    publishedAt: '28 Septiembre 2026',
    readTime: '8 min de lectura',
    category: 'Puerto & Cruceros',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Barcelona es la capital europea de los cruceros. Si desembarcas en el Moll Adossat o vas a embarcar en tu crucero de vacaciones, te explicamos cómo funciona el servicio de taxi oficial, las tarifas y cómo evitar las colas masivas.',
    tags: [
      'taxi puerto barcelona',
      'taxi cruceros barcelona',
      'moll adossat taxi',
      'puerto al aeropuerto barcelona',
      'suplemento puerto amb',
      'traslado cruceros',
    ],
  },
  {
    slug: 'taxi-nocturn-barcelona-caps-de-setmana',
    title: 'Taxi Nocturn a Barcelona i L’Hospitalet: Servei Segur de Matinada i Caps de Setmana',
    subtitle:
      'Mobilitat fiable les 24 hores per a oci nocturn, urgències a l’Hospital de Bellvitge i tornades segures a casa: guia de la Tarifa T-2 nocturna i temps d’arribada.',
    metaDescription:
      'Servei oficial de taxi nocturn a Barcelona i L’Hospitalet de Llobregat. Desplaçaments segurs de matinada, urgències sanitàries i oci nocturn amb la Tarifa T-2 oficial de l’AMB.',
    publishedAt: '28 Setembre 2026',
    readTime: '7 min de lectura',
    category: 'Servei Nocturn 24h',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Tornar a casa de matinada després d’una nit de concert, teatre o festa, o acudir d’urgència a l’Hospital de Bellvitge requereix un servei de confiança immediat. Coneix com funciona la tarifa nocturna i la garantia de seguretat del taxi.',
    tags: [
      'taxi nocturn barcelona',
      'taxi nit barcelona',
      'taxi matinada hospitalet',
      'tarifa nocturna t2',
      'seguretat taxi nit',
      'urgencies bellvitge',
    ],
  },
  {
    slug: 'taxi-hospital-bellvitge-barcelona',
    title: 'Taxi a l’Hospital de Bellvitge i ICO: Servei Sanitari Urgent en 3-5 Minuts',
    subtitle:
      'Connexió immediata amb el complex sanitari de Bellvitge i l’Institut Català d’Oncologia: recollida a consultes externes, altes hospitalàries i urgències 24h.',
    metaDescription:
      'Servei oficial de taxi a l’hospital de bellvitge i ICO Duran i Reynals. Recollida en 3-5 minuts a urgències i consultes. Factura oficial per a mútues mèdiques.',
    publishedAt: '28 Setembre 2026',
    readTime: '7 min de lectura',
    category: 'Salut & Hospitals',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Amb base al Passatge de Milans, RodaTaxi ofereix la resposta més ràpida a l’Hospital de Bellvitge: arribada en només 3 a 5 minuts per a urgències, altes hospitalàries i tractaments periòdics.',
    tags: [
      'taxi hospital bellvitge',
      'taxi urgencies bellvitge',
      'hospital de bellvitge',
      'ico duran i reynals',
      'taxi sanitari hospitalet',
      'parada taxi bellvitge',
    ],
  },
  {
    slug: 'taxi-barcelona-sitges-costa-garraf',
    title: 'Taxi de Barcelona a Sitges y Costa del Garraf: Rutas C-32, Tarifas y Traslados',
    subtitle:
      'Guía completa para viajar entre Barcelona, el Aeropuerto El Prat y Sitges: comparativa entre autopista C-32 de peaje y Costas del Garraf, tarifas y Festival de Cine.',
    metaDescription:
      'Reserva tu taxi barcelona sitges 24 horas. Traslados directos desde el Aeropuerto El Prat y centro de Barcelona por autopista C-32. Presupuesto cerrado por WhatsApp.',
    publishedAt: '28 Septiembre 2026',
    readTime: '8 min de lectura',
    category: 'Interurbano & Costa',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      '¿Viajas a Sitges por vacaciones, negocios o para el Festival de Cine? Descubre los tiempos reales de viaje, cómo evitar las curvas del Garraf por la C-32 y los precios estimados sin sorpresas.',
    tags: [
      'taxi barcelona sitges',
      'taxi aeropuerto sitges',
      'precio taxi sitges',
      'autopista garraf c32',
      'sitges film festival taxi',
      'traslado costa garraf',
    ],
  },
  {
    slug: 'taxi-camp-nou-spotify-estadio-olimpic',
    title: 'Taxi al Spotify Camp Nou y Estadi Olímpic de Montjuïc: Partidos y Conciertos',
    subtitle:
      'Cómo llegar y salir sin colapsos de los eventos del FC Barcelona y macroconciertos: accesos autorizados para taxi oficial, puntos de encuentro despejados y tarifas.',
    metaDescription:
      'Taxi oficial spotify camp nou y estadi olímpic montjuïc. Acceso prioritario autorizado en días de partido del Barça y conciertos. Recogida coordinada por WhatsApp.',
    publishedAt: '28 Septiembre 2026',
    readTime: '8 min de lectura',
    category: 'Eventos & Deportes',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Ir al Camp Nou o al Estadi Olímpic Lluís Companys en taxi oficial te ahorra las masificaciones del metro. Te explicamos los puntos de bajada preferente y la mejor estrategia de recogida.',
    tags: [
      'taxi camp nou barcelona',
      'taxi estadi olimpic',
      'taxi concierto montjuic',
      'taxi partido barca',
      'spotify camp nou',
      'salida estadio barcelona',
    ],
  },
  {
    slug: 'taxi-barcelona-girona-costa-brava',
    title: 'Taxi de Barcelona a Girona i Costa Brava: Lloret, Tossa, Platja d’Aro i Begur',
    subtitle:
      'Trasllats interurbans directes porta a porta des de Barcelona i l’Aeroport El Prat a les millors platges de la Costa Brava i l’Aeroport de Girona (GRO).',
    metaDescription:
      'Taxi oficial de barcelona a girona i costa brava (Lloret de Mar, Tossa, Platja d’Aro, Begur). Trasllat directe des de l’Aeroport El Prat amb preu tancat per WhatsApp.',
    publishedAt: '28 Setembre 2026',
    readTime: '8 min de lectura',
    category: 'Costa Brava & Girona',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Evita transbordaments pesats de tren i autobús cap a la Costa Brava. Viatja amb equipatge voluminós directament a la recepció del teu hotel o vil·la amb un pressupost tancat.',
    tags: [
      'taxi barcelona girona',
      'taxi costa brava',
      'taxi lloret de mar',
      'taxi tossa de mar',
      'aeroport girona gro',
      'taxi platja d aro',
    ],
  },
  {
    slug: 'taxi-adaptat-pmr-barcelona-mobilitat-reduida',
    title: 'Eurotaxi a Barcelona i L’Hospitalet: Taxi Adaptat PMR per a Cadira de Rodes',
    subtitle:
      'Mobilitat accessible sense barreres: vehicles homologats amb rampa posterior i ancoratges de 4 punts, a la mateixa tarifa oficial de l’AMB sense cap recàrrec.',
    metaDescription:
      'Reserva el teu eurotaxi o taxi adaptat PMR a Barcelona i L’Hospitalet de Llobregat. Rampa homologada per a cadira de rodes i mateixa tarifa oficial AMB sense suplements.',
    publishedAt: '28 Setembre 2026',
    readTime: '7 min de lectura',
    category: 'Mobilitat Accessible',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'L’accessibilitat universal és un dret. Els Eurotaxis de RodaTaxi compten amb rampa abatible suau i subjecció reglamentària per viatjar amb màxim confort i sense cap suplement de preu.',
    tags: [
      'taxi adaptat barcelona',
      'eurotaxi barcelona',
      'taxi cadira de rodes',
      'taxi pmr hospitalet',
      'mobilitat reduida taxi',
      'taxi accessible el prat',
    ],
  },
  {
    slug: 'taxi-aeropuerto-barcelona-madrugada',
    title: 'Taxi al Aeropuerto de Barcelona de Madrugada: Vuelos a Primera Hora sin Estrés',
    subtitle:
      'Garantía de puntualidad a las 4:00 AM y 5:00 AM: por qué no arriesgar tu vuelo con el NitBus, tiempos de llegada a las terminales T1 y T2 y reserva anticipada.',
    metaDescription:
      'Taxi oficial aeropuerto barcelona de madrugada para vuelos a primera hora (4:00 AM - 6:30 AM). Recogida puntual garantizada en tu portal con reserva previa por WhatsApp.',
    publishedAt: '28 Septiembre 2026',
    readTime: '7 min de lectura',
    category: 'Aeropuerto & Tarifas',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Tener un vuelo a las 6:00 de la mañana no tiene por qué quitarte el sueño. Descubre cómo asegurar tu recogida puntual en la puerta de casa y llegar al aeropuerto en solo 15 minutos.',
    tags: [
      'taxi aeropuerto barcelona madrugada',
      'taxi vuelo primera hora',
      'taxi 4 am barcelona el prat',
      'nitbus vs taxi aeropuerto',
      'reserva madrugada taxi',
      'taxi el prat 24h',
    ],
  },
  {
    slug: 'taxi-sagrada-familia-park-guell-tours',
    title: 'Taxi de Sagrada Família a Park Güell: El Acceso Llano que Evita las Cuestas',
    subtitle:
      'Conecta las dos obras cumbres de Gaudí en solo 12 minutos: el truco de la entrada por Carretera del Carmel, paradas oficiales y tarifas para visitas turísticas.',
    metaDescription:
      'Taxi directo de sagrada família a park güell en 12 minutos. Evita las empinadas cuestas del metro entrando por Carretera del Carmel. Tarifas oficiales AMB y paradas.',
    publishedAt: '28 Septiembre 2026',
    readTime: '7 min de lectura',
    category: 'Turismo & Rutas',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Subir al Park Güell a pie desde el metro es agotador. Te explicamos cómo el taxi oficial te deja en la puerta superior sin cuestas y te permite conectar Sagrada Família en 12 minutos.',
    tags: [
      'taxi sagrada familia park guell',
      'como ir de sagrada familia a park guell',
      'acceso llano park guell',
      'taxi gaudi barcelona',
      'parada taxi sagrada familia',
      'ruta modernista taxi',
    ],
  },
  {
    slug: 'taxi-aeroport-tarragona-portaventura',
    title: 'Taxi de l’Aeroport de Barcelona a PortAventura World, Salou i Cambrils',
    subtitle:
      'Comença les vacances familiars sense complicacions: trasllat directe de l’Aeroport El Prat als hotels de PortAventura, Ferrari Land i Salou amb cadiretes de nadó.',
    metaDescription:
      'Servei oficial de taxi de l’aeroport de barcelona a portaventura world i Salou. Trasllats familiars directes en monovolums de 7 i 8 places amb cadiretes gratuïtes.',
    publishedAt: '28 Setembre 2026',
    readTime: '8 min de lectura',
    category: 'Famílies & Oci',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Viatjar amb nens i maletes a PortAventura en transport públic pot esgotar a tothom. Un taxi directe des de l’Aeroport del Prat et deixa a la recepció del teu hotel en només 55 minuts.',
    tags: [
      'taxi aeroport portaventura',
      'taxi barcelona salou',
      'preu taxi portaventura',
      'ferrari land taxi',
      'cambrils taxi aeroport',
      'monovolum portaventura',
    ],
  },
  {
    slug: 'taxi-mascotas-barcelona-pet-friendly',
    title: 'Taxi para Mascotas en Barcelona: Viaja con tu Perro o Gato sin Suplementos',
    subtitle:
      'Servicio 100% pet-friendly en Barcelona y L’Hospitalet: normativa del AMB, traslados urgentes al Hospital Veterinario de Bellvitge y consejos de seguridad vial.',
    metaDescription:
      'Taxi oficial para mascotas en Barcelona y L’Hospitalet. Conductores pet friendly, vehículos equipados con protector y traslados al Hospital Veterinario Bellvitge sin recargos.',
    publishedAt: '28 Septiembre 2026',
    readTime: '7 min de lectura',
    category: 'Mascotas & Pet-Friendly',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'En RodaTaxi tus animales de compañía son bienvenidos. Viaja con tu perro o gato sin suplementos de precio y con la tranquilidad de contar con conductores que aman a los animales.',
    tags: [
      'taxi mascotas barcelona',
      'taxi pet friendly barcelona',
      'viajar con perro taxi barcelona',
      'urgencias veterinarias bellvitge',
      'taxi animales hospitalet',
      'normativa amb mascotas',
    ],
  },
  {
    slug: 'taxi-empreses-facturacio-amb-barcelona',
    title: 'Taxi per a Empreses a Barcelona: Facturació Mensual i Deducció de l’IVA',
    subtitle:
      'Optimitza la mobilitat corporativa del teu negoci: compte d’empresa sense avançar diners, factures oficials detallades per a l’AEAT i trasllats VIP a Fira Gran Via.',
    metaDescription:
      'Servei de taxi per a empreses i autònoms a Barcelona i L’Hospitalet. Factura mensual unificada amb IVA deduïble, compte corporatiu i trasllats executius a Fira Gran Via.',
    publishedAt: '28 Setembre 2026',
    readTime: '8 min de lectura',
    category: 'Empreses & Corporatiu',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Elimina les feixugues notes de despeses de taxi. Centralitza tots els trasllats del teu equip en una sola factura mensual amb el 10% d’IVA deduïble i atenció prioritària.',
    tags: [
      'taxi per a empreses barcelona',
      'deduccio iva taxi',
      'compte corporatiu taxi',
      'factura mensual taxi hospitalet',
      'trasllats vip empreses',
      'mobilitat corporativa amb',
    ],
  },
  {
    slug: 'taxi-badalona-sant-adria-santa-coloma',
    title:
      'Taxi a Badalona, Sant Adrià de Besòs i Santa Coloma de Gramenet: Cobertura 24h al Barcelonès Nord',
    subtitle:
      'Guia de transport al Barcelonès Nord: connexió ràpida amb l’Hospital Can Ruti, trasllats directes a l’Aeroport El Prat i desplaçaments pel Fòrum i B-20.',
    metaDescription:
      'Servei oficial de taxi a Badalona, Sant Adrià de Besòs i Santa Coloma de Gramenet 24 hores. Trasllats a Can Ruti, Aeroport El Prat i Barcelona ciutat. Reserva per WhatsApp.',
    publishedAt: '29 Setembre 2026',
    readTime: '8 min de lectura',
    category: 'Barcelonès Nord & Vallès',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Descobreix la guia completa de taxi per a Badalona, Sant Adrià de Besòs i Santa Coloma. Tarifes orientatives a l’aeroport, recollides a Can Ruti i viatges nocturns ràpids per les Rondes.',
    tags: [
      'taxi Badalona',
      'taxi Badalona Barcelona',
      'taxi Sant Adrià de Besòs',
      'taxi Santa Coloma de Gramenet',
      'taxi Can Ruti',
      'aeroport El Prat taxi',
    ],
  },
  {
    slug: 'taxi-cornella-esplugues-sant-just',
    title:
      'Taxi en Cornellà, Esplugues de Llobregat y Sant Just Desvern: Servicio Rápido 24 Horas',
    subtitle:
      'Tu taxi oficial en 3 a 5 minutos: traslados al Hospital Sant Joan de Déu, RCDE Stadium, centros corporativos y conexión exprés con el Aeropuerto El Prat.',
    metaDescription:
      'Taxi oficial en Cornellà de Llobregat, Esplugues y Sant Just Desvern 24h. Recogida inmediata en 3-5 min, traslados al Hospital Sant Joan de Déu y Aeropuerto El Prat.',
    publishedAt: '29 Septiembre 2026',
    readTime: '8 min de lectura',
    category: 'Baix Llobregat & Costa',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Conexión inmediata en el eje Cornellà-Esplugues-Sant Just. Cómo llegar al Hospital Sant Joan de Déu, tarifas al aeropuerto desde Cornellà y salidas del RCDE Stadium sin demoras.',
    tags: [
      'taxi Cornellà',
      'taxi Cornellà Barcelona',
      'taxi Esplugues de Llobregat',
      'taxi Sant Just Desvern',
      'taxi Sant Joan de Deu',
      'taxi RCDE Stadium',
    ],
  },
  {
    slug: 'taxi-sant-cugat-cerdanyola-valles',
    title:
      'Taxi a Sant Cugat del Vallès i Cerdanyola: Connexió Directa amb Barcelona i l’Aeroport',
    subtitle:
      'Servei interurbà d’alta velocitat pels Túnels de Vallvidrera: trasllats al Campus UAB Bellaterra, parcs empresarials de Sant Cugat i viatges a El Prat.',
    metaDescription:
      'Servei oficial de taxi a Sant Cugat del Vallès i Cerdanyola del Vallès 24h. Trasllats per Túnels de Vallvidrera a Barcelona, UAB Bellaterra i Aeroport El Prat.',
    publishedAt: '29 Setembre 2026',
    readTime: '9 min de lectura',
    category: 'Barcelonès Nord & Vallès',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'Viatja entre el Vallès Occidental i Barcelona en menys de 20 minuts. Informació sobre peatges dels Túnels de Vallvidrera, compte per a empreses a Can Sant Joan i trasllats universitaris a la UAB.',
    tags: [
      'taxi Sant Cugat',
      'taxi Sant Cugat Barcelona',
      'taxi Cerdanyola del Vallès',
      'taxi UAB Bellaterra',
      'taxi Tunels de Vallvidrera',
      'taxi empreses Sant Cugat',
    ],
  },
  {
    slug: 'taxi-castelldefels-gava-viladecans',
    title:
      'Taxi en Castelldefels, Gavà y Viladecans: Conexión Playa, Outlets y Aeropuerto',
    subtitle:
      'Traslados puerta a puerta en la costa sur: acceso rápido por C-31 y C-32 a Barcelona, Viladecans The Style Outlets, playas de Castelldefels y aeropuerto en 10 minutos.',
    metaDescription:
      'Servicio oficial de taxi en Castelldefels, Gavà y Viladecans 24h. Traslados rápidos al Aeropuerto El Prat (10 min), Barcelona ciudad y playas. Monovolumen para maletas y familias.',
    publishedAt: '29 Septiembre 2026',
    readTime: '8 min de lectura',
    category: 'Baix Llobregat & Costa',
    author: 'Equipo RodaTaxi Barcelona',
    excerpt:
      'Moverse entre Castelldefels Playa, Gavà Mar y Viladecans nunca fue tan sencillo. Tarifas de taxi al aeropuerto desde 18€, vehículos de 7 y 8 plazas para grupos y servicio nocturno.',
    tags: [
      'taxi Castelldefels',
      'taxi Barcelona to Castelldefels',
      'taxi Gavà',
      'taxi Gavà Barcelona',
      'taxi Viladecans',
      'taxi Viladecans Barcelona',
    ],
  },
  {
    slug: 'taxi-el-prat-de-llobregat-hospitalet',
    title:
      'Taxi al Prat de Llobregat i L’Hospitalet: Mobilitat Immediata entre Terminals i Granvia',
    subtitle:
      'La connexió clau entre el municipi de l’aeroport i la segona ciutat de Catalunya: trasllats al Mas Blau, Polígon Pratense, Bellvitge i Fira Gran Via en pocs minuts.',
    metaDescription:
      'Servei oficial de taxi al Prat de Llobregat i L’Hospitalet 24h. Enllaç directe entre Mas Blau, Aeroport El Prat T1 T2 i Bellvitge. Trucada i WhatsApp immediat.',
    publishedAt: '29 Setembre 2026',
    readTime: '8 min de lectura',
    category: 'Baix Llobregat & Costa',
    author: 'Equip RodaTaxi Barcelona',
    excerpt:
      'El Prat i L’Hospitalet formen el nucli logístic i de negocis més dinàmic de l’Àrea Metropolitana. Com desplaçar-se ràpidament entre el Mas Blau, les terminals aèries i la Granvia.',
    tags: [
      'taxi El Prat',
      'taxi El Prat Barcelona',
      'taxi L\'Hospitalet',
      'taxi L\'Hospitalet Barcelona',
      'taxi Mas Blau',
      'taxi Bellvitge Hospitalet',
    ],
  },
];
