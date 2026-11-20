export interface NeighborhoodData {
  slug: string;
  url: string;
  name: string;
  keyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  waitTime: string;
  description: string;
  landmarks: string[];
  keyStreets: string[];
  nearbyDistricts: string[];
  features: {
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const NEIGHBORHOODS: Record<string, NeighborhoodData> = {
  eixample: {
    slug: 'taxi-eixample-barcelona',
    url: '/taxi-eixample-barcelona',
    name: 'Eixample',
    keyword: 'taxi eixample barcelona',
    h1: 'Taxi Eixample Barcelona | RodaTaxi Disponible 24h',
    metaTitle: 'Taxi Eixample Barcelona | Recogida Inmediata 24h | RodaTaxi',
    metaDescription: 'Taxi oficial en Eixample Barcelona (Esquerra y Dreta). Recogida inmediata puerta a puerta, traslados Sagrada Família, Passeig de Gràcia y Aeropuerto. WhatsApp +34 687 71 84 47.',
    waitTime: '5-8 min',
    description: 'El Eixample es el corazón modernista y comercial de Barcelona. Desde la Dreta de l\'Eixample hasta l\'Esquerra, Sagrada Família, Sant Antoni y Fort Pienc, RodaTaxi ofrece cobertura ininterrumpida las 24 horas con unidades siempre preparadas en los principales ejes viarios (Gran Via, Aragó, Mallorca y Passeig de Gràcia).',
    landmarks: [
      'Basílica de la Sagrada Família',
      'Passeig de Gràcia (Casa Batlló & La Pedrera)',
      'Plaça de Catalunya',
      'Hospital Clínic de Barcelona',
      'Mercat de Sant Antoni',
    ],
    keyStreets: ['Carrer d\'Aragó', 'Gran Via de les Corts Catalanes', 'Carrer de Balmes', 'Passeig de Gràcia', 'Avinguda Diagonal'],
    nearbyDistricts: ['Gràcia', 'Ciutat Vella', 'Sants-Montjuïc', 'Sant Martí'],
    features: [
      {
        title: 'Recogida Rápida en Grandes Avenidas',
        description: 'Taxis circulando continuamente por Gran Via, Aragó y Mallorca para asegurar recogida puerta a puerta en menos de 8 minutos.',
      },
      {
        title: 'Traslados Directos al Aeropuerto El Prat',
        description: 'Conexión veloz vía Gran Via / Plaça Espanya hacia la C-31/C-32. Tiempo estimado de 18-22 minutos hasta T1 y T2.',
      },
      {
        title: 'Atención a Hoteles y Alojamientos Turísticos',
        description: 'Puntualidad en recogidas para huéspedes en hoteles de Passeig de Gràcia, Rambla Catalunya y apartamentos del distrito.',
      },
    ],
    faqs: [
      {
        question: '¿Cuánto tarda en llegar un taxi a mi calle en l\'Eixample?',
        answer: 'Gracias a la cuadrícula y nuestra flota en el eje Gran Via/Aragó, el tiempo medio de recogida en l\'Eixample es de solo 5 a 8 minutos tras confirmar por WhatsApp o llamada.',
      },
      {
        question: '¿Cuál es el precio aproximado desde l\'Eixample al Aeropuerto de Barcelona?',
        answer: 'El coste estándar oscila entre 30€ y 36€ según el tráfico y si el destino es T1 o T2, con tarifa regulada AMB o precio pactado de antemano.',
      },
      {
        question: '¿Puedo reservar taxi con sillita de bebé o gran maletero en l\'Eixample?',
        answer: 'Sí. Puedes solicitar por WhatsApp una berlina espaciosa o monovolumen con maletero amplio indicando tus necesidades de equipaje o niños.',
      },
    ],
  },
  gracia: {
    slug: 'taxi-gracia-barcelona',
    url: '/taxi-gracia-barcelona',
    name: 'Gràcia',
    keyword: 'taxi gracia barcelona',
    h1: 'Taxi Gràcia Barcelona | Servicio 24h RodaTaxi',
    metaTitle: 'Taxi Gràcia Barcelona 24h | Recogida Inmediata | RodaTaxi',
    metaDescription: 'Taxi 24h en Gràcia y Vila de Gràcia. Acceso experto a calles peatonales, Park Güell y traslados al Aeropuerto o Sants. WhatsApp +34 687 71 84 47.',
    waitTime: '6-9 min',
    description: 'El emblemático distrito de Gràcia, con sus calles estrechas, plazas peatonales y ambiente bohemio, requiere conductores experimentados que conozcan las restricciones de tráfico vecinal y los mejores puntos de encuentro para recogida rápida.',
    landmarks: [
      'Park Güell (acceso taxi preferente)',
      'Vila de Gràcia (Plaça del Sol, Plaça del Diamant)',
      'Plaça de la Virreina',
      'Carrer Gran de Gràcia',
      'Travessera de Gràcia',
    ],
    keyStreets: ['Gran de Gràcia', 'Travessera de Gràcia', 'Carrer de Torrent de l\'Olla', 'Carrer de Bailèn', 'Avinguda de Vallcarca'],
    nearbyDistricts: ['Eixample', 'Sarrià-Sant Gervasi', 'Horta-Guinardó'],
    features: [
      {
        title: 'Conocimiento Experto del Callejero de Gràcia',
        description: 'Nuestros conductores conocen los accesos autorizados y giros viables en las calles peatonales de la Vila de Gràcia.',
      },
      {
        title: 'Subidas y Bajadas al Park Güell',
        description: 'Traslados sin esperas ni caminatas empinadas hasta las paradas oficiales de taxi en los accesos del Park Güell.',
      },
      {
        title: 'Servicio Nocturno Seguro 24/7',
        description: 'Servicio garantizado de madrugada para regresar con tranquilidad desde restaurantes y terrazas del barrio.',
      },
    ],
    faqs: [
      {
        question: '¿Dónde es mejor esperar el taxi si vivo en una calle peatonal de Gràcia?',
        answer: 'Si tu calle tiene pilones o acceso restringido, te indicamos por WhatsApp la esquina más cercana (como Gran de Gràcia, Travessera o Torrent de l\'Olla) para subirte en segundos sin demoras.',
      },
      {
        question: '¿Hacéis recogidas para turistas que salen del Park Güell?',
        answer: 'Sí, recogemos directamente en los puntos de parada autorizados de Carretera del Carmel y Olot con confirmación previa.',
      },
      {
        question: '¿Cuánto cuesta un taxi desde Gràcia a Sants Estació?',
        answer: 'El trayecto dura unos 12-15 minutos y suele rondar entre 13€ y 18€ dependiendo de la franja horaria.',
      },
    ],
  },
  sarria: {
    slug: 'taxi-sarria-barcelona',
    url: '/taxi-sarria-barcelona',
    name: 'Sarrià-Sant Gervasi',
    keyword: 'taxi sarria barcelona',
    h1: 'Taxi Sarrià Sant Gervasi Barcelona | Recogida Inmediata',
    metaTitle: 'Taxi Sarrià Sant Gervasi Barcelona | Servicio Premium 24h | RodaTaxi',
    metaDescription: 'Taxi oficial en Sarrià, Bonanova, Galvany y Sant Gervasi. Puntualidad en clínicas, centros escolares y traslados al Aeropuerto. WhatsApp +34 687 71 84 47.',
    waitTime: '5-8 min',
    description: 'En Sarrià-Sant Gervasi, Bonanova, Galvany, Putxet y Vallvidrera, la puntualidad y el confort son primordiales. RodaTaxi es el servicio de referencia para ejecutivos, familias y visitas a las principales clínicas privadas y centros educativos de la zona alta de Barcelona.',
    landmarks: [
      'Clínica Teknon & Hospital Quirón Barcelona',
      'Clínica Dexeus & Corachan',
      'Plaça d\'Artós & Carrer Major de Sarrià',
      'Turó Park & Carrer de Ganduxer',
      'Universitat Ramon Llull & ESADE Pedralbes',
    ],
    keyStreets: ['Passeig de la Bonanova', 'Via Augusta', 'Carrer de Ganduxer', 'Carrer de Mandri', 'Ronda de Dalt (B-20)'],
    nearbyDistricts: ['Les Corts', 'Gràcia', 'Horta-Guinardó', 'Eixample'],
    features: [
      {
        title: 'Servicio Clínicas & Centros Médicos',
        description: 'Recogidas preferentes con máxima asistencia en Teknon, Quirón, Barraquer y Corachan, con ayuda en equipaje.',
      },
      {
        title: 'Rápida Incorporación a la Ronda de Dalt',
        description: 'Acceso directo a la B-20 para traslados directos hacia el Aeropuerto Josep Tarradellas El Prat en unos 15-20 minutos.',
      },
      {
        title: 'Vehículos Ejecutivos y Facturación Empresarial',
        description: 'Confort premium, climatización perfecta y factura mensual desglosada para profesionales y directivos.',
      },
    ],
    faqs: [
      {
        question: '¿Ofrecéis servicio concertado para salidas a primera hora al aeropuerto?',
        answer: 'Por supuesto. Puedes dejar reservado tu taxi por WhatsApp la noche anterior y tu conductor estará puntualmente en tu puerta a la hora acordada.',
      },
      {
        question: '¿Cuánto tiempo tarda el taxi desde Sarrià al Aeropuerto por la Ronda de Dalt?',
        answer: 'Habitualmente entre 16 y 22 minutos, aprovechando la conexión rápida de la B-20 y C-32.',
      },
      {
        question: '¿Disponéis de taxis grandes para familias con maletas?',
        answer: 'Sí, disponemos de vehículos con amplia capacidad de carga para equipaje voluminoso y material de viaje.',
      },
    ],
  },
  sants: {
    slug: 'taxi-sants-barcelona',
    url: '/taxi-sants-barcelona',
    name: 'Sants-Montjuïc',
    keyword: 'taxi sants barcelona',
    h1: 'Taxi Sants Barcelona | Estación & Montjuïc Transfers',
    metaTitle: 'Taxi Sants Barcelona 24h | Estació de Sants & Fira | RodaTaxi',
    metaDescription: 'Taxi en Sants Estació y Montjuïc. Evita colas en la estación de tren AVE. Recogidas rápidas en Plaça Espanya y Fira. WhatsApp +34 687 71 84 47.',
    waitTime: '4-7 min',
    description: 'Sants-Montjuïc es el nudo estratégico de transporte de Barcelona, albergando la Estació de Barcelona Sants (AVE/Rodalies), Plaça d\'Espanya, Fira Montjuïc y los accesos rápidos a L\'Hospitalet y la costa. RodaTaxi garantiza recogida directa sin hacer largas colas de estación.',
    landmarks: [
      'Estació de Barcelona Sants (AVE & Renfe Larga Distancia)',
      'Plaça d\'Espanya & Arenas de Barcelona',
      'Fira Barcelona Montjuïc',
      'Castell de Montjuïc & Palau Sant Jordi',
      'Carrer de Sants (eje comercial)',
    ],
    keyStreets: ['Carrer de Sants', 'Carrer de Numància', 'Carrer de Tarragona', 'Passeig de la Zona Franca', 'Avinguda del Paral·lel'],
    nearbyDistricts: ['L\'Hospitalet de Llobregat', 'Les Corts', 'Eixample', 'Ciutat Vella'],
    features: [
      {
        title: 'Enlace Rápido AVE Sants - Destino Final',
        description: 'Punto de recogida ágil y coordinado para viajeros de trenes de alta velocidad AVE, Ouigo e Iryo.',
      },
      {
        title: 'Eventos en Palau Sant Jordi & Estadi Olímpic',
        description: 'Servicio planificado para conciertos y partidos con recogida en puntos accesibles de la montaña de Montjuïc.',
      },
      {
        title: 'Conexión Inmediata con la Base de L\'Hospitalet',
        description: 'Ubicados a solo 5 minutos del barrio de Sants y Collblanc, ofreciendo el tiempo de respuesta más corto.',
      },
    ],
    faqs: [
      {
        question: '¿Dónde me recoge el taxi si llego a la estación de Sants en AVE?',
        answer: 'Coordinamos la recogida en la salida de Plaça Joan Peiró o Plaça dels Països Catalans para que no pierdas tiempo en la fila de taxis común.',
      },
      {
        question: '¿Cuál es la tarifa desde Sants hasta el Aeropuerto?',
        answer: 'El coste suele situarse entre 24€ y 30€ (incluye el suplemento reglamentario de estación/aeropuerto AMB) con un trayecto de unos 15 minutos.',
      },
      {
        question: '¿Tenéis servicio nocturno tras conciertos en el Palau Sant Jordi?',
        answer: 'Sí. Recomendamos concertar la recogida por WhatsApp antes del inicio del evento para asegurar tu regreso sin esperas.',
      },
    ],
  },
  santmarti: {
    slug: 'taxi-sant-marti-barcelona',
    url: '/taxi-sant-marti-barcelona',
    name: 'Sant Martí (Poblenou)',
    keyword: 'taxi sant marti barcelona',
    h1: 'Taxi Sant Martí Poblenou Barcelona | 24h Disponible',
    metaTitle: 'Taxi Sant Martí Poblenou 24h | Distrito 22@ & Playa | RodaTaxi',
    metaDescription: 'Taxi 24h en Sant Martí, Poblenou, Diagonal Mar y Vila Olímpica. Especialistas en traslados corporativos distrito 22@ y hoteles de playa. WhatsApp +34 687 71 84 47.',
    waitTime: '5-9 min',
    description: 'Sant Martí combina el distrito tecnológico 22@, el ambiente costero del Poblenou, la Vila Olímpica, Diagonal Mar y el recinto CCIB. RodaTaxi atiende tanto a empresas tecnológicas internacionales como a residentes y visitantes que acuden a las playas o congresos.',
    landmarks: [
      'Distrito 22@ Barcelona (Hub Tecnológico)',
      'Rambla del Poblenou & Playas de Bogatell/Mar Bella',
      'CCIB (Centre de Convencions Internacional de Barcelona)',
      'Diagonal Mar Centro Comercial',
      'Torre Glòries (Plaça de les Glòries Catalanes)',
    ],
    keyStreets: ['Avinguda Diagonal', 'Carrer de Pujades', 'Carrer de Pallars', 'Rambla del Poblenou', 'Ronda Litoral (B-10)'],
    nearbyDistricts: ['Ciutat Vella', 'Eixample', 'Sant Andreu', 'Badalona'],
    features: [
      {
        title: 'Movilidad Corporativa en el 22@',
        description: 'Servicio ágil para traslados interurbanos, reuniones entre sedes y desplazamientos al aeropuerto para ejecutivos.',
      },
      {
        title: 'Recogidas en Hoteles de Diagonal Mar y Playa',
        description: 'Puntualidad en hoteles de la fachada marítima y el área de convenciones CCIB con asistencia en idiomas.',
      },
      {
        title: 'Acceso Directo por Ronda Litoral',
        description: 'Salida veloz por la B-10 para conectar el Poblenou con el Puerto y el Aeropuerto sin atascarse en el centro.',
      },
    ],
    faqs: [
      {
        question: '¿Cuánto se tarda desde Poblenou al Aeropuerto de Barcelona?',
        answer: 'Por la Ronda Litoral (B-10), el trayecto habitual dura de 20 a 25 minutos con tráfico fluido.',
      },
      {
        question: '¿Emitís factura para gastos de empresa en el distrito 22@?',
        answer: 'Sí. Todos nuestros servicios cuentan con ticket oficial y emitimos factura desglosada con CIF para contabilidad de empresa.',
      },
      {
        question: '¿Hay disponibilidad durante grandes ferias del CCIB en Diagonal Mar?',
        answer: 'Sí, reforzamos turnos durante congresos médicos y tecnológicos para cubrir la alta demanda de la zona.',
      },
    ],
  },
  lhospitalet: {
    slug: 'taxi-lhospitalet-barcelona',
    url: '/taxi-lhospitalet-barcelona',
    name: "L'Hospitalet (HQ)",
    keyword: "taxi l'hospitalet barcelona",
    h1: "Taxi L'Hospitalet de Llobregat | Nuestra Base + Cobertura",
    metaTitle: "Taxi L'Hospitalet de Llobregat 24h | Base Central Passatge de Milans | RodaTaxi",
    metaDescription: "Taxi oficial con sede en L'Hospitalet de Llobregat. Respuesta récord en 3-5 minutos, Fira Gran Via, Hospital de Bellvitge y Aeropuerto. WhatsApp +34 687 71 84 47.",
    waitTime: '3-5 min',
    description: "L'Hospitalet de Llobregat es la sede central de RodaTaxi (Passatge de Milans, 08907). Desde aquí garantizamos el tiempo de respuesta más veloz de toda el área metropolitana (3 a 5 minutos) en Bellvitge, Santa Eulàlia, Collblanc, Torrassa, Florida, Pubilla Cases, Can Serra y Plaça Europa / Fira Gran Via.",
    landmarks: [
      'Fira Barcelona Gran Via (Mobile World Congress & Smart City)',
      'Plaça d\'Europa (Distrito de Negocios)',
      'Hospital Universitari de Bellvitge & ICO',
      'Centre Comercial Gran Via 2',
      'Ajuntament de L\'Hospitalet & La Farga',
    ],
    keyStreets: ['Passatge de Milans', 'Granvia de L\'Hospitalet', 'Avinguda del Carrilet', 'Rambla Just Oliveras', 'Carrer de Santa Eulàlia'],
    nearbyDistricts: ['Barcelona (Sants)', 'Cornellà de Llobregat', 'Esplugues de Llobregat', 'El Prat de Llobregat'],
    features: [
      {
        title: 'Nuestra Base Central: Respuesta en 3-5 Minutos',
        description: 'Al estar radicados en Passatge de Milans, llegamos a cualquier rincón de L\'Hospitalet antes que nadie.',
      },
      {
        title: 'Lanzadera Inmediata al Aeropuerto El Prat (10 min)',
        description: 'Por la C-31 directa, llegamos a las terminales T1 y T2 en solo 10 a 14 minutos desde L\'Hospitalet.',
      },
      {
        title: 'Servicio Estratégico en Fira Gran Via',
        description: 'Transporte oficial y reservas programadas para congresistas del Mobile World Congress, Alimentaria y eventos corporativos.',
      },
    ],
    faqs: [
      {
        question: '¿Por qué RodaTaxi es el servicio más rápido en L\'Hospitalet?',
        answer: 'Porque tenemos nuestra base operativa aquí mismo en L\'Hospitalet de Llobregat, con vehículos disponibles de forma continua en Bellvitge, Santa Eulàlia, Collblanc y Plaça Europa.',
      },
      {
        question: '¿Cuánto cuesta un taxi desde L\'Hospitalet al Aeropuerto El Prat?',
        answer: 'El coste aproximado es de 22€ a 28€ según el punto de recogida y la terminal (T1 o T2), siendo el municipio metropolitano más cercano al aeropuerto.',
      },
      {
        question: '¿Atendéis traslados urgentes al Hospital de Bellvitge o Can Ruti?',
        answer: 'Sí, las 24 horas del día ofrecemos servicio prioritario puerta a puerta para consultas médicas, urgencias o altas hospitalarias.',
      },
    ],
  },
};

export const AIRPORT_SEO_DATA = {
  slug: 'aeropuerto-barcelona-t1-t2',
  url: '/aeropuerto-barcelona-t1-t2',
  keyword: 'taxi barcelona airport t1 t2',
  secondaryKeywords: ['airport taxi barcelona el prat', 'taxi t1 barcelona', 'taxi terminal 2 barcelona'],
  pageTitle: 'Taxi Aeroport Barcelona T1 T2 | RodaTaxi 24h',
  metaDescription: 'Traslado aeroport Barcelona T1 i T2. Taxi 24h, seguimiento de vuelo real, recogida puntual. WhatsApp +34 687 71 84 47',
  h1: 'Taxi Aeroport Barcelona | Traslado T1 & T2 El Prat 24 Horas',
  heroHighlights: [
    { title: 'Seguimiento de Vuelo Real', desc: 'Monitoreamos tu número de vuelo. Sin coste por retrasos.' },
    { title: 'Respuesta Inmediata', desc: 'Base estratégica en L\'Hospitalet a minutos de las pistas.' },
    { title: 'Precios Claros y Oficiales', desc: 'Tarifa oficial AMB o precio cerrado concertado de antemano.' },
    { title: 'WhatsApp Inmediato', desc: 'Reserva directa en 30 segundos sin registrarte en apps.' },
  ],
  servicesHighlights: [
    {
      title: 'Seguimiento de Vuelo en Tiempo Real',
      desc: 'Comprobamos el estado exacto de tu vuelo en los radares de AENA. Si tu vuelo se adelanta o se retrasa, el conductor ajusta la hora de llegada para esperarte en el momento exacto en que cruces la puerta de recogida.',
      icon: 'plane',
    },
    {
      title: 'Punto de Encuentro Claro en T1 & T2',
      desc: 'En Terminal 1 te esperamos en la Planta 0 (Llegadas junto al punto de encuentro oficial). En Terminal 2A/2B/2C te esperamos frente al histórico mural de Joan Miró. Sin confusiones ni caminatas innecesarias con maletas.',
      icon: 'map-pin',
    },
    {
      title: 'Maletero Amplio para Todo tu Equipaje',
      desc: 'Disponemos de berlinas y monovolúmenes espaciosos para equipaje voluminoso, maletas familiares, carritos infantiles o material deportivo. Viaja con comodidad sin ir apretado.',
      icon: 'luggage',
    },
    {
      title: 'Conductor Profesional Acreditado AMB',
      desc: 'Chóferes profesionales con licencia metropolitana oficial del Institut Metropolità del Taxi (IMT), dominio de las rutas rápidas y pago disponible con tarjeta, Bizum o efectivo.',
      icon: 'shield-check',
    },
  ],
  routesEstimate: [
    { destination: 'L\'Hospitalet de Llobregat / Fira Gran Via', time: '10 - 14 min', price: '24€ - 28€' },
    { destination: 'Barcelona Sants Estació (AVE)', time: '15 - 18 min', price: '28€ - 34€' },
    { destination: 'Plaça de Catalunya / Eixample', time: '20 - 25 min', price: '32€ - 38€' },
    { destination: 'Poblenou / Diagonal Mar / CCIB', time: '22 - 28 min', price: '36€ - 44€' },
    { destination: 'Sarrià / Sant Gervasi / Bonanova', time: '16 - 22 min', price: '30€ - 36€' },
    { destination: 'Port de Barcelona (Cruceros / Moll Adossat)', time: '15 - 20 min', price: '45€ (Tarifa T4 Fija)' },
  ],
  faqs: [
    {
      question: '¿Cuánto cuesta el taxi del aeropuerto de Barcelona al centro?',
      answer: 'El coste aproximado en tarifa oficial AMB diurna es de 32€ a 38€ hasta Plaça Catalunya o el Eixample, e incluye el suplemento obligatorio de entrada/salida de aeropuerto de 4,60€. De noche o festivos aplica la tarifa T2 (aproximadamente 36€ - 42€).',
    },
    {
      question: '¿Qué pasa si mi vuelo se retrasa?',
      answer: 'No te preocupes. Al facilitarnos tu número de vuelo al reservar, monitorizamos la llegada en tiempo real. No te cobraremos ningún recargo por retrasos ajenos de la aerolínea.',
    },
    {
      question: '¿Se puede reservar con antelación?',
      answer: 'Sí. Puedes reservar con horas o días de antelación enviándonos los datos por WhatsApp (+34 687 71 84 47): fecha, hora estimada de aterrizaje, número de personas y maletas.',
    },
    {
      question: '¿Dónde me espera el taxista en T1 y T2?',
      answer: 'En la T1 te indicamos el punto exacto de la planta 0 de llegadas. En la T2, en la zona designada frente al mural de Miró. Te enviaremos además la matrícula y modelo por WhatsApp para localización inmediata.',
    },
    {
      question: '¿Se puede pagar con tarjeta, Bizum o efectivo?',
      answer: 'Aceptamos todas las tarjetas bancarias (Visa, Mastercard, American Express, contactless), Bizum directo al taxista y pago en efectivo con cambio garantizado.',
    },
  ],
};

export const PRICING_SEO_DATA = {
  slug: 'tarifas-taxi-barcelona-2026',
  url: '/tarifas-taxi-barcelona-2026',
  primaryKeyword: 'tarifa taxi barcelona oficial',
  secondaryKeywords: ['cuanto cuesta taxi aeroport barcelona', 'precio taxi barcelona 2026'],
  h1: 'Tarifas Taxi Barcelona 2026 | Precio Oficial AMB + Transparente',
  pageTitle: 'Tarifas Taxi Barcelona 2026 | Precios Oficiales AMB | RodaTaxi',
  metaDescription: 'Tarifas oficiales taxi Barcelona 2026: €2.80 inicio, €1.35/km, suplementos AMB. Traslados pactados sin sorpresas. WhatsApp +34 687 71 84 47.',
  intro: 'La transparencia de precios es el pilar de RodaTaxi: garantizamos el estricto cumplimiento de las tarifas oficiales del Institut Metropolità del Taxi (IMT) y la posibilidad de concertar precio cerrado de antemano por WhatsApp sin recargos dinámicos arbitrarios.',
  ambTariffs: [
    {
      name: 'Tarifa T-1 (Laborables Diurnos)',
      hours: 'De lunes a viernes de 08:00 a 20:00',
      startPrice: '2,80 €',
      kmPrice: '1,35 € / km',
      hourWait: '27,75 € / hora',
      description: 'Tarifa ordinaria para desplazamientos diurnos en días laborables dentro del área metropolitana.',
    },
    {
      name: 'Tarifa T-2 (Noches y Festivos)',
      hours: 'Noches (20:00 a 08:00) y sábados, domingos y festivos las 24 horas',
      startPrice: '2,80 €',
      kmPrice: '1,66 € / km',
      hourWait: '27,75 € / hora',
      description: 'Tarifa nocturna y festiva para servicios nocturnos y fines de semana.',
    },
    {
      name: 'Tarifa T-3 (Precio Cerrado / App)',
      hours: 'Disponible 24/7 para reservas con origen y destino prefijado',
      startPrice: 'Cálculo algorítmico oficial AMB',
      kmPrice: 'Precio fijo garantizado',
      hourWait: 'Incluido en el cálculo de ruta',
      description: 'Tarifa oficial de precio cerrado que asegura el importe exacto antes de subir al taxi.',
    },
    {
      name: 'Tarifa T-4 (Plana Muelle Cruceros - Aeropuerto)',
      hours: 'Trayecto directo Moll Adossat (Puerto) ⇄ Aeropuerto El Prat',
      startPrice: '45,00 € fija cerrada',
      kmPrice: 'Sin suplementos adicionales',
      hourWait: 'Directo sin paradas',
      description: 'Tarifa fija oficial decretada por el AMB sin ningún suplemento añadido.',
    },
  ],
  supplements: [
    { concept: 'Suplemento Aeropuerto El Prat (Origen o Destino)', fee: '4,60 €' },
    { concept: 'Tarifa Mínima con Origen en el Aeropuerto', fee: '23,00 €' },
    { concept: 'Suplemento Estació de Sants (AVE / Renfe)', fee: '2,50 €' },
    { concept: 'Suplemento Fira de Barcelona Gran Via', fee: '2,50 €' },
    { concept: 'Suplemento Ocupación más de 4 plazas (monovolumen)', fee: '4,50 €' },
    { concept: 'Noches Especiales (Nochebuena y Nochevieja 20:00 a 08:00)', fee: '3,50 €' },
  ],
  popularRoutes: [
    { route: "L'Hospitalet de Llobregat → Aeropuerto T1/T2", estTime: '10-15 min', range: '24 € - 28 €' },
    { route: 'Barcelona Sants → Hotel en Eixample', estTime: '10-15 min', range: '14 € - 20 €' },
    { route: 'Fira Gran Via → Plaça Catalunya (Centro)', estTime: '15-20 min', range: '18 € - 25 €' },
    { route: 'Plaça Catalunya → Aeropuerto T1/T2', estTime: '20-25 min', range: '32 € - 38 €' },
    { route: 'Poblenou / 22@ → Aeropuerto T1/T2', estTime: '22-28 min', range: '36 € - 44 €' },
  ],
  vtcComparison: [
    { feature: 'Tarifa oficial regulada', rodataxi: 'Sí (estricta normativa AMB)', vtc: 'No (precios dinámicos abusivos con lluvia o eventos)' },
    { feature: 'Vía de reserva accesible', rodataxi: 'WhatsApp directo + Teléfono 24/7 sin registro', vtc: 'Solo app móvil vinculando tarjeta bancaria' },
    { feature: 'Acceso a Carril Bus-Taxi', rodataxi: 'Sí (carriles exclusivos rápidos sin atascos)', vtc: 'No (atascados en el tráfico general de turismos)' },
    { feature: 'Conocimiento local del conductor', rodataxi: 'Examen oficial y acreditación IMT', vtc: 'Variable, alta rotación de conductores' },
    { feature: 'Disponibilidad real de madrugada', rodataxi: '24h garantizado con base en L\'Hospitalet', vtc: 'Precios inflados o cancelación por falta de coches' },
    { feature: 'Métodos de pago admitidos', rodataxi: 'Tarjeta, Bizum, Efectivo o Factura mensual', vtc: 'Solo cobro directo en tarjeta de la app' },
  ],
  quoteSteps: [
    { step: '1', title: 'Envíanos un WhatsApp', desc: 'Indica tu punto de recogida y tu destino en Barcelona o cercanías.' },
    { step: '2', title: 'Recibe Precio Estimado', desc: 'Te respondemos de inmediato con el precio oficial aproximado o cerrado.' },
    { step: '3', title: 'Taxi Asignado en Minutos', desc: 'Tu taxi sale a tu encuentro con tiempo de llegada exacto en tu móvil.' },
  ],
  faqs: [
    {
      question: '¿Hay tarifa mínima en el aeropuerto?',
      answer: 'Sí. La normativa oficial del AMB establece una tarifa mínima de 23,00 € para cualquier servicio que tenga su origen en el Aeropuerto Josep Tarradellas Barcelona-El Prat.',
    },
    {
      question: '¿Se cobra suplemento por noche o en fin de semana?',
      answer: 'Por la noche (de 20:00 a 08:00 h) y los fines de semana completos no se cobra un recargo fijo, sino que entra en vigor la Tarifa T-2 (1,66 €/km en lugar de 1,35 €/km).',
    },
    {
      question: '¿Puedo pagar con Bizum o tarjeta de crédito?',
      answer: 'Sí, todos nuestros taxis cuentan con datáfono TPV para tarjetas de débito/crédito (incluido Contactless, Apple Pay y Google Pay) y Bizum directo.',
    },
    {
      question: '¿Por qué el taxi oficial es más barato que Uber o Cabify en ferias o lluvia?',
      answer: 'Porque las apps de VTC usan algoritmos de "tarifa dinámica" que multiplican el precio por dos o tres cuando hay alta demanda, lluvia o congresos como el MWC. El taxi oficial mantiene siempre las tarifas fijadas por ley sin sorpresas.',
    },
  ],
};
