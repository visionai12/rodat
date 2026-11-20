import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import { Language } from '../types';
import {
  MapPin,
  Clock,
  Car,
  Phone,
  MessageCircle,
  Navigation,
  CheckCircle2,
  Maximize2,
  Compass,
  LocateFixed,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

const GOOGLE_MAPS_API_KEY =
  (import.meta as unknown as { env: Record<string, string | undefined> }).env
    ?.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBh7dp4xlDjPTZK3jlUm-Y13MLniRrqUj8';

export interface PickupHub {
  id: string;
  name: string;
  shortName: string;
  category: 'base' | 'transit' | 'business' | 'central' | 'leisure';
  lat: number;
  lng: number;
  eta: string;
  distanceFromBase: string;
  zone: string;
  description: Record<string, string>;
  address: string;
}

const PICKUP_HUBS: PickupHub[] = [
  {
    id: 'lhospitalet-base',
    name: "L'Hospitalet Central (Base RodaTaxi)",
    shortName: 'RodaTaxi Base',
    category: 'base',
    lat: 41.356015,
    lng: 2.102847,
    eta: '3-5 min',
    distanceFromBase: 'Base 0 km',
    zone: "L'Hospitalet de Llobregat",
    address: "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona",
    description: {
      ca: "Base operativa central de RodaTaxi al Passatge de Milans. Recollida prioritària immediata a Bellvitge, Collblanc, Torrassa, Santa Eulàlia i Centre.",
      es: "Base operativa central de RodaTaxi en Passatge de Milans. Recogida prioritaria inmediata en Bellvitge, Collblanc, Torrassa, Santa Eulàlia y Centro.",
      en: "RodaTaxi central dispatch base at Passatge de Milans. Priority immediate pickup across Bellvitge, Collblanc, Torrassa, Santa Eulàlia, and Centre.",
      fr: "Base centrale d'exploitation RodaTaxi au Passatge de Milans. Prise en charge prioritaire immédiate sur Bellvitge, Collblanc, Torrassa et Centre.",
      de: "Zentrale Einsatzbasis von RodaTaxi in Passatge de Milans. Sofortige Prioritätsabholung in Bellvitge, Collblanc, Torrassa und Zentrum.",
      it: "Base centrale operativa RodaTaxi in Passatge de Milans. Ritiro prioritario immediato a Bellvitge, Collblanc, Torrassa e Centro.",
    },
  },
  {
    id: 'fira-gran-via',
    name: 'Fira Gran Via',
    shortName: 'Fira Gran Via',
    category: 'business',
    lat: 41.3551,
    lng: 2.1278,
    eta: '3-5 min',
    distanceFromBase: '2.1 km',
    zone: "L'Hospitalet / Gran Via",
    address: "Av. Joan Carles I, 64, L'Hospitalet de Llobregat",
    description: {
      ca: "Districte de negocis, grans hotels corporatius i recinte firal MWC / Fira Gran Via. Arribades i sortides sense cues.",
      es: "Distrito financiero, hoteles corporativos y recinto ferial MWC / Fira Gran Via. Llegadas y salidas sin esperas.",
      en: "Financial district, premier corporate hotels, and MWC / Fira Gran Via exhibition center. Queue-free arrivals.",
      fr: "Quartier d'affaires, hôtels d'entreprises et parc des expositions MWC / Fira Gran Via.",
      de: "Geschäftsviertel, Businesshotels und Messegelände MWC / Fira Gran Via ohne Wartezeiten.",
      it: "Distretto finanziario, hotel corporate e polo fieristico MWC / Fira Gran Via senza code.",
    },
  },
  {
    id: 'sants-estacio',
    name: 'Sants Estació',
    shortName: 'Sants Estació',
    category: 'transit',
    lat: 41.3792,
    lng: 2.1402,
    eta: '4-6 min',
    distanceFromBase: '4.1 km',
    zone: 'Sants-Montjuïc, Barcelona',
    address: "Plaça dels Països Catalans, 1 (Estació de Sants), Barcelona",
    description: {
      ca: "Principal hub ferroviari d'alta velocitat (AVE, Avlo, Ouigo, Iryo). Punt de trobada coordinat puntualment amb l'arribada del teu tren.",
      es: "Principal hub ferroviario de alta velocidad (AVE, Avlo, Ouigo, Iryo). Punto de encuentro coordinado con tu tren.",
      en: "High-speed rail station (AVE, Avlo, Ouigo, Iryo). Coordinated curbside meeting synchronized with your train arrival.",
      fr: "Gare TGV et haute vitesse (AVE, Avlo, Ouigo, Iryo). Prise en charge coordonnée à la sortie du train.",
      de: "Hauptbahnhof für Hochgeschwindigkeitszüge (AVE, Avlo, Ouigo, Iryo). Pünktliche Abholung am Bahnsteigausgang.",
      it: "Stazione alta velocità (AVE, Avlo, Ouigo, Iryo). Punto di incontro coordinato con l'arrivo del treno.",
    },
  },
  {
    id: 'aeroport-t1',
    name: 'Aeroport T1',
    shortName: 'Aeroport T1',
    category: 'transit',
    lat: 41.2889,
    lng: 2.0734,
    eta: '10-12 min',
    distanceFromBase: '9.8 km',
    zone: 'El Prat de Llobregat',
    address: 'Terminal T1, Aeroport Josep Tarradellas Barcelona-El Prat',
    description: {
      ca: "Terminal T1 de l'Aeroport Josep Tarradellas. Vols internacionals i nacionals. Recollida a la zona d'arribades amb seguiment de vol.",
      es: "Terminal T1 del Aeropuerto Josep Tarradellas. Vuelos internacionales y nacionales. Recogida en llegadas con seguimiento de vuelo.",
      en: "Terminal T1, Josep Tarradellas Airport. International & domestic flights. Curbside pickup with live flight tracking.",
      fr: "Terminal T1 de l'Aéroport de Barcelone. Vols internationaux et nationaux. Suivi de vol en direct.",
      de: "Terminal T1 des Flughafens Barcelona. Internationale Flüge mit Flugüberwachung in Echtzeit.",
      it: "Terminal T1 dell'Aeroporto di Barcellona. Voli internazionali e nazionali con monitoraggio del volo in tempo reale.",
    },
  },
  {
    id: 'aeroport-t2',
    name: 'Aeroport T2',
    shortName: 'Aeroport T2',
    category: 'transit',
    lat: 41.3032,
    lng: 2.0743,
    eta: '8-10 min',
    distanceFromBase: '7.6 km',
    zone: 'El Prat de Llobregat',
    address: 'Terminal T2 (A, B, C), Aeroport Josep Tarradellas Barcelona-El Prat',
    description: {
      ca: "Terminal T2 (A, B, C) de l'Aeroport. Connexió directa per autovia C-31 des de la nostra base a L'Hospitalet. Recollida ràpida.",
      es: "Terminal T2 (A, B, C) del Aeropuerto. Conexión directa por C-31 desde nuestra base en L'Hospitalet. Recogida ágil.",
      en: "Terminal T2 (A, B, C) at Josep Tarradellas Airport. Direct highway connection from our L'Hospitalet base.",
      fr: "Terminal T2 (A, B, C) de l'Aéroport. Accès rapide par autoroute depuis L'Hospitalet.",
      de: "Terminal T2 (A, B, C) am Flughafen Barcelona. Schnelle Anbindung ab L'Hospitalet.",
      it: "Terminal T2 (A, B, C) dell'Aeroporto. Collegamento diretto veloce da L'Hospitalet.",
    },
  },
  {
    id: 'placa-espanya',
    name: 'Plaça Espanya & Montjuïc',
    shortName: 'Plaça Espanya',
    category: 'central',
    lat: 41.375,
    lng: 2.1491,
    eta: '4-6 min',
    distanceFromBase: '3.6 km',
    zone: 'Montjuïc / Eix Gran Via',
    address: 'Gran Via de les Corts Catalanes / Plaça Espanya, Barcelona',
    description: {
      ca: "Eix d'unió clau entre L'Hospitalet i el centre de Barcelona. Enllaç ràpid a Fira Montjuïc, Palau Sant Jordi i Estadi Olímpic.",
      es: "Eje de conexión clave entre L'Hospitalet y el centro de Barcelona. Enlace rápido a Fira Montjuïc, Palau Sant Jordi y Estadio Olímpico.",
      en: "Key strategic corridor connecting L'Hospitalet and central Barcelona. Fast link to Fira Montjuïc and Olympic Stadium.",
      fr: "Axe stratégique reliant L'Hospitalet au centre de Barcelone. Accès rapide à Fira Montjuïc et au Palau Sant Jordi.",
      de: "Wichtige Verbindungsachse zwischen L'Hospitalet und Barcelonas Zentrum. Direkte Anbindung an Fira Montjuïc.",
      it: "Asse strategico tra L'Hospitalet e il centro di Barcellona. Accesso rapido a Fira Montjuïc e allo Stadio Olimpico.",
    },
  },
  {
    id: 'placa-catalunya',
    name: 'Plaça Catalunya & Passeig de Gràcia',
    shortName: 'Plaça Catalunya',
    category: 'central',
    lat: 41.387,
    lng: 2.17,
    eta: '5-7 min',
    distanceFromBase: '5.8 km',
    zone: 'Eixample / Ciutat Vella',
    address: 'Plaça de Catalunya, 1, Barcelona',
    description: {
      ca: "Cor de Barcelona, Eixample i Ciutat Vella. Accés prioritari per carrils bus-taxi per evitar el trànsit i arribar puntual.",
      es: "Corazón neurálgico de Barcelona, Eixample y Ciutat Vella. Acceso por carriles bus-taxi para evitar atascos y llegar a tiempo.",
      en: "City center, Eixample, and Ciutat Vella. Exclusive bus-taxi lane navigation to bypass city congestion on time.",
      fr: "Cœur battant de Barcelone, Eixample et Ciutat Vella. Emprunt des voies de bus-taxi pour éviter les embouteillages.",
      de: "Zentrum Barcelonas, Eixample und Ciutat Vella. Nutzung der Bus-Taxi-Spuren zur Vermeidung von Verzögerungen.",
      it: "Centro di Barcellona, Eixample e Ciutat Vella. Accesso alle corsie preferenziali per evitare il traffico.",
    },
  },
  {
    id: 'port-barcelona',
    name: 'Port de Barcelona (Creuers)',
    shortName: 'Port Creuers',
    category: 'transit',
    lat: 41.363,
    lng: 2.178,
    eta: '7-9 min',
    distanceFromBase: '6.9 km',
    zone: 'Moll Adossat / Port Vell',
    address: 'Moll Adossat (Terminals A, B, C, D, E) & World Trade Center',
    description: {
      ca: "Trasllats directes a les terminals de creuers i estacions marítimes amb maleter de gran capacitat per a equipatge voluminós.",
      es: "Traslados directos a terminales de cruceros y estaciones marítimas con gran maletero para equipajes voluminosos.",
      en: "Direct transfers to cruise terminals A-E, World Trade Center, and ferry docks with high-capacity luggage space.",
      fr: "Transferts directs vers les terminaux de croisières A à E et ferry avec grand coffre pour bagages volumineux.",
      de: "Direktfahrten zu den Kreuzfahrtterminals A-E und WTC mit großem Stauraum für Reisegepäck.",
      it: "Trasferimenti diretti ai terminal crociere A-E e WTC con ampio bagagliaio per valigie voluminose.",
    },
  },
  {
    id: 'camp-nou-lescorts',
    name: 'Camp Nou & Les Corts',
    shortName: 'Camp Nou',
    category: 'leisure',
    lat: 41.3809,
    lng: 2.1228,
    eta: '4-6 min',
    distanceFromBase: '2.8 km',
    zone: 'Les Corts / Diagonal Sud',
    address: "Travessera de les Corts / Avinguda d'Arístides Maillol",
    description: {
      ca: "Àrea universitària, complex comercial i esportiu a tocar de L'Hospitalet. Connexions àgils per la Diagonal.",
      es: "Área universitaria, complejo comercial y deportivo contiguo a L'Hospitalet. Conexiones ágiles por la Diagonal.",
      en: "University campus, shopping, and sports arena adjacent to L'Hospitalet. Seamless Diagonal connections.",
      fr: "Campus universitaire, commerces et complexe sportif jouxtant L'Hospitalet. Accès facile via la Diagonal.",
      de: "Universitätsviertel und Einkaufsbereich direkt an der Grenze zu L'Hospitalet. Schnelle Verbindungen.",
      it: "Polo universitario e commerciale confinante con L'Hospitalet. Collegamenti veloci lungo la Diagonal.",
    },
  },
  {
    id: 'sarria-diagonal',
    name: 'Sarrià - Sant Gervasi & Zona Alta',
    shortName: 'Sarrià',
    category: 'business',
    lat: 41.3935,
    lng: 2.138,
    eta: '6-8 min',
    distanceFromBase: '4.8 km',
    zone: 'Sarrià / Diagonal / Clíniques',
    address: 'Av. Diagonal / Carrer de Mandri / Ganduxer, Barcelona',
    description: {
      ca: "Zona residencial, clíniques mèdiques de referència (Teknon, Quirón, Dexeus) i despatxos d'advocats. Conducció suau i discreta.",
      es: "Zona residencial, clínicas médicas de referencia (Teknon, Quirón, Dexeus) y despachos. Conducción suave y discreta.",
      en: "Prestigious residential district, renowned medical clinics (Teknon, Quirón, Dexeus), and executive offices.",
      fr: "Quartier résidentiel prisé, cliniques médicales réputées (Teknon, Quirón, Dexeus) et cabinets d'affaires.",
      de: "Gehobenes Wohnviertel, renommierte Fachkliniken (Teknon, Quirón, Dexeus) und Kanzleien.",
      it: "Zona residenziale esclusiva, cliniche mediche di riferimento (Teknon, Quirón, Dexeus) e studi professionali.",
    },
  },
  {
    id: 'poblenou-22at',
    name: '22@ Tech District & Poblenou',
    shortName: '22@ Poblenou',
    category: 'business',
    lat: 41.401,
    lng: 2.195,
    eta: '7-9 min',
    distanceFromBase: '8.4 km',
    zone: 'Sant Martí / 22@ Barcelona',
    address: 'Rambla del Poblenou / Carrer de Pallars, Barcelona',
    description: {
      ca: "Districte tecnològic, seus corporatives internacionals, platges de Barcelona i CCIB Fòrum. Facturació mensual per empreses.",
      es: "Distrito tecnológico, sedes corporativas internacionales, playas y CCIB Fòrum. Facturación mensual para empresas.",
      en: "Barcelona's tech innovation hub, multinational headquarters, beachfront, and CCIB Convention Centre.",
      fr: "Pôle technologique, sièges internationaux, plages et centre de congrès CCIB Fòrum.",
      de: "Technologie- und Innovationszentrum, internationale Unternehmenssitze, Strände und CCIB Fòrum.",
      it: "Distretto tecnologico, sedi corporate internazionali, spiagge e centro congressi CCIB Fòrum.",
    },
  },
];

// Polygonal coordinates delimiting the Primary Priority Dispatch Territory (Barcelona & L'Hospitalet)
const PRIMARY_ZONE_COORDS = [
  { lat: 41.415, lng: 2.14 }, // North: Sarrià-Sant Gervasi / Collserola base
  { lat: 41.41, lng: 2.175 }, // North-East: Gràcia / Sagrada Família
  { lat: 41.405, lng: 2.21 }, // East: Poblenou / Port Olímpic
  { lat: 41.38, lng: 2.195 }, // South-East: Barceloneta
  { lat: 41.345, lng: 2.175 }, // Port: Moll Adossat
  { lat: 41.335, lng: 2.135 }, // South: Zona Franca
  { lat: 41.345, lng: 2.11 }, // South-West: Bellvitge / Granvia L'H
  { lat: 41.355, lng: 2.085 }, // West: L'Hospitalet Centre / Cornellà border
  { lat: 41.375, lng: 2.1 }, // West-North: Collblanc / Torrassa / Pubilla Cases
  { lat: 41.395, lng: 2.115 }, // North-West: Zona Universitària / Pedralbes
];

const UI_STRINGS: Record<
  string,
  {
    badge: string;
    title: string;
    subtitle: string;
    liveStatusTitle: string;
    liveStatusDesc: string;
    legendPrimary: string;
    legendPrimaryDesc: string;
    legendMetro: string;
    legendMetroDesc: string;
    selectHub: string;
    allHubs: string;
    etaLabel: string;
    pickupTime: string;
    callDriver: string;
    bookWhatsApp: string;
    detectLocation: string;
    locationDetected: string;
    calculating: string;
    distanceAway: string;
    resetMap: string;
    filterByArea: string;
    guaranteeDriver: string;
    guaranteeMeter: string;
    guaranteeCard: string;
    clickMarkerHint: string;
    orderTaxiNow: string;
    orderTaxiWhatsApp: string;
    distanceLabel: string;
    geoDenied: string;
    geoFailed: string;
  }
> = {
  ca: {
    badge: "Àrea de Servei & Proximitat en Temps Real",
    title: "Cobertura Prioritària a Barcelona i L'Hospitalet",
    subtitle:
      "Visualitza la nostra base central a L'Hospitalet de Llobregat i la xarxa de recollida prioritària amb vehicles en circulació permanent.",
    liveStatusTitle: 'Flota RodaTaxi en Servei Actiu',
    liveStatusDesc:
      "Temps mitjà de recollida de 3 a 8 minuts a L'Hospitalet i districtes de Barcelona.",
    legendPrimary: "Zona Prioritària (L'Hospitalet + BCN Centre)",
    legendPrimaryDesc: '3-6 minuts de recollida garantits',
    legendMetro: 'Àrea Metropolitana (AMB)',
    legendMetroDesc: '8-12 minuts a qualsevol municipi',
    selectHub: 'Tria un punt estratègic per veure temps de recollida:',
    allHubs: 'Tots els punts',
    etaLabel: 'Temps estimat de recollida:',
    pickupTime: 'Temps de recollida',
    callDriver: 'Trucar Xofer',
    bookWhatsApp: 'Demanar Taxi Aquí (WhatsApp)',
    detectLocation: 'Comprova la teva proximitat',
    locationDetected: 'Ubicació detectada',
    calculating: 'Calculant proximitat...',
    distanceAway: 'Distància estimada a la teva posició:',
    resetMap: 'Centrar Mapa',
    filterByArea: 'Punts de recollida immediata:',
    guaranteeDriver: 'Xofer disponible a la zona immediata',
    guaranteeMeter: 'Tarifa oficial regulada per taxímetre o pactada',
    guaranteeCard: 'Pagament amb targeta (Visa, Mastercard, AMEX)',
    clickMarkerHint: 'Clica a qualsevol marcador del mapa per veure el temps de recollida exacte i sol·licitar el teu taxi.',
    orderTaxiNow: 'Demanar Taxi ara',
    orderTaxiWhatsApp: 'Sol·licitar Taxi per WhatsApp',
    distanceLabel: 'Distància:',
    geoDenied: 'Permís de geolocalització denegat.',
    geoFailed: 'No s’ha pogut determinar la teva posició.',
  },
  es: {
    badge: 'Área de Servicio & Proximidad en Tiempo Real',
    title: "Cobertura Prioritaria en Barcelona y L'Hospitalet",
    subtitle:
      "Visualiza nuestra base central en L'Hospitalet de Llobregat y la red de recogida inmediata con vehículos en circulación continua.",
    liveStatusTitle: 'Flota RodaTaxi en Servicio Activo',
    liveStatusDesc:
      "Tiempo medio de recogida de 3 a 8 minutos en L'Hospitalet y distritos de Barcelona.",
    legendPrimary: "Zona Prioritaria (L'Hospitalet + BCN Centro)",
    legendPrimaryDesc: '3-6 minutos de recogida garantizados',
    legendMetro: 'Área Metropolitana (AMB)',
    legendMetroDesc: '8-12 minutos a cualquier municipio',
    selectHub: 'Elige un punto estratégico para ver tiempo de llegada:',
    allHubs: 'Todos los puntos',
    etaLabel: 'Tiempo estimado de recogida:',
    pickupTime: 'Tiempo de recogida',
    callDriver: 'Llamar Chófer',
    bookWhatsApp: 'Pedir Taxi Aquí (WhatsApp)',
    detectLocation: 'Comprueba tu proximidad',
    locationDetected: 'Ubicación detectada',
    calculating: 'Calculando proximidad...',
    distanceAway: 'Distancia estimada a tu posición:',
    resetMap: 'Centrar Mapa',
    filterByArea: 'Puntos de recogida inmediata:',
    guaranteeDriver: 'Chófer disponible en la zona inmediata',
    guaranteeMeter: 'Tarifa oficial regulada por taxímetro o pactada',
    guaranteeCard: 'Pago con tarjeta (Visa, Mastercard, AMEX)',
    clickMarkerHint: 'Haz clic en cualquier marcador del mapa para ver el tiempo de recogida exacto y solicitar tu taxi.',
    orderTaxiNow: 'Pedir Taxi ahora',
    orderTaxiWhatsApp: 'Solicitar Taxi por WhatsApp',
    distanceLabel: 'Distancia:',
    geoDenied: 'Permiso de geolocalización denegado.',
    geoFailed: 'No se ha podido determinar tu ubicación.',
  },
  en: {
    badge: 'Real-Time Service Area & Proximity',
    title: "Priority Coverage Across Barcelona & L'Hospitalet",
    subtitle:
      "Explore our central dispatch base in L'Hospitalet de Llobregat and our live urban pickup network with active vehicles on the road.",
    liveStatusTitle: 'RodaTaxi Fleet in Active Dispatch',
    liveStatusDesc:
      "Average curbside arrival in 3 to 8 minutes across L'Hospitalet and Barcelona districts.",
    legendPrimary: "Priority Zone (L'Hospitalet + Central BCN)",
    legendPrimaryDesc: '3-6 min guaranteed pickup',
    legendMetro: 'Metropolitan Area (AMB)',
    legendMetroDesc: '8-12 min to all 36 municipalities',
    selectHub: 'Select a key transportation hub to view live pickup ETA:',
    allHubs: 'All Pickup Hubs',
    etaLabel: 'Estimated Pickup ETA:',
    pickupTime: 'Pickup ETA',
    callDriver: 'Call Driver',
    bookWhatsApp: 'Request Taxi Here (WhatsApp)',
    detectLocation: 'Check My Proximity',
    locationDetected: 'Location Detected',
    calculating: 'Calculating ETA...',
    distanceAway: 'Estimated distance to your location:',
    resetMap: 'Reset Map View',
    filterByArea: 'Instant pickup hubs:',
    guaranteeDriver: 'Driver available in the immediate vicinity',
    guaranteeMeter: 'Official AMB meter-regulated fare or agreed price',
    guaranteeCard: 'Card payment accepted (Visa, Mastercard, AMEX)',
    clickMarkerHint: 'Click on any marker on the map to see the pickup ETA and request your taxi.',
    orderTaxiNow: 'Request Taxi Now',
    orderTaxiWhatsApp: 'Request Taxi on WhatsApp',
    distanceLabel: 'Distance:',
    geoDenied: 'Geolocation permission denied.',
    geoFailed: 'Could not determine your location.',
  },
  fr: {
    badge: 'Zone de Service & Proximité en Temps Réel',
    title: "Couverture Prioritaire Barcelone & L'Hospitalet",
    subtitle:
      "Découvrez notre base centrale à L'Hospitalet de Llobregat et notre réseau de prise en charge immédiate avec chauffeurs en circulation.",
    liveStatusTitle: 'Flotte RodaTaxi en Service Actif',
    liveStatusDesc:
      "Délai moyen de prise en charge de 3 à 8 minutes sur L'Hospitalet et Barcelone.",
    legendPrimary: "Zone Prioritaire (L'Hospitalet + Centre BCN)",
    legendPrimaryDesc: '3 à 6 min garanties',
    legendMetro: 'Aire Métropolitaine (AMB)',
    legendMetroDesc: '8 à 12 min sur toute la métropole',
    selectHub: 'Choisissez un point pour voir le délai de prise en charge :',
    allHubs: 'Tous les points',
    etaLabel: 'Délai estimé de prise en charge :',
    pickupTime: 'Délai de prise en charge',
    callDriver: 'Appeler Chauffeur',
    bookWhatsApp: 'Commander Taxi Ici (WhatsApp)',
    detectLocation: 'Vérifier ma proximité',
    locationDetected: 'Position détectée',
    calculating: 'Calcul de proximité...',
    distanceAway: 'Distance estimée de votre position :',
    resetMap: 'Recentrer la Carte',
    filterByArea: 'Points de prise en charge :',
    guaranteeDriver: 'Chauffeur disponible dans la zone immédiate',
    guaranteeMeter: 'Tarif officiel réglementé au compteur ou forfait convenu',
    guaranteeCard: 'Paiement par carte (Visa, Mastercard, AMEX)',
    clickMarkerHint: 'Cliquez sur n’importe quel repère sur la carte pour voir le délai exact et commander votre taxi.',
    orderTaxiNow: 'Commander Taxi maintenant',
    orderTaxiWhatsApp: 'Demander Taxi sur WhatsApp',
    distanceLabel: 'Distance :',
    geoDenied: 'Permission de géolocalisation refusée.',
    geoFailed: 'Impossible de déterminer votre position.',
  },
  de: {
    badge: 'Echtzeit-Einsatzgebiet & Pünktlichkeit',
    title: "Prioritätsabdeckung Barcelona & L'Hospitalet",
    subtitle:
      "Sehen Sie unsere Basis in L'Hospitalet de Llobregat und das aktive Chauffeur-Netzwerk für sofortige Abholungen im gesamten Stadtgebiet.",
    liveStatusTitle: 'RodaTaxi-Flotte im aktiven Fahrdienst',
    liveStatusDesc:
      "Durchschnittliche Ankunftszeit von 3 bis 8 Minuten in L'Hospitalet und Barcelona.",
    legendPrimary: "Prioritätszone (L'Hospitalet + Zentrum BCN)",
    legendPrimaryDesc: '3-6 Min. garantierte Abholung',
    legendMetro: 'Metropolregion (AMB)',
    legendMetroDesc: '8-12 Min. in alle Umlandgemeinden',
    selectHub: 'Wählen Sie einen Knotenpunkt für die Abholzeit:',
    allHubs: 'Alle Standorte',
    etaLabel: 'Geschätzte Abholzeit:',
    pickupTime: 'Abholzeit',
    callDriver: 'Chauffeur anrufen',
    bookWhatsApp: 'Hier Taxi anfordern (WhatsApp)',
    detectLocation: 'Meine Nähe prüfen',
    locationDetected: 'Standort ermittelt',
    calculating: 'Entfernung wird berechnet...',
    distanceAway: 'Geschätzte Entfernung zu Ihrem Standort:',
    resetMap: 'Karte zentrieren',
    filterByArea: 'Schnellabhol-Standorte:',
    guaranteeDriver: 'Chauffeur im Nahbereich verfügbar',
    guaranteeMeter: 'Offizieller AMB-Taxametertarif oder vereinbarter Festpreis',
    guaranteeCard: 'Kartenzahlung (Visa, Mastercard, AMEX)',
    clickMarkerHint: 'Klicken Sie auf einen beliebigen Kartenmarker, um die genaue Abholzeit zu sehen und Ihr Taxi anzufordern.',
    orderTaxiNow: 'Jetzt Taxi anfordern',
    orderTaxiWhatsApp: 'Taxi per WhatsApp anfragen',
    distanceLabel: 'Entfernung:',
    geoDenied: 'Standortzugriff verweigert.',
    geoFailed: 'Ihr Standort konnte nicht ermittelt werden.',
  },
  it: {
    badge: 'Area di Servizio & Prossimità in Tempo Reale',
    title: "Copertura Prioritaria Barcellona & L'Hospitalet",
    subtitle:
      "Visualizza la nostra base centrale a L'Hospitalet de Llobregat e la rete di prelievo rapido con veicoli costantemente in servizio.",
    liveStatusTitle: 'Flotta RodaTaxi in Servizio Attivo',
    liveStatusDesc:
      "Tempo medio di arrivo da 3 a 8 minuti a L'Hospitalet e nei distretti di Barcellona.",
    legendPrimary: "Zona Prioritaria (L'Hospitalet + Centro BCN)",
    legendPrimaryDesc: '3-6 min di prelievo garantito',
    legendMetro: 'Area Metropolitana (AMB)',
    legendMetroDesc: '8-12 min in tutti i comuni',
    selectHub: 'Scegli un punto strategico per visualizzare il tempo di arrivo:',
    allHubs: 'Tutti i punti',
    etaLabel: 'Tempo stimato di arrivo:',
    pickupTime: 'Tempo di arrivo',
    callDriver: 'Chiama Autista',
    bookWhatsApp: 'Richiedi Taxi Qui (WhatsApp)',
    detectLocation: 'Verifica la mia prossimità',
    locationDetected: 'Posizione rilevata',
    calculating: 'Calcolo della prossimità...',
    distanceAway: 'Distanza stimata dalla tua posizione:',
    resetMap: 'Ricentra Mappa',
    filterByArea: 'Punti di prelievo immediato:',
    guaranteeDriver: 'Autista disponibile nell’area immediata',
    guaranteeMeter: 'Tariffa ufficiale regolata da tassametro o concordata',
    guaranteeCard: 'Pagamento con carta (Visa, Mastercard, AMEX)',
    clickMarkerHint: 'Clicca su qualsiasi indicatore della mappa per vedere il tempo esatto di arrivo e richiedere il tuo taxi.',
    orderTaxiNow: 'Richiedi Taxi ora',
    orderTaxiWhatsApp: 'Richiedi Taxi su WhatsApp',
    distanceLabel: 'Distanza:',
    geoDenied: 'Permesso di geolocalizzazione negato.',
    geoFailed: 'Impossibile determinare la tua posizione.',
  },
};

/**
 * ServiceAreaPolygon draws the official priority dispatch territory for Barcelona and L'Hospitalet
 */
const ServiceAreaPolygon: React.FC = () => {
  const map = useMap();

  useEffect(() => {
    if (!map || typeof window === 'undefined' || !window.google?.maps) return;

    const primaryPolygon = new window.google.maps.Polygon({
      paths: PRIMARY_ZONE_COORDS,
      strokeColor: '#ffc247',
      strokeOpacity: 0.95,
      strokeWeight: 2.5,
      fillColor: '#ffc247',
      fillOpacity: 0.12,
      map: map,
      clickable: false,
    });

    // Metropolitan broad coverage circle (AMB)
    const metroCircle = new window.google.maps.Circle({
      strokeColor: '#25D366',
      strokeOpacity: 0.45,
      strokeWeight: 1.5,
      fillColor: '#25D366',
      fillOpacity: 0.03,
      map: map,
      center: { lat: 41.365, lng: 2.12 },
      radius: 14000, // 14km metropolitan radius
      clickable: false,
    });

    return () => {
      primaryPolygon.setMap(null);
      metroCircle.setMap(null);
    };
  }, [map]);

  return null;
};

/**
 * MapPanHandler smoothly animates the camera when a hub or user location is selected
 */
const MapPanHandler: React.FC<{
  targetCoords: { lat: number; lng: number } | null;
  zoom?: number;
}> = ({ targetCoords, zoom = 14 }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !targetCoords) return;
    map.panTo(targetCoords);
    map.setZoom(zoom);
  }, [map, targetCoords, zoom]);

  return null;
};

interface ServiceAreaMapProps {
  currentLang?: Language;
}

export const ServiceAreaMap: React.FC<ServiceAreaMapProps> = ({ currentLang = 'ca' }) => {
  const [selectedHub, setSelectedHub] = useState<PickupHub | null>(PICKUP_HUBS[0]);
  const [targetCoords, setTargetCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [targetZoom, setTargetZoom] = useState<number>(13);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
    distanceKm: number;
    estimatedEtaMinutes: number;
  } | null>(null);
  const [isDetectingLocation, setIsDetectingLocation] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const langKey = currentLang in UI_STRINGS ? currentLang : 'ca';
  const text = UI_STRINGS[langKey];

  const handleSelectHub = useCallback((hub: PickupHub) => {
    setSelectedHub(hub);
    setTargetCoords({ lat: hub.lat, lng: hub.lng });
    setTargetZoom(14);
  }, []);

  const handleResetView = useCallback(() => {
    setSelectedHub(null);
    setTargetCoords({ lat: 41.372, lng: 2.138 });
    setTargetZoom(12);
  }, []);

  // Calculate distance between two coordinates in km (Haversine formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of Earth in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // User location proximity detection
  const handleDetectUserLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('La geolocalització no està suportada en aquest navegador.');
      return;
    }

    setIsDetectingLocation(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsDetectingLocation(false);
        const { latitude, longitude } = pos.coords;

        // Base location (L'Hospitalet Central)
        const baseLat = 41.3597;
        const baseLng = 2.0997;
        const dist = calculateDistance(latitude, longitude, baseLat, baseLng);

        // Approximate ETA calculation based on average city speed (35 km/h + 3 min dispatch base)
        const etaMinutes = Math.max(3, Math.round((dist / 35) * 60 + 3));

        setUserLocation({
          lat: latitude,
          lng: longitude,
          distanceKm: parseFloat(dist.toFixed(1)),
          estimatedEtaMinutes: etaMinutes,
        });

        setTargetCoords({ lat: latitude, lng: longitude });
        setTargetZoom(14);
      },
      (err) => {
        setIsDetectingLocation(false);
        setLocationError(
          err.code === 1
            ? text.geoDenied
            : text.geoFailed
        );
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="mt-14 rounded-3xl bg-[#18191e] border border-[#2e2f36] p-6 sm:p-8 shadow-2xl overflow-hidden relative">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#ffc247]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#25D366]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#2a2b30] relative z-10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#202126] border border-[#ffc247]/30 text-[#ffc247] text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#ffc247]" />
            <span>{text.badge}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
            {text.title}
          </h3>
          <p className="text-sm text-[#d5c4ad] font-manrope leading-relaxed">
            {text.subtitle}
          </p>
        </div>

        {/* Live Active Dispatch Indicator & Location Action */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div className="px-4 py-3 rounded-2xl bg-[#202126] border border-[#2f3037] flex items-center gap-3 shadow-md">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]" />
            </span>
            <div>
              <div className="text-xs font-bold text-white font-outfit">
                {text.liveStatusTitle}
              </div>
              <div className="text-[11px] text-[#25D366] font-medium font-manrope">
                {text.liveStatusDesc}
              </div>
            </div>
          </div>

          <button
            onClick={handleDetectUserLocation}
            disabled={isDetectingLocation}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#25262c] hover:bg-[#ffc247] hover:text-[#412d00] text-[#d5c4ad] text-xs font-bold font-manrope border border-[#34353d] transition-all cursor-pointer shadow-sm"
          >
            <LocateFixed
              className={`w-4 h-4 ${isDetectingLocation ? 'animate-spin text-[#ffc247]' : ''}`}
            />
            <span>
              {isDetectingLocation
                ? text.calculating
                : userLocation
                  ? `${text.locationDetected} (${userLocation.estimatedEtaMinutes} min)`
                  : text.detectLocation}
            </span>
          </button>
        </div>
      </div>

      {/* Geolocation feedback banner if active */}
      {userLocation && (
        <div className="mt-4 p-3.5 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-between gap-4 text-xs font-manrope text-white">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
            <span>
              {text.distanceAway} <strong>{userLocation.distanceKm} km</strong> de la base central.
              Temps estimat de recollida:{' '}
              <strong className="text-[#25D366]">
                ~{userLocation.estimatedEtaMinutes} minuts
              </strong>
              .
            </span>
          </div>
          <a
            href={`https://wa.me/34687718447?text=${encodeURIComponent(
              `Hola RodaTaxi, em trobo a uns ${userLocation.distanceKm} km de la base central. Necessito un taxi per recollir-me (ETA aproximat: ${userLocation.estimatedEtaMinutes} min).`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-3 py-1.5 rounded-xl bg-[#25D366] text-black font-bold text-xs hover:bg-[#20ba59] transition-colors"
          >
            {text.orderTaxiNow}
          </a>
        </div>
      )}

      {locationError && (
        <div className="mt-4 p-3 rounded-2xl bg-[#ff4d4d]/10 border border-[#ff4d4d]/30 text-xs text-[#ff9999] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#ff4d4d] shrink-0" />
          <span>{locationError}</span>
        </div>
      )}

      {/* Interactive Quick Hub Selector Chips */}
      <div className="mt-6 mb-4">
        <div className="text-xs font-bold text-[#8a8b92] uppercase tracking-wider mb-2 font-manrope">
          {text.filterByArea}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
          <button
            onClick={handleResetView}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold font-manrope transition-all cursor-pointer ${
              selectedHub === null
                ? 'bg-[#ffc247] text-[#412d00] shadow-sm'
                : 'bg-[#202126] text-[#a3a3a8] hover:text-white border border-[#2e2f36]'
            }`}
          >
            {text.allHubs}
          </button>
          {PICKUP_HUBS.map((hub) => {
            const isSelected = selectedHub?.id === hub.id;
            return (
              <button
                key={hub.id}
                onClick={() => handleSelectHub(hub)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-medium font-manrope transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#ffc247] text-[#412d00] font-bold shadow-md shadow-[#ffc247]/20 scale-102'
                    : 'bg-[#202126] text-[#d5c4ad] hover:text-white hover:bg-[#292a31] border border-[#2e2f36]'
                }`}
              >
                <span>{hub.shortName}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isSelected
                      ? 'bg-[#412d00] text-[#ffc247]'
                      : 'bg-[#2b2c33] text-[#ffc247]'
                  }`}
                >
                  {hub.distanceFromBase}
                </span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-[#412d00]/30 text-[#412d00]'
                      : 'bg-[#2b2c33] text-[#25D366] font-bold'
                  }`}
                >
                  {hub.eta}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map Container & Interactive Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Google Map Box */}
        <div className="lg:col-span-8 h-[440px] sm:h-[480px] rounded-2xl overflow-hidden border border-[#2e2f36] relative shadow-inner bg-[#121316]">
          <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
            <Map
              defaultCenter={{ lat: 41.372, lng: 2.138 }}
              defaultZoom={12}
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              colorScheme="DARK"
              gestureHandling="cooperative"
              disableDefaultUI={false}
              zoomControl={true}
              mapTypeControl={false}
              streetViewControl={false}
              fullscreenControl={true}
              className="w-full h-full"
            >
              {/* Service Territory Polygons */}
              <ServiceAreaPolygon />

              {/* Dynamic Camera Pan Controller */}
              <MapPanHandler targetCoords={targetCoords} zoom={targetZoom} />

              {/* Advanced Markers for Key Pickup Hubs with Distance at a glance */}
              {PICKUP_HUBS.map((hub) => {
                const isSelected = selectedHub?.id === hub.id;
                const isBase = hub.category === 'base';

                return (
                  <AdvancedMarker
                    key={hub.id}
                    position={{ lat: hub.lat, lng: hub.lng }}
                    onClick={() => handleSelectHub(hub)}
                    title={`${hub.name} - Distància: ${hub.distanceFromBase}, ETA: ${hub.eta}`}
                  >
                    <div
                      className={`relative cursor-pointer transition-transform duration-200 ${
                        isSelected ? 'scale-125 z-50' : 'hover:scale-110 z-10'
                      }`}
                    >
                      {/* Outer pulse for base */}
                      {isBase && (
                        <span className="absolute -inset-2 rounded-full bg-[#ffc247] opacity-40 animate-ping pointer-events-none" />
                      )}

                      {/* Custom Marker Pin showing Name & Distance at a glance */}
                      <div
                        className={`px-2.5 py-1.5 rounded-full shadow-xl flex items-center gap-1.5 border transition-all ${
                          isBase
                            ? 'bg-[#ffc247] text-[#412d00] border-white font-extrabold ring-2 ring-[#ffc247]/50'
                            : isSelected
                              ? 'bg-white text-black border-[#ffc247] font-bold ring-2 ring-[#ffc247]'
                              : 'bg-[#1b1b1f] text-white border-[#3a3b43] hover:border-[#ffc247]'
                        }`}
                      >
                        <Car
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isBase
                              ? 'text-[#412d00]'
                              : isSelected
                                ? 'text-[#ffc247]'
                                : 'text-[#25D366]'
                          }`}
                        />
                        <span className="text-[11px] whitespace-nowrap font-bold font-outfit">
                          {hub.shortName}
                        </span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap ${
                            isBase
                              ? 'bg-[#412d00]/15 text-[#412d00]'
                              : isSelected
                                ? 'bg-[#ffc247] text-[#412d00]'
                                : 'bg-[#2b2c33] text-[#ffc247]'
                          }`}
                        >
                          {hub.distanceFromBase}
                        </span>
                      </div>
                    </div>
                  </AdvancedMarker>
                );
              })}

              {/* User Detected Location Marker if active */}
              {userLocation && (
                <AdvancedMarker
                  position={{ lat: userLocation.lat, lng: userLocation.lng }}
                  title="La teva posició"
                >
                  <div className="relative">
                    <span className="absolute -inset-2 rounded-full bg-[#25D366] opacity-50 animate-ping" />
                    <div className="w-5 h-5 rounded-full bg-[#25D366] border-2 border-white shadow-lg flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  </div>
                </AdvancedMarker>
              )}

              {/* InfoWindow popup on selected hub */}
              {selectedHub && (
                <InfoWindow
                  position={{ lat: selectedHub.lat, lng: selectedHub.lng }}
                  onCloseClick={() => setSelectedHub(null)}
                  headerDisabled={true}
                  className="custom-google-infowindow"
                >
                  <div className="p-2.5 text-black max-w-[260px]">
                    <div className="flex items-center justify-between gap-1.5 text-xs font-bold text-[#b47a00] uppercase mb-1.5">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#b47a00]" />
                        <span>{selectedHub.eta}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#b47a00]/15 text-[#6b4700] font-extrabold text-[11px]">
                        {text.distanceLabel} {selectedHub.distanceFromBase}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-gray-900 leading-snug">
                      {selectedHub.name}
                    </div>
                    <div className="text-[11px] text-gray-600 mt-1 mb-2.5">
                      {selectedHub.address}
                    </div>
                    <a
                      href={`https://wa.me/34687718447?text=${encodeURIComponent(
                        `Hola RodaTaxi, desitjo sol·licitar un taxi a ${selectedHub.name} (${selectedHub.address}) - Distància: ${selectedHub.distanceFromBase}, ETA: ${selectedHub.eta}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center py-2 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-extrabold text-xs transition-colors shadow-sm"
                    >
                      {text.bookWhatsApp}
                    </a>
                  </div>
                </InfoWindow>
              )}
            </Map>
          </APIProvider>

          {/* Floating Map Controls & Overlays */}
          <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
            <button
              onClick={handleResetView}
              title={text.resetMap}
              className="p-2.5 rounded-xl bg-[#1b1b1f]/90 hover:bg-[#ffc247] hover:text-[#412d00] text-white border border-[#2e2f36] shadow-lg backdrop-blur-sm transition-all cursor-pointer"
            >
              <Compass className="w-4 h-4" />
            </button>
          </div>

          {/* Map Legend Overlay */}
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto z-10 p-2.5 rounded-xl bg-[#1b1b1f]/90 border border-[#2e2f36] backdrop-blur-md text-[11px] font-manrope text-[#d5c4ad] shadow-lg flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#ffc247]/30 border border-[#ffc247]" />
              <span className="font-semibold text-white">{text.legendPrimary}</span>
              <span className="text-[#93949a]">({text.legendPrimaryDesc})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#25D366]/20 border border-[#25D366]" />
              <span className="font-semibold text-white">{text.legendMetro}</span>
              <span className="text-[#93949a]">({text.legendMetroDesc})</span>
            </div>
          </div>
        </div>

        {/* Selected Hub Details & Immediate Dispatch Actions Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between p-6 rounded-2xl bg-[#1f2026] border border-[#2e2f36] shadow-xl">
          {selectedHub ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#ffc247]/10 text-[#ffc247] border border-[#ffc247]/30 uppercase tracking-wider">
                  {selectedHub.zone}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-[#ffc247]/15 border border-[#ffc247]/30 text-[#ffc247] text-xs font-bold">
                    📍 {selectedHub.distanceFromBase}
                  </span>
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] text-xs font-bold">
                    <Clock className="w-3 h-3" />
                    <span>{selectedHub.eta}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white font-outfit mb-1">
                  {selectedHub.name}
                </h4>
                <div className="flex items-start gap-1.5 text-xs text-[#93949a] font-manrope">
                  <MapPin className="w-3.5 h-3.5 text-[#ffc247] shrink-0 mt-0.5" />
                  <span>{selectedHub.address}</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#25262c] border border-[#34353d] text-xs text-[#d5c4ad] font-manrope leading-relaxed">
                {selectedHub.description[langKey] || selectedHub.description.ca}
              </div>

              {/* Guarantees for this hub */}
              <div className="space-y-1.5 pt-2">
                <div className="flex items-center gap-2 text-xs text-[#d5c4ad] font-manrope">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{text.guaranteeDriver}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#d5c4ad] font-manrope">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{text.guaranteeMeter}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#d5c4ad] font-manrope">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{text.guaranteeCard}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 my-auto text-center py-6">
              <div className="w-12 h-12 rounded-2xl bg-[#25262c] border border-[#ffc247]/30 flex items-center justify-center mx-auto text-[#ffc247]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white font-outfit mb-1">
                  {text.selectHub}
                </h4>
                <p className="text-xs text-[#93949a] font-manrope">
                  {text.clickMarkerHint}
                </p>
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div className="pt-5 mt-6 border-t border-[#2a2b30] flex flex-col gap-2.5">
            {selectedHub ? (
              <a
                href={`https://wa.me/34687718447?text=${encodeURIComponent(
                  `Hola RodaTaxi, desitjo sol·licitar un taxi a ${selectedHub.name} (${selectedHub.address}). ETA: ${selectedHub.eta}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-bold text-xs shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-black text-black" />
                <span>{text.bookWhatsApp}</span>
              </a>
            ) : (
              <a
                href={`https://wa.me/34687718447?text=${encodeURIComponent(
                  "Hola RodaTaxi, necessito consultar la disponibilitat d'un taxi a Barcelona o L'Hospitalet:"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-bold text-xs shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-black text-black" />
                <span>{text.orderTaxiWhatsApp}</span>
              </a>
            )}

            <a
              href="tel:+34687718447"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25262c] hover:bg-[#ffc247] hover:text-[#412d00] text-white font-manrope font-bold text-xs transition-all cursor-pointer border border-[#34353d]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{text.callDriver}: +34 687 71 84 47</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
