import { Language, Translations } from '../types';
import { translationExtensions } from './translationsExtensions';

const rawTranslations: Record<Language, any> = {
  ca: {
    nav: {
      services: 'Serveis',
      airportTransfers: 'Airport Transfers',
      areas: 'Àrees',
      whyRodaTaxi: 'Per què RodaTaxi',
      howItWorks: 'Com Funciona',
      reviews: 'Opinions',
      faq: 'FAQ',
      blog: 'Blog',
    },
    actions: {
      callNow: 'Truca Ara',
      callNowFull: 'Trucar Ara (+34 687 71 84 47)',
      callForTransfer: 'Trucar per al Trasllat',
      callShort: 'Trucar',
      bookWhatsApp: 'Reservar per WhatsApp',
      whatsappDirect: 'WhatsApp Dispatch',
      askTaxiHere: 'Demanar Taxi Aquí',
      requestOnWhatsApp: 'Demanar per WhatsApp',
    },
    hero: {
      badge: 'SERVEI 24/7 • DISPONIBILITAT IMMEDIATA',
      titleStart: 'Servei de Taxi Premium a ',
      titleHighlight: 'Barcelona',
      titleEnd: ' i Àrea Metropolitana',
      description:
        "Transport ràpid, segur i de màxima confiança les 24 hores. Trasllats a l'aeroport El Prat, estacions de tren, hotels i viatges de llarg recorregut. Sense formularis: contacte immediat per trucada directa o WhatsApp.",
      trust1: 'Disponible 24/7',
      trust2: 'Tarifes Oficials',
      trust3: 'Immediat o Reserva',
      trust4: 'Bizum, Targeta, Efectiu',
      responseTime: 'Temps mitjà de resposta: 5 minuts',
      badgeOfficial: 'OFICIAL',
      badgeSub: "Seu a L'Hospitalet • Cobertura BCN",
    },
    servicesSection: {
      tag: 'Mobilitat Integral a Tot Barcelona',
      title: 'Serveis de Transport a Mida a Barcelona i AMB',
      subtitle:
        "Cobertura total a tots els districtes de Barcelona, aeroport, port, hospitals, fires i municipis metropolitans. Parla directament amb el xofer sense intermediaris.",
      badge: '10 Districtes • 36 Municipis AMB • 24/7',
      items: [
        {
          id: 's1',
          icon: 'local_taxi',
          title: 'Taxi Urbà Barcelona (10 Districtes)',
          description:
            'Recorreguts ràpids i còmodes per qualsevol barri de Barcelona. Accés exclusiu a carrils bus-taxi per estalviar temps i esquivar embussos.',
          badge: 'Tots els districtes',
          category: 'city',
        },
        {
          id: 's2',
          icon: 'flight_takeoff',
          title: 'Aeroport Barcelona El Prat (T1 & T2)',
          description:
            "Connexió directa amb totes les terminals amb seguiment de vols en temps real. Recollida puntual a l'exterior de la terminal sense esperes.",
          badge: 'Seguiment de vol 24h',
          category: 'transit',
        },
        {
          id: 's3',
          icon: 'ship',
          title: 'Port de Barcelona & Terminals Creuers',
          description:
            'Trasllats directes a les terminals de creuers del Moll Adossat (A, B, C, D, E), World Trade Center i Marina Vela amb maleter ampli.',
          badge: 'Moll Adossat & WTC',
          category: 'transit',
        },
        {
          id: 's4',
          icon: 'train',
          title: 'Estacions AVE Sants, França & Passeig de Gràcia',
          description:
            'Enllaç ràpid sincronitzat amb les sortides i arribades de trens d’alta velocitat AVE, Avlo, Ouigo, Iryo i Rodalies de Catalunya.',
          badge: 'AVE & Rodalies',
          category: 'transit',
        },
        {
          id: 's5',
          icon: 'heart_pulse',
          title: 'Hospitals, Clíniques & Urgències Mèdiques 24h',
          description:
            'Trasllats sanitaris i visites a Vall d’Hebron, Hospital Clínic, Bellvitge, Quirón, Teknon, Dexeus i Sant Joan de Déu. Assistència prioritari i pacient.',
          badge: 'Sanitari & Urgències',
          category: 'medical',
        },
        {
          id: 's6',
          icon: 'building_2',
          title: 'Fira Barcelona & Grans Congressos (MICE / MWC)',
          description:
            'Mobilitat per a congressistes i expositors a Fira Gran Via, Fira Montjuïc, CCIB Fòrum i Palau de Congressos. Arribades i recollides sense cues.',
          badge: 'Fira Gran Via & Montjuïc',
          category: 'corporate',
        },
        {
          id: 's7',
          icon: 'briefcase',
          title: 'Transport Corporatiu & Empreses',
          description:
            'Servei preferent per a directius i equips a 22@ Poblenou, Plaça Europa, Zona Franca i parcs empresarials amb facturació mensual unificada.',
          badge: 'Facturació mensual',
          category: 'corporate',
        },
        {
          id: 's8',
          icon: 'hotel',
          title: 'Hotels, Resorts & Apartaments Turístics',
          description:
            'Recollida i trasllat porta a porta a qualsevol hotel o allotjament de Barcelona, Sitges i la costa. Conductor de confiança i atenció 24h.',
          badge: 'Porta a porta',
          category: 'city',
        },
        {
          id: 's9',
          icon: 'alt_route',
          title: 'Àrea Metropolitana & 36 Municipis AMB',
          description:
            "Desplaçaments àgils connectant L'Hospitalet, Badalona, Cornellà, Sant Cugat, El Prat, Esplugues, Sant Boi, Gavà, Castelldefels i rodalia.",
          badge: '36 municipis AMB',
          category: 'city',
        },
        {
          id: 's10',
          icon: 'navigation',
          title: 'Viatges Llarg Recorregut & Catalunya',
          description:
            'Trajectes a Girona, Tarragona, Montserrat, Sitges, Costa Brava, Salou, PortAventura, Lleida o Andorra amb preu pactat de confiança.',
          badge: 'Preu tancat pactat',
          category: 'intercity',
        },
        {
          id: 's11',
          icon: 'sparkles',
          title: 'Oci Nocturn & Retorn Segur 24/7',
          description:
            'Torna a casa amb màxima seguretat i sense cues des de discoteques, restaurants d’autor, concerts al Palau Sant Jordi o l’Estadi Olímpic.',
          badge: 'Retorn segur 24h',
          category: 'city',
        },
        {
          id: 's12',
          icon: 'compass',
          title: 'Tours Turístics & Rutes Panoràmiques a Mida',
          description:
            'Recorreguts privats per la Sagrada Família, Park Güell, miradors de Montjuïc, Tibidabo i Passeig de Gràcia al teu propi ritme.',
          badge: 'Ruta personalitzada',
          category: 'intercity',
        },
        {
          id: 's13',
          icon: 'package',
          title: 'Missatgeria Exprés & Documentació Urgent',
          description:
            'Lliurament directe, immediat i confidencial de documents notarials, claus, mostres o paqueteria crítica porta a porta a tota la ciutat.',
          badge: 'Lliurament immediat',
          category: 'corporate',
        },
        {
          id: 's14',
          icon: 'badge',
          title: 'Aeroport Meet & Greet VIP a Terminal',
          description:
            'Xofer esperant a la sala d’arribades amb cartell nominal personalitzat, assistència amb l’equipatge i acompanyament exclusiu al taxi.',
          badge: 'Servei VIP',
          category: 'transit',
        },
        {
          id: 's15',
          icon: 'event_available',
          title: 'Reserva Anticipada Garantida 24/7',
          description:
            'Programa el teu taxi amb hores o dies d’antelació per a vols de matinada o cites crítiques. Puntualitat estricta i xofer confirmat.',
          badge: 'Puntualitat garantida',
          category: 'city',
        },
      ],
    },
    airportSection: {
      tag: 'Connexió Aèria Sense Estrès',
      title: "Trasllats a l'Aeroport El Prat (T1 & T2)",
      description:
        "Comença o acaba el teu viatge amb total comoditat. Ens encarreguem de monitorar el teu vol per adaptar-nos a qualsevol canvi d'horari o retard imprevist.",
      imageAlt:
        "Vehicle executiu de luxe recollint passatgers amb equipatge a la Terminal 1 de l'Aeroport Josep Tarradellas Barcelona-El Prat",
      badgeTitle: 'Aeroport BCN El Prat',
      badgeSub: 'Terminals T1 & T2',
      f1Title: 'Seguiment de Vol en Temps Real',
      f1Desc:
        "Si el teu vol s'avança o s'endarrereix, el teu xofer estarà allà a l'hora exacta d'aterratge sense recàrrecs addicionals.",
      f2Title: 'Punt de Trobada Clar i Senyalitzat',
      f2Desc:
        "T'esperem al punt acordat de la terminal (arribades T1 o T2) amb assistència directa per carregar el teu equipatge.",
      f3Title: 'Gran Capacitat per a Maletes',
      f3Desc:
        "Maleters amplis i nets dissenyats per transportar còmodament l'equipatge de viatgers individuals, famílies o executius.",
    },
    areasSection: {
      tag: 'Cobertura Territorial',
      title: 'Zones Principals de Servei',
      subtitle:
        "Des del nostre punt estratègic a L'Hospitalet de Llobregat, oferim una resposta ràpida a tota l'àrea metropolitana de Barcelona.",
      areas: [
        {
          id: 'a1',
          icon: 'location_city',
          title: 'Barcelona Ciutat',
          description:
            'Eixample, Ciutat Vella, Gràcia, Sarrià-Sant Gervasi, Les Corts, Sant Martí, Sants-Montjuïc, Poblenou i Horta-Guinardó.',
          highlight: 'Recollida immediata',
          highlightIcon: 'bolt',
        },
        {
          id: 'a2',
          icon: 'home_pin',
          title: "L'Hospitalet de Llobregat",
          badge: 'SEU',
          description:
            'Centre, Bellvitge, Santa Eulàlia, Collblanc, La Florida, Fira Gran Via i Districte Econòmic.',
          highlight: 'Recollida immediata',
          highlightIcon: 'check_circle',
        },
        {
          id: 'a3',
          icon: 'near_me',
          title: 'Baix Llobregat',
          description:
            'Cornellà de Llobregat, Esplugues de Llobregat, Sant Boi, El Prat de Llobregat, Sant Joan Despí, Gavà i Castelldefels.',
          highlight: '24h Disponibilitat',
          highlightIcon: 'schedule',
        },
        {
          id: 'a4',
          icon: 'map',
          title: 'Àrea Metropolitana & Vallès',
          description:
            'Badalona, Santa Coloma de Gramenet, Sant Cugat del Vallès, Sabadell, Terrassa, Cerdanyola i voltants.',
          highlight: 'Rutes optimitzades',
          highlightIcon: 'directions_car',
        },
      ],
      coordTitle: 'Punt de Coordinació Central & Base Oficial',
      coordAddress:
        "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona",
    },
    whySection: {
      tag: 'Confiança & Professionalitat',
      title: 'Per què Triar RodaTaxi?',
      subtitle:
        "Compromesos amb l'excel·lència en cada trajecte, combinant la comoditat d'un xofer privat amb les garanties oficials.",
      pillars: [
        {
          number: '01',
          title: 'Puntualitat i Fiabilitat Absoluta',
          description:
            "Respectem escrupolosament el teu temps. El teu vehicle arriba puntualment a l'hora i lloc sol·licitats sense retards.",
        },
        {
          number: '02',
          title: 'Conductors Acreditats i Amables',
          description:
            'Xofers professionals amb llicència oficial, dilatada experiència i formació en atenció al client i idiomes.',
        },
        {
          number: '03',
          title: 'Resposta Immediata per WhatsApp',
          description:
            "Sense centraletes robotitzades. Envia un missatge i obtén resposta i confirmació directa en menys d'un minut.",
        },
        {
          number: '04',
          title: 'Flota Confortable i Higienitzada',
          description:
            'Vehicles moderns, impecablement nets, amb climatitzador individualitzat i espai ampli per a passatgers i equipatge.',
        },
        {
          number: '05',
          title: 'Coneixement Profund de Barcelona',
          description:
            'Dominem cada carrer, drecera i patró de trànsit de Barcelona i rodalia per escollir sempre la ruta més eficient.',
        },
        {
          number: '06',
          title: 'Preus Transparents Sense Sorpreses',
          description:
            "Taxímetre oficial reglamentat o tarifa fixa prèviament pactada per a trajectes d'aeroport i viatges llargs.",
        },
      ],
    },
    howSection: {
      tag: 'Fàcil i Immediat',
      title: 'Com Funciona el Servei',
      subtitle:
        "Oblida't d'omplir formularis llargs o donar-te d'alta en aplicacions complexes. El teu taxi en només 3 passos:",
      steps: [
        {
          step: 1,
          title: 'Contacta Directament',
          description:
            "Fes una trucada directa al +34 687 71 84 47 o envia'ns un WhatsApp ràpid des de qualsevol dispositiu.",
          extra: 'Trucada o WhatsApp',
        },
        {
          step: 2,
          title: 'Indica Ruta i Hora',
          description:
            'Digues-nos el punt de recollida, destí, número de passatgers i si necessites el taxi de forma immediata o per a una reserva futura.',
          extra: 'Confirmació instantània',
        },
        {
          step: 3,
          title: 'Viatja amb Confort',
          description:
            'El conductor professional arriba al punt indicat. Gaudeix del trajecte i paga còmodament amb targeta, Bizum o efectiu en arribar.',
          extra: 'Trajecte garantit',
        },
      ],
    },
    reviewsSection: {
      tag: 'Opinions de Clients',
      title: 'Experiències Reals a RodaTaxi',
      subtitle:
        "Descobreix per què particulars i empreses confien diàriament en el nostre servei de trasllat a Barcelona i l'Hospitalet.",
      score: '4.9 / 5',
      platform: '(Google & WhatsApp)',
      items: [
        {
          id: 'r1',
          author: 'Jordi Puigverd',
          tag: 'TRASLLAT AEROPORT T1',
          rating: 5,
          text: '"Vam reservar per WhatsApp per anar a la Terminal 1 a les 5:00 del matí. El xofer va arribar 10 minuts abans. Conducció suau i cotxe impecable. Totalment recomanable!"',
        },
        {
          id: 'r2',
          author: 'Marta Soler (BCN Events)',
          tag: 'VIATGE DE NEGOCIS FIRA GRAN VIA',
          rating: 5,
          text: '"Necessitava transportar clients internacionals al congrés de Fira Gran Via. Servei seriós, vehicle netíssim i atenció en anglès de primer nivell. Seguirem comptant amb ells."',
        },
        {
          id: 'r3',
          author: 'David Ross',
          tag: 'SERVEI DE BENVINGUDA MEET & GREET',
          rating: 5,
          text: '"El meu vol procedent de Londres va arribar amb 40 minuts de retard i el xofer m\'estava esperant amb el cartell amb el meu nom sense problemes. Tracte exquisit."',
        },
        {
          id: 'r4',
          author: 'Laura Giménez',
          tag: 'TRAYECTE INTERURBÀ SANTS-SITGES',
          rating: 5,
          text: '"Vam trucar des de l\'estació de Sants per anar fins a Sitges. En 5 minuts teníem el cotxe a la porta. Preu transparent i vam poder pagar amb Bizum fàcilment."',
        },
      ],
    },
    faqSection: {
      tag: 'Resolem els teus dubtes',
      title: 'Preguntes Freqüents (FAQ)',
      subtitle:
        "Tot el que has de saber abans de demanar el teu taxi a Barcelona o L'Hospitalet.",
      items: [
        {
          question: 'Com puc reservar un taxi per WhatsApp?',
          answer:
            'Només has de prémer el botó de WhatsApp a la nostra web o enviar un missatge directe al +34 687 71 84 47 amb la teva adreça de recollida, destí i hora desitjada. El nostre equip et respondrà a l\'instant confirmant el servei.',
        },
        {
          question:
            "Feu trasllats d'anada i tornada a l'Aeroport del Prat (T1 i T2)?",
          answer:
            'Sí, cobrim tant les sortides des de qualsevol punt de Barcelona i voltants cap a l\'aeroport com les recollides a les terminals T1 i T2 a qualsevol hora del dia o de la nit, els 365 dies de l\'any.',
        },
        {
          question: "Puc reservar amb dies d'antelació?",
          answer:
            'I tant. Pots programar el teu trasllat per demà, la setmana vinent o el mes que ve. Tindràs la garantia i tranquil·litat que el teu vehicle estarà al punt indicat a l\'hora exacta acordada.',
        },
        {
          question: "Quins mètodes de pagament s'accepten?",
          answer:
            'Acceptem tots els mètodes habituals: targetes bancàries de crèdit i dèbit (Visa, Mastercard, American Express, Apple Pay, Google Pay), pagament instantani amb Bizum i efectiu. Si requereixes factura d\'empresa, te la proporcionem a l\'instant.',
        },
        {
          question: 'Quines són les zones principals de cobertura?',
          answer:
            "La nostra seu principal és a L'Hospitalet de Llobregat, Barcelona i oferim cobertura immediata a tot Barcelona ciutat, Baix Llobregat (Cornellà, Esplugues, El Prat, Sant Boi, Castelldefels) i viatges interurbans cap a Girona, Tarragona o Andorra.",
        },
        {
          question: 'Què passa si el meu vol arriba amb retard?',
          answer:
            "No t'has de preocupar per res. Fem el seguiment del teu número de vol en temps real. El xofer s'ajusta automàticament a la nova hora d'aterratge sense que hagis d'abonar cap penalització o recàrrec addicional per temps d'espera per motius de vol.",
        },
      ],
    },
    finalCta: {
      tag: 'DISPONIBLE ARA MATEIX',
      title: 'Necessites un taxi ara mateix o vols programar el teu viatge?',
      description:
        "Posa't en contacte amb nosaltres directament. Sense formularis innecessaris, atenció immediata per trucada o WhatsApp les 24 hores del dia.",
    },
    footer: {
      about:
        "Servei oficial de taxi privat i trasllats corporatius amb seu a Barcelona i L'Hospitalet de Llobregat. Puntualitat garantida, atenció multilingüe 24/7 i vehicles premium per a estacions i aeroports.",
      routesTitle: 'Serveis & Rutes',
      areasTitle: 'Cobertura',
      langTitle: 'Idiomes & Assistència',
      langSub: 'Atenció directa 24 hores en la teva llengua:',
      rights: '© 2025 RodaTaxi Barcelona. Tots els drets reservats.',
      legalNotice: 'Avís Legal',
      privacyPolicy: 'Política de Privacitat',
      cookiePolicy: 'Política de Cookies',
      routesList: [
        'Aeroport BCN El Prat (T1 / T2)',
        'Estació Barcelona Sants',
        "Fira Gran Via & L'Hospitalet",
        'Viatges Corporatius & MICE',
        'Trasllats Port de Creuers',
      ],
      areasList: [
        'Barcelona Centre',
        "L'Hospitalet de Llobregat",
        'El Baix Llobregat',
        'Badalona & Maresme',
        'Sitges & Costa Daurada',
      ],
    },
    mobileBar: {
      call: 'Truca Ara',
      whatsapp: 'WhatsApp',
    },
  },

  es: {
    nav: {
      services: 'Servicios',
      airportTransfers: 'Traslados Aeropuerto',
      areas: 'Zonas',
      whyRodaTaxi: 'Por qué RodaTaxi',
      howItWorks: 'Cómo Funciona',
      reviews: 'Opiniones',
      faq: 'FAQ',
      blog: 'Blog',
    },
    actions: {
      callNow: 'Llamar Ahora',
      callNowFull: 'Llamar Ahora (+34 687 71 84 47)',
      callForTransfer: 'Llamar para Traslado',
      callShort: 'Llamar',
      bookWhatsApp: 'Reservar por WhatsApp',
      whatsappDirect: 'WhatsApp Dispatch',
      askTaxiHere: 'Pedir Taxi Aquí',
      requestOnWhatsApp: 'Pedir por WhatsApp',
    },
    hero: {
      badge: 'SERVICIO 24/7 • DISPONIBILIDAD INMEDIATA',
      titleStart: 'Servicio de Taxi Premium en ',
      titleHighlight: 'Barcelona',
      titleEnd: ' y Área Metropolitana',
      description:
        'Transporte rápido, seguro y de máxima confianza las 24 horas. Traslados al aeropuerto El Prat, estaciones de tren, hoteles y viajes de largo recorrido. Sin formularios: contacto inmediato por llamada directa o WhatsApp.',
      trust1: 'Disponible 24/7',
      trust2: 'Tarifas Oficiales',
      trust3: 'Inmediato o Reserva',
      trust4: 'Bizum, Tarjeta, Efectivo',
      responseTime: 'Tiempo medio de respuesta: 5 minutos',
      badgeOfficial: 'OFICIAL',
      badgeSub: "Sede en L'Hospitalet • Cobertura BCN",
    },
    servicesSection: {
      tag: 'Movilidad Integral en Toda Barcelona',
      title: 'Servicios de Transporte a Medida en Barcelona y AMB',
      subtitle:
        'Cobertura total en todos los distritos de Barcelona, aeropuerto, puerto, hospitales, recintos feriales y municipios metropolitanos. Trato directo con tu chófer sin intermediarios.',
      badge: '10 Distritos • 36 Municipios AMB • 24/7',
      items: [
        {
          id: 's1',
          icon: 'local_taxi',
          title: 'Barcelona Taxi Urbano (10 Distritos)',
          description:
            'Recorridos rápidos y cómodos por cualquier barrio de Barcelona. Acceso exclusivo a carriles bus-taxi para evitar atascos y llegar puntual.',
          badge: 'Todos los distritos',
          category: 'city',
        },
        {
          id: 's2',
          icon: 'flight_takeoff',
          title: 'Aeropuerto Barcelona El Prat (T1 & T2)',
          description:
            'Conexión directa con todas las terminales y monitorización de vuelos en tiempo real. Recogida puntual en el exterior de la terminal sin esperas.',
          badge: 'Seguimiento de vuelo 24h',
          category: 'transit',
        },
        {
          id: 's3',
          icon: 'ship',
          title: 'Puerto de Barcelona & Terminales de Cruceros',
          description:
            'Traslados directos a los muelles de cruceros de Moll Adossat (A, B, C, D, E), World Trade Center y Marina Vela con maletero de gran capacidad.',
          badge: 'Moll Adossat & WTC',
          category: 'transit',
        },
        {
          id: 's4',
          icon: 'train',
          title: 'Estaciones AVE Sants, França & Passeig de Gràcia',
          description:
            'Enlace rápido coordinado con llegadas y salidas de trenes de alta velocidad AVE, Avlo, Ouigo, Iryo y Rodalies de Catalunya.',
          badge: 'AVE & Rodalies',
          category: 'transit',
        },
        {
          id: 's5',
          icon: 'heart_pulse',
          title: 'Hospitales, Clínicas & Urgencias Médicas 24h',
          description:
            'Traslados sanitarios y consultas en Vall d’Hebron, Hospital Clínic, Bellvitge, Quirón, Teknon, Dexeus y Sant Joan de Déu con máximo cuidado.',
          badge: 'Sanitario & Urgencias',
          category: 'medical',
        },
        {
          id: 's6',
          icon: 'building_2',
          title: 'Fira Barcelona & Grandes Congresos (MICE / MWC)',
          description:
            'Movilidad ejecutiva para congresos en Fira Gran Via, Fira Montjuïc, CCIB Fòrum y Palau de Congressos. Llegadas y salidas sin colas.',
          badge: 'Fira Gran Via & Montjuïc',
          category: 'corporate',
        },
        {
          id: 's7',
          icon: 'briefcase',
          title: 'Transporte Corporativo & Empresas',
          description:
            'Servicio preferente para directivos y equipos en 22@ Poblenou, Plaça Europa, Zona Franca y parques empresariales con facturación mensual unificada.',
          badge: 'Facturación mensual',
          category: 'corporate',
        },
        {
          id: 's8',
          icon: 'hotel',
          title: 'Hoteles, Resorts & Apartamentos Turísticos',
          description:
            'Recogida y entrega puerta a puerta en cualquier hotel, boutique o alojamiento de Barcelona, Sitges y costa. Chófer de confianza.',
          badge: 'Puerta a puerta',
          category: 'city',
        },
        {
          id: 's9',
          icon: 'alt_route',
          title: 'Área Metropolitana & 36 Municipios AMB',
          description:
            "Desplazamientos ágiles conectando L'Hospitalet, Badalona, Cornellà, Sant Cugat, El Prat, Esplugues, Sant Boi, Gavà, Castelldefels y alrededores.",
          badge: '36 municipios AMB',
          category: 'city',
        },
        {
          id: 's10',
          icon: 'navigation',
          title: 'Viajes Largo Recorrido & Toda Cataluña',
          description:
            'Trayectos a Girona, Tarragona, Montserrat, Sitges, Costa Brava, Salou, PortAventura, Lleida o Andorra con precio cerrado de antemano.',
          badge: 'Precio cerrado pactado',
          category: 'intercity',
        },
        {
          id: 's11',
          icon: 'sparkles',
          title: 'Ocio Nocturno & Retorno Seguro 24/7',
          description:
            'Vuelve a casa con total seguridad y sin colas desde discotecas, restaurantes de autor, festivales o conciertos en Palau Sant Jordi y Estadi Olímpic.',
          badge: 'Retorno seguro 24h',
          category: 'city',
        },
        {
          id: 's12',
          icon: 'compass',
          title: 'Tours Turísticos & Rutas Panorámicas a Medida',
          description:
            'Visitas privadas a tu propio ritmo por Sagrada Família, Park Güell, miradores de Montjuïc, Tibidabo y Passeig de Gràcia con conductor local.',
          badge: 'Ruta personalizada',
          category: 'intercity',
        },
        {
          id: 's13',
          icon: 'package',
          title: 'Mensajería Exprés & Encomiendas Urgentes',
          description:
            'Entrega directa, inmediata y confidencial de documentos notariales, llaves, muestras o paquetería crítica puerta a puerta en toda la ciudad.',
          badge: 'Entrega directa',
          category: 'corporate',
        },
        {
          id: 's14',
          icon: 'badge',
          title: 'Meet & Greet VIP en Terminales',
          description:
            'Chófer esperando en la sala de llegadas con cartel nominativo, asistencia personalizada con equipaje y acompañamiento exclusivo al vehículo.',
          badge: 'Servicio VIP',
          category: 'transit',
        },
        {
          id: 's15',
          icon: 'event_available',
          title: 'Taxi Programado Garantizado 24/7',
          description:
            'Programa tu taxi con horas o días de antelación para vuelos de madrugada o compromisos críticos. Puntualidad estricta y vehículo asegurado.',
          badge: 'Puntualidad 100%',
          category: 'city',
        },
      ],
    },
    airportSection: {
      tag: 'Conexión Aérea Sin Estrés',
      title: 'Traslados al Aeropuerto El Prat (T1 & T2)',
      description:
        'Comienza o finaliza tu viaje con total comodidad. Monitorizamos tu vuelo para adaptarnos a cualquier cambio horario o retraso imprevisto.',
      imageAlt:
        'Vehículo ejecutivo recogiendo pasajeros en la Terminal 1 del Aeropuerto Barcelona El Prat',
      badgeTitle: 'Aeropuerto BCN El Prat',
      badgeSub: 'Terminales T1 & T2',
      f1Title: 'Seguimiento de Vuelo en Tiempo Real',
      f1Desc:
        'Si tu vuelo se adelanta o retrasa, tu chófer estará esperándote en la hora exacta de aterrizaje sin sobrecostes añadidos.',
      f2Title: 'Punto de Encuentro Claro y Señalizado',
      f2Desc:
        'Te esperamos en el punto acordado de la terminal (llegadas T1 o T2) con asistencia directa para tu equipaje.',
      f3Title: 'Gran Capacidad para Maletas',
      f3Desc:
        'Maleteros amplios y limpios diseñados para transportar cómodamente el equipaje de viajeros individuales, familias o grupos ejecutivos.',
    },
    areasSection: {
      tag: 'Cobertura Territorial',
      title: 'Zonas Principales de Servicio',
      subtitle:
        "Desde nuestro punto estratégico en L'Hospitalet de Llobregat, ofrecemos una respuesta rápida a toda el área metropolitana de Barcelona.",
      areas: [
        {
          id: 'a1',
          icon: 'location_city',
          title: 'Barcelona Ciudad',
          description:
            'Eixample, Ciutat Vella, Gràcia, Sarrià-Sant Gervasi, Les Corts, Sant Martí, Sants-Montjuïc, Poblenou y Horta-Guinardó.',
          highlight: 'Recogida inmediata',
          highlightIcon: 'bolt',
        },
        {
          id: 'a2',
          icon: 'home_pin',
          title: "L'Hospitalet de Llobregat",
          badge: 'SEDE',
          description:
            'Centro, Bellvitge, Santa Eulàlia, Collblanc, La Florida, Fira Gran Via y Distrito Económico.',
          highlight: 'Recogida inmediata',
          highlightIcon: 'check_circle',
        },
        {
          id: 'a3',
          icon: 'near_me',
          title: 'Baix Llobregat',
          description:
            'Cornellà de Llobregat, Esplugues de Llobregat, Sant Boi, El Prat de Llobregat, Sant Joan Despí, Gavà y Castelldefels.',
          highlight: '24h Disponibilidad',
          highlightIcon: 'schedule',
        },
        {
          id: 'a4',
          icon: 'map',
          title: 'Área Metropolitana & Vallès',
          description:
            'Badalona, Santa Coloma de Gramenet, Sant Cugat del Vallès, Sabadell, Terrassa, Cerdanyola y alrededores.',
          highlight: 'Rutas optimizadas',
          highlightIcon: 'directions_car',
        },
      ],
      coordTitle: 'Punto de Coordinación Central & Base Oficial',
      coordAddress:
        "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona",
    },
    whySection: {
      tag: 'Confianza & Profesionalidad',
      title: '¿Por qué Elegir RodaTaxi?',
      subtitle:
        'Comprometidos con la excelencia en cada trayecto, aunando la comodidad de un chófer privado con las garantías oficiales.',
      pillars: [
        {
          number: '01',
          title: 'Puntualidad y Fiabilidad Absoluta',
          description:
            'Respetamos rigurosamente tu tiempo. Tu vehículo llega puntual a la hora y lugar indicados sin demoras.',
        },
        {
          number: '02',
          title: 'Conductores Acreditados y Amables',
          description:
            'Chóferes profesionales con licencia oficial, amplia experiencia y capacitación en atención al cliente e idiomas.',
        },
        {
          number: '03',
          title: 'Respuesta Inmediata por WhatsApp',
          description:
            'Sin centralitas automatizadas. Envía un mensaje y recibe confirmación directa en menos de un minuto.',
        },
        {
          number: '04',
          title: 'Flota Confortable e Higienizada',
          description:
            'Vehículos modernos e impecables, con climatización independiente y gran amplitud para pasajeros y maletas.',
        },
        {
          number: '05',
          title: 'Conocimiento Experto de Barcelona',
          description:
            'Dominamos cada calle, atajo y dinámica del tráfico en Barcelona y alrededores para elegir siempre la ruta óptima.',
        },
        {
          number: '06',
          title: 'Precios Transparentes Sin Sorpresas',
          description:
            'Taxímetro reglamentario oficial o precio cerrado previamente pactado para traslados al aeropuerto y largo recorrido.',
        },
      ],
    },
    howSection: {
      tag: 'Fácil e Inmediato',
      title: 'Cómo Funciona el Servicio',
      subtitle:
        'Sin formularios interminables ni registros engorrosos. Tu taxi en solo 3 pasos:',
      steps: [
        {
          step: 1,
          title: 'Contacta Directamente',
          description:
            'Llama directamente al +34 687 71 84 47 o escríbenos un WhatsApp rápido desde cualquier dispositivo.',
          extra: 'Llamada o WhatsApp',
        },
        {
          step: 2,
          title: 'Indica Ruta y Hora',
          description:
            'Dinos lugar de recogida, destino, número de personas y si requieres el taxi al instante o como reserva programada.',
          extra: 'Confirmación instantánea',
        },
        {
          step: 3,
          title: 'Viaja con Confort',
          description:
            'Tu conductor llega puntual. Disfruta del viaje y abona cómodamente con tarjeta, Bizum o efectivo al llegar.',
          extra: 'Trayecto garantizado',
        },
      ],
    },
    reviewsSection: {
      tag: 'Opiniones de Clientes',
      title: 'Experiencias Reales en RodaTaxi',
      subtitle:
        "Descubre por qué particulares y empresas eligen diariamente nuestro servicio de transporte en Barcelona y L'Hospitalet.",
      score: '4.9 / 5',
      platform: '(Google & WhatsApp)',
      items: [
        {
          id: 'r1',
          author: 'Jordi Puigverd',
          tag: 'TRASLADO AEROPUERTO T1',
          rating: 5,
          text: '"Reservamos por WhatsApp para ir a la T1 a las 5:00 am. El conductor llegó 10 minutos antes. Conducción suave y coche impecable. ¡Totalmente recomendable!"',
        },
        {
          id: 'r2',
          author: 'Marta Soler (BCN Events)',
          tag: 'VIAJE DE NEGOCIOS FIRA GRAN VIA',
          rating: 5,
          text: '"Necesitaba trasladar ponentes internacionales al congreso en Fira Gran Via. Puntualidad inglesa, coche pulcro y trato impecable en inglés."',
        },
        {
          id: 'r3',
          author: 'David Ross',
          tag: 'BIENVENIDA MEET & GREET',
          rating: 5,
          text: '"Mi vuelo desde Londres se retrasó 40 minutos y el chófer me esperaba con el cartel con mi nombre sin problemas. Trato excelente y sin estrés."',
        },
        {
          id: 'r4',
          author: 'Laura Giménez',
          tag: 'TRAYECTO SANTS-SITGES',
          rating: 5,
          text: '"Llamamos desde la estación de Sants para ir a Sitges. En 5 minutos teníamos el coche delante. Precio transparente y pagamos con Bizum en el acto."',
        },
      ],
    },
    faqSection: {
      tag: 'Resolvemos tus dudas',
      title: 'Preguntas Frecuentes (FAQ)',
      subtitle:
        "Todo lo que necesitas saber antes de pedir tu taxi en Barcelona o L'Hospitalet.",
      items: [
        {
          question: '¿Cómo puedo reservar un taxi por WhatsApp?',
          answer:
            'Pulsa el botón de WhatsApp en la web o envía un mensaje al +34 687 71 84 47 indicando tu punto de recogida, destino y hora. Nuestro equipo te responderá inmediatamente confirmando la reserva.',
        },
        {
          question:
            '¿Hacéis traslados de ida y vuelta al Aeropuerto de El Prat (T1 y T2)?',
          answer:
            'Sí, cubrimos traslados de ida y vuelta a las terminales T1 y T2 desde cualquier punto de Barcelona y área metropolitana, las 24 horas del día durante todo el año.',
        },
        {
          question: '¿Puedo reservar con días de antelación?',
          answer:
            'Por supuesto. Puedes programar tu taxi para mañana, la próxima semana o el próximo mes con total garantía de puntualidad.',
        },
        {
          question: '¿Qué formas de pago aceptáis?',
          answer:
            'Aceptamos tarjetas de débito y crédito (Visa, Mastercard, AMEX, Apple Pay, Google Pay), Bizum instantáneo y efectivo. Si requieres factura fiscal para empresa, te la emitimos en el momento.',
        },
        {
          question: '¿Cuáles son las zonas principales de servicio?',
          answer:
            "Nuestra base está en L'Hospitalet de Llobregat y damos cobertura inmediata a Barcelona centro, Baix Llobregat (Cornellà, Esplugues, El Prat, Gavà, Castelldefels) y viajes interurbanos.",
        },
        {
          question: '¿Qué sucede si mi vuelo sufre retraso?',
          answer:
            'Monitoreamos tu vuelo en tiempo real. El conductor adapta la hora de recogida al horario real de aterrizaje sin coste adicional por espera.',
        },
      ],
    },
    finalCta: {
      tag: 'DISPONIBLE AHORA MISMO',
      title: '¿Necesitas un taxi ahora o prefieres programar tu viaje?',
      description:
        'Ponte en contacto con nosotros directamente. Sin formularios innecesarios, atención inmediata por llamada o WhatsApp las 24 horas.',
    },
    footer: {
      about:
        "Servicio oficial de taxi y traslados ejecutivos con sede en Barcelona y L'Hospitalet de Llobregat. Puntualidad garantizada, atención multilingüe 24/7 y vehículos premium para aeropuertos y estaciones.",
      routesTitle: 'Servicios & Rutas',
      areasTitle: 'Cobertura',
      langTitle: 'Idiomas & Asistencia',
      langSub: 'Atención directa las 24 horas en tu idioma:',
      rights: '© 2025 RodaTaxi Barcelona. Todos los derechos reservados.',
      legalNotice: 'Aviso Legal',
      privacyPolicy: 'Política de Privacidad',
      cookiePolicy: 'Política de Cookies',
      routesList: [
        'Aeropuerto BCN El Prat (T1 / T2)',
        'Estación Barcelona Sants',
        "Fira Gran Via & L'Hospitalet",
        'Viajes Corporativos & MICE',
        'Traslados Puerto de Cruceros',
      ],
      areasList: [
        'Barcelona Centro',
        "L'Hospitalet de Llobregat",
        'El Baix Llobregat',
        'Badalona & Maresme',
        'Sitges & Costa Dorada',
      ],
    },
    mobileBar: {
      call: 'Llamar',
      whatsapp: 'WhatsApp',
    },
  },

  en: {
    nav: {
      services: 'Services',
      airportTransfers: 'Airport Transfers',
      areas: 'Areas',
      whyRodaTaxi: 'Why RodaTaxi',
      howItWorks: 'How It Works',
      reviews: 'Reviews',
      faq: 'FAQ',
      blog: 'Blog',
    },
    actions: {
      callNow: 'Call Now',
      callNowFull: 'Call Now (+34 687 71 84 47)',
      callForTransfer: 'Call for Transfer',
      callShort: 'Call',
      bookWhatsApp: 'Book via WhatsApp',
      whatsappDirect: 'WhatsApp Dispatch',
      askTaxiHere: 'Order Taxi Here',
      requestOnWhatsApp: 'Request on WhatsApp',
    },
    hero: {
      badge: '24/7 SERVICE • IMMEDIATE DISPATCH',
      titleStart: 'Premium Taxi Service in ',
      titleHighlight: 'Barcelona',
      titleEnd: ' & Metropolitan Area',
      description:
        'Fast, safe, and dependable 24-hour transportation. Transfers to El Prat Airport, train stations, hotels, and long-distance travel. No online forms: instant booking via direct call or WhatsApp.',
      trust1: 'Available 24/7',
      trust2: 'Official Rates',
      trust3: 'Instant or Scheduled',
      trust4: 'Cards, Bizum, Cash',
      responseTime: 'Average response time: 5 minutes',
      badgeOfficial: 'OFFICIAL',
      badgeSub: "Based in L'Hospitalet • BCN Coverage",
    },
    servicesSection: {
      tag: 'Comprehensive Mobility Across Barcelona',
      title: 'Tailored Transportation Services Across Barcelona & AMB',
      subtitle:
        'Total coverage across all Barcelona districts, airport, port, medical centers, exhibition centers, and metropolitan towns. Direct driver communication with zero intermediaries.',
      badge: '10 Districts • 36 AMB Municipalities • 24/7',
      items: [
        {
          id: 's1',
          icon: 'local_taxi',
          title: 'Barcelona City Taxi (10 Districts)',
          description:
            'Fast and comfortable rides throughout any district in Barcelona. Authorized bus-taxi lane access to bypass traffic congestion and arrive on schedule.',
          badge: 'All 10 Districts',
          category: 'city',
        },
        {
          id: 's2',
          icon: 'flight_takeoff',
          title: 'El Prat Airport Transfers (T1 & T2)',
          description:
            'Direct connection to Josep Tarradellas Barcelona-El Prat Airport. Flight schedule monitoring ensures guaranteed curbside pickup with zero waiting.',
          badge: '24/7 Flight Tracking',
          category: 'transit',
        },
        {
          id: 's3',
          icon: 'ship',
          title: 'Port of Barcelona & Cruise Terminals',
          description:
            'Direct transfers to Moll Adossat cruise piers (Terminals A, B, C, D, E), World Trade Center, and Marina Vela with spacious luggage capacity.',
          badge: 'Moll Adossat & WTC',
          category: 'transit',
        },
        {
          id: 's4',
          icon: 'train',
          title: 'AVE Sants & Railway Stations',
          description:
            'Swift connection to Barcelona Sants high-speed rail hub, França, and Passeig de Gràcia stations. Synchronized with rail arrivals and departures.',
          badge: 'AVE & High-Speed',
          category: 'transit',
        },
        {
          id: 's5',
          icon: 'heart_pulse',
          title: 'Hospitals & Medical Clinics 24/7',
          description:
            'Reliable healthcare transfers to Vall d’Hebron, Hospital Clínic, Bellvitge, Quirón, Teknon, Dexeus, and Sant Joan de Déu with prioritized patient care.',
          badge: 'Medical & 24/7 Care',
          category: 'medical',
        },
        {
          id: 's6',
          icon: 'building_2',
          title: 'Fira Barcelona & Congresses (MICE / MWC)',
          description:
            'Executive transport for major conventions at Fira Gran Via, Fira Montjuïc, CCIB Fòrum, and Palau de Congressos. Zero-queue drop-offs.',
          badge: 'Fira Gran Via & Montjuïc',
          category: 'corporate',
        },
        {
          id: 's7',
          icon: 'briefcase',
          title: 'Corporate & Business Accounts',
          description:
            'Unified monthly invoicing and prioritized dispatch for companies in 22@ Poblenou, Plaça Europa, Zona Franca, and Sant Cugat business parks.',
          badge: 'Monthly Invoicing',
          category: 'corporate',
        },
        {
          id: 's8',
          icon: 'hotel',
          title: 'Hotel & Resort Door-to-Door',
          description:
            'Direct pickup and drop-off at any hotel, boutique suite, or apartment across Barcelona, Sitges, and the coastline with complete comfort.',
          badge: 'Door-to-Door',
          category: 'city',
        },
        {
          id: 's9',
          icon: 'alt_route',
          title: 'Metropolitan Area (36 AMB Municipalities)',
          description:
            "Immediate transit connecting L'Hospitalet, Cornellà, Badalona, Sant Cugat, El Prat, Esplugues, Sant Boi, Gavà, Castelldefels, and surroundings.",
          badge: '36 AMB Municipalities',
          category: 'city',
        },
        {
          id: 's10',
          icon: 'navigation',
          title: 'Long-Distance & Regional Transfers',
          description:
            'Fixed-fare private travel to Montserrat, Sitges, Costa Brava, Girona, Tarragona, Salou, PortAventura, Lleida, or Andorra without taximeter surprises.',
          badge: 'Agreed Fixed Price',
          category: 'intercity',
        },
        {
          id: 's11',
          icon: 'sparkles',
          title: 'Nightlife & Safe Return 24/7',
          description:
            'Safe and dependable late-night rides home from clubs, fine dining, concerts at Palau Sant Jordi or Estadi Olímpic without hailing taxis on the street.',
          badge: 'Safe Return 24/7',
          category: 'city',
        },
        {
          id: 's12',
          icon: 'compass',
          title: 'Custom Panoramic City Tours',
          description:
            'Private scenic tours covering Sagrada Família, Park Güell, Montjuïc viewpoints, Tibidabo, and Passeig de Gràcia at your personal pace.',
          badge: 'Custom Route',
          category: 'intercity',
        },
        {
          id: 's13',
          icon: 'package',
          title: 'Express Courier & Urgent Parcels',
          description:
            'Direct, confidential, and instant door-to-door courier service for legal documents, keys, medical samples, or urgent packages anywhere in the city.',
          badge: 'Direct Delivery',
          category: 'corporate',
        },
        {
          id: 's14',
          icon: 'badge',
          title: 'VIP Meet & Greet at Terminal',
          description:
            'Chauffeur waiting at arrivals with a personalized name sign, luggage assistance, and executive escort directly to the vehicle.',
          badge: 'VIP Service',
          category: 'transit',
        },
        {
          id: 's15',
          icon: 'event_available',
          title: 'Guaranteed Advance Bookings 24/7',
          description:
            'Schedule pickups hours or days ahead for dawn flights or critical appointments. Strict punctuality with a pre-assigned driver.',
          badge: '100% Punctuality',
          category: 'city',
        },
      ],
    },
    airportSection: {
      tag: 'Stress-Free Airport Transit',
      title: 'El Prat Airport Transfers (T1 & T2)',
      description:
        'Begin or conclude your journey with peace of mind. We actively track your incoming flight to adapt to any unexpected delays or early arrivals.',
      imageAlt:
        'Executive Mercedes sedan welcoming passengers outside Terminal 1 at Barcelona El Prat Airport',
      badgeTitle: 'BCN El Prat Airport',
      badgeSub: 'Terminals T1 & T2',
      f1Title: 'Live Flight Status Tracking',
      f1Desc:
        'Whether your flight is ahead of schedule or delayed, your chauffeur will be waiting at the exact touchdown time with no extra waiting fees.',
      f2Title: 'Clear & Designated Meeting Point',
      f2Desc:
        'We greet you inside arrivals (T1 or T2) holding a personalized sign and provide direct help with your luggage.',
      f3Title: 'Spacious Luggage Capacity',
      f3Desc:
        'Generous, clean vehicle boots specifically designed to carry bags for solo travelers, families, and business groups.',
    },
    areasSection: {
      tag: 'Service Coverage',
      title: 'Core Service Zones',
      subtitle:
        "Strategically located in L'Hospitalet de Llobregat, we deliver rapid pickup times throughout Barcelona's metropolitan network.",
      areas: [
        {
          id: 'a1',
          icon: 'location_city',
          title: 'Barcelona City',
          description:
            'Eixample, Gothic Quarter, Gràcia, Sarrià-Sant Gervasi, Les Corts, Sant Martí, Sants-Montjuïc, Poblenou, and Horta.',
          highlight: 'Immediate pickup',
          highlightIcon: 'bolt',
        },
        {
          id: 'a2',
          icon: 'home_pin',
          title: "L'Hospitalet de Llobregat",
          badge: 'HQ',
          description:
            'Downtown, Bellvitge, Santa Eulàlia, Collblanc, La Florida, Fira Gran Via, and Economic District.',
          highlight: 'Immediate dispatch',
          highlightIcon: 'check_circle',
        },
        {
          id: 'a3',
          icon: 'near_me',
          title: 'Baix Llobregat',
          description:
            'Cornellà, Esplugues, Sant Boi, El Prat de Llobregat, Sant Joan Despí, Gavà, and Castelldefels.',
          highlight: '24h availability',
          highlightIcon: 'schedule',
        },
        {
          id: 'a4',
          icon: 'map',
          title: 'Metro Area & Vallès',
          description:
            'Badalona, Santa Coloma, Sant Cugat del Vallès, Sabadell, Terrassa, Cerdanyola, and nearby towns.',
          highlight: 'Optimized routing',
          highlightIcon: 'directions_car',
        },
      ],
      coordTitle: 'Central Dispatch Point & Official Base',
      coordAddress:
        "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona",
    },
    whySection: {
      tag: 'Trust & Professionalism',
      title: 'Why Choose RodaTaxi?',
      subtitle:
        'Committed to excellence on every journey, blending the comfort of private chauffeur service with official taxi guarantees.',
      pillars: [
        {
          number: '01',
          title: 'Absolute Punctuality & Reliability',
          description:
            'We value your time above all. Your car arrives exactly when and where requested without unneeded delays.',
        },
        {
          number: '02',
          title: 'Licensed, Courteous Chauffeurs',
          description:
            'Professional drivers holding official public taxi credentials, extensive experience, and multilingual customer skills.',
        },
        {
          number: '03',
          title: 'Instant WhatsApp Response',
          description:
            'No automated phone bots. Send a message and get a direct booking confirmation in under one minute.',
        },
        {
          number: '04',
          title: 'Immaculate & Comfortable Fleet',
          description:
            'Modern vehicles maintained to highest hygiene standards with dual-zone climate control and ample legroom.',
        },
        {
          number: '05',
          title: 'Deep Local Barcelona Expertise',
          description:
            'We know every street, shortcut, and rush-hour bottleneck across Barcelona to ensure the most efficient route.',
        },
        {
          number: '06',
          title: 'Transparent, Honest Pricing',
          description:
            'Official taximeter rates or agreed fixed pricing for airport and out-of-town journeys with zero hidden charges.',
        },
      ],
    },
    howSection: {
      tag: 'Fast & Effortless',
      title: 'How It Works',
      subtitle:
        'Forget tedious online forms or account registrations. Book your taxi in 3 simple steps:',
      steps: [
        {
          step: 1,
          title: 'Contact Us Directly',
          description:
            'Call us at +34 687 71 84 47 or send a quick WhatsApp message from any mobile device.',
          extra: 'Call or WhatsApp',
        },
        {
          step: 2,
          title: 'State Route & Time',
          description:
            'Provide your pickup spot, destination, passenger count, and whether you need immediate pickup or a future booking.',
          extra: 'Instant confirmation',
        },
        {
          step: 3,
          title: 'Ride in Comfort',
          description:
            'Your driver arrives punctually. Enjoy the ride and pay conveniently via card, Bizum, or cash upon arrival.',
          extra: 'Guaranteed journey',
        },
      ],
    },
    reviewsSection: {
      tag: 'Client Testimonials',
      title: 'Real Reviews on RodaTaxi',
      subtitle:
        "See why travelers, expats, and business executives count on us every day for transit in Barcelona and L'Hospitalet.",
      score: '4.9 / 5',
      platform: '(Google & WhatsApp)',
      items: [
        {
          id: 'r1',
          author: 'Jordi Puigverd',
          tag: 'AIRPORT T1 TRANSFER',
          rating: 5,
          text: '"Booked via WhatsApp for a 5:00 AM pickup to Terminal 1. Driver arrived 10 minutes early. Smooth driving and spotless vehicle. Highly recommended!"',
        },
        {
          id: 'r2',
          author: 'Marta Soler (BCN Events)',
          tag: 'FIRA GRAN VIA BUSINESS TRIP',
          rating: 5,
          text: '"Needed reliable transportation for international keynote speakers at Fira Gran Via. Flawless service, immaculate car, and fluent English speaking driver."',
        },
        {
          id: 'r3',
          author: 'David Ross',
          tag: 'MEET & GREET WELCOME SERVICE',
          rating: 5,
          text: '"My flight from London was delayed by 40 minutes and the driver was right there at arrivals with a personalized name card. Stress-free experience."',
        },
        {
          id: 'r4',
          author: 'Laura Giménez',
          tag: 'SANTS TO SITGES TRANSFER',
          rating: 5,
          text: '"We called upon reaching Sants Station to travel to Sitges. Within 5 minutes our car was at the curb. Clear upfront pricing and quick card payment."',
        },
      ],
    },
    faqSection: {
      tag: 'Got Questions?',
      title: 'Frequently Asked Questions (FAQ)',
      subtitle:
        "Everything you need to know before ordering a taxi in Barcelona or L'Hospitalet.",
      items: [
        {
          question: 'How do I book a taxi via WhatsApp?',
          answer:
            'Simply click the WhatsApp button on our website or text +34 687 71 84 47 with your pickup location, destination, and preferred time. We will reply immediately confirming your reservation.',
        },
        {
          question: 'Do you offer round-trip transfers to El Prat Airport (T1 & T2)?',
          answer:
            'Yes, we provide 24/7 transfers to and from Barcelona Airport Terminals 1 & 2 throughout the year from any location in the metropolitan area.',
        },
        {
          question: 'Can I book several days or weeks in advance?',
          answer:
            'Absolutely. You can schedule your trip for tomorrow, next week, or next month with guaranteed on-time pickup.',
        },
        {
          question: 'Which payment methods do you accept?',
          answer:
            'We accept credit/debit cards (Visa, MasterCard, Amex, Apple Pay, Google Pay), Bizum, and cash. Official VAT corporate invoices are provided on the spot if needed.',
        },
        {
          question: 'What are your primary service areas?',
          answer:
            "We are headquartered in L'Hospitalet de Llobregat and cover all Barcelona districts, Baix Llobregat (Cornellà, Esplugues, El Prat, Gavà, Castelldefels), and intercity routes.",
        },
        {
          question: 'What happens if my incoming flight is delayed?',
          answer:
            'We track your flight number in real time. Your driver automatically adjusts the pickup time with zero penalty charges for flight delay wait times.',
        },
      ],
    },
    finalCta: {
      tag: 'READY TO ASSIST RIGHT NOW',
      title: 'Need a taxi right away or looking to schedule your ride?',
      description:
        'Contact us directly. No tedious forms, 24/7 immediate assistance via direct phone call or WhatsApp message.',
    },
    footer: {
      about:
        "Official private taxi and executive transit service based in Barcelona and L'Hospitalet de Llobregat. Guaranteed punctuality, 24/7 multilingual support, and premium fleet for airport and rail hubs.",
      routesTitle: 'Services & Routes',
      areasTitle: 'Coverage',
      langTitle: 'Languages & Support',
      langSub: '24-hour direct assistance in your language:',
      rights: '© 2025 RodaTaxi Barcelona. All rights reserved.',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
      cookiePolicy: 'Cookie Policy',
      routesList: [
        'BCN El Prat Airport (T1 / T2)',
        'Barcelona Sants Train Station',
        "Fira Gran Via & L'Hospitalet",
        'Corporate & MICE Travel',
        'Cruise Port Transfers',
      ],
      areasList: [
        'Barcelona City Center',
        "L'Hospitalet de Llobregat",
        'El Baix Llobregat',
        'Badalona & Maresme',
        'Sitges & Costa Dorada',
      ],
    },
    mobileBar: {
      call: 'Call Now',
      whatsapp: 'WhatsApp',
    },
  },

  fr: {
    nav: {
      services: 'Services',
      airportTransfers: 'Transferts Aéroport',
      areas: 'Zones',
      whyRodaTaxi: 'Pourquoi RodaTaxi',
      howItWorks: 'Comment ça marche',
      reviews: 'Avis',
      faq: 'FAQ',
      blog: 'Blog',
    },
    actions: {
      callNow: 'Appeler',
      callNowFull: 'Appeler (+34 687 71 84 47)',
      callForTransfer: 'Appeler pour Transfert',
      callShort: 'Appeler',
      bookWhatsApp: 'Réserver par WhatsApp',
      whatsappDirect: 'WhatsApp Dispatch',
      askTaxiHere: 'Commander Taxi Ici',
      requestOnWhatsApp: 'Demander sur WhatsApp',
    },
    hero: {
      badge: 'SERVICE 24/7 • DISPONIBILITÉ IMMÉDIATE',
      titleStart: 'Service de Taxi Premium à ',
      titleHighlight: 'Barcelone',
      titleEnd: ' et Région Métropolitaine',
      description:
        "Transport rapide, sécurisé et de confiance 24h/24. Transferts vers l'aéroport El Prat, gares TGV, hôtels et trajets longue distance. Sans formulaire : contact direct par appel ou WhatsApp.",
      trust1: 'Disponible 24/7',
      trust2: 'Tarifs Officiels',
      trust3: 'Immédiat ou Réservation',
      trust4: 'Carte, Bizum, Espèces',
      responseTime: 'Temps de réponse moyen : 5 minutes',
      badgeOfficial: 'OFFICIEL',
      badgeSub: "Siège à L'Hospitalet • Couverture BCN",
    },
    servicesSection: {
      tag: 'Mobilité Complète dans Tout Barcelone',
      title: 'Services de Transport sur Mesure à Barcelone & AMB',
      subtitle:
        'Couverture intégrale de tous les arrondissements de Barcelone, aéroport, port, hôpitaux, parcs d’expositions et communes métropolitaines. Échangez directement avec votre chauffeur sans intermédiaire.',
      badge: '10 Districts • 36 Communes AMB • 24/7',
      items: [
        {
          id: 's1',
          icon: 'local_taxi',
          title: 'Taxi Urbain Barcelone (10 Districts)',
          description:
            'Trajets rapides et confortables dans tous les quartiers de Barcelone grâce aux voies réservées bus-taxi pour éviter les bouchons.',
          badge: 'Tous les 10 districts',
          category: 'city',
        },
        {
          id: 's2',
          icon: 'flight_takeoff',
          title: 'Transferts Aéroport El Prat (T1 & T2)',
          description:
            'Liaison directe avec l’aéroport Josep Tarradellas Barcelone-El Prat. Suivi de vol en direct pour une prise en charge garantie sans attente.',
          badge: 'Suivi de vol 24h',
          category: 'transit',
        },
        {
          id: 's3',
          icon: 'ship',
          title: 'Port de Barcelone & Terminaux Croisières',
          description:
            'Transferts directs vers les quais de croisière du Moll Adossat (A, B, C, D, E), World Trade Center et Marina Vela avec grand coffre.',
          badge: 'Moll Adossat & WTC',
          category: 'transit',
        },
        {
          id: 's4',
          icon: 'train',
          title: 'Gares TGV Sants, França & Passeig de Gràcia',
          description:
            'Liaison rapide coordonnée avec les arrivées et départs de trains à grande vitesse AVE, Avlo, Ouigo, Iryo et Rodalies.',
          badge: 'AVE & TGV',
          category: 'transit',
        },
        {
          id: 's5',
          icon: 'heart_pulse',
          title: 'Hôpitaux, Cliniques & Urgences Médicales 24h',
          description:
            'Transports sanitaires et consultations vers Vall d’Hebron, Hospital Clínic, Bellvitge, Quirón, Teknon, Dexeus et Sant Joan de Déu.',
          badge: 'Soins & Urgences',
          category: 'medical',
        },
        {
          id: 's6',
          icon: 'building_2',
          title: 'Fira Barcelona & Grands Salons (MICE / MWC)',
          description:
            'Mobilité exécutive pour salons et congrès à Fira Gran Via, Fira Montjuïc, CCIB Fòrum et Palais des Congrès sans files d’attente.',
          badge: 'Fira Gran Via & Montjuïc',
          category: 'corporate',
        },
        {
          id: 's7',
          icon: 'briefcase',
          title: 'Transport Corporate & Entreprises',
          description:
            'Prise en charge prioritaire pour dirigeants et équipes à 22@ Poblenou, Plaça Europa, Zona Franca avec facturation mensuelle d’entreprise.',
          badge: 'Facturation mensuelle',
          category: 'corporate',
        },
        {
          id: 's8',
          icon: 'hotel',
          title: 'Hôtels, Resorts & Appartements',
          description:
            'Prise en charge porte-à-porte dans tous les hôtels, résidences et hébergements de Barcelone, Sitges et de la côte catalane.',
          badge: 'Porte-à-porte',
          category: 'city',
        },
        {
          id: 's9',
          icon: 'alt_route',
          title: 'Aire Métropolitaine (36 Communes AMB)',
          description:
            "Déplacements rapides reliant L'Hospitalet, Badalona, Cornellà, Sant Cugat, El Prat, Esplugues, Sant Boi, Gavà et Castelldefels.",
          badge: '36 Communes AMB',
          category: 'city',
        },
        {
          id: 's10',
          icon: 'navigation',
          title: 'Trajets Longue Distance & Toute la Catalogne',
          description:
            'Voyages privés vers Montserrat, Sitges, la Costa Brava, Gérone, Tarragone, Salou, PortAventura ou l’Andorre à tarif forfaitaire transparent.',
          badge: 'Tarif fixe convenu',
          category: 'intercity',
        },
        {
          id: 's11',
          icon: 'sparkles',
          title: 'Sorties Nocturnes & Retour Sécurisé 24/7',
          description:
            'Rentrez chez vous en toute sécurité et sans attente depuis les restaurants, clubs ou concerts au Palau Sant Jordi et Estadi Olímpic.',
          badge: 'Sécurité 24/7',
          category: 'city',
        },
        {
          id: 's12',
          icon: 'compass',
          title: 'Circuits Touristiques & Randonnées Panoramiques',
          description:
            'Visites privées sur mesure: Sagrada Família, Park Güell, belvédères de Montjuïc, Tibidabo et Passeig de Gràcia avec chauffeur local.',
          badge: 'Circuit sur mesure',
          category: 'intercity',
        },
        {
          id: 's13',
          icon: 'package',
          title: 'Courses Express & Documents Urgents',
          description:
            'Livraison directe, confidentielle et immédiate de documents notariés, clés, colis sensibles ou médicaments dans toute l’agglomération.',
          badge: 'Livraison directe',
          category: 'corporate',
        },
        {
          id: 's14',
          icon: 'badge',
          title: 'Accueil VIP Meet & Greet au Terminal',
          description:
            'Chauffeur avec pancarte personnalisée en salle des arrivées, assistance bagages et accompagnement privilégié jusqu’au véhicule.',
          badge: 'Service VIP',
          category: 'transit',
        },
        {
          id: 's15',
          icon: 'event_available',
          title: 'Réservation Taxi Garantie 24/7',
          description:
            'Planifiez votre taxi à l’avance pour vos vols matinaux ou réunions impératives. Ponctualité rigoureuse avec chauffeur assigné.',
          badge: 'Ponctualité garantie',
          category: 'city',
        },
      ],
    },
    airportSection: {
      tag: 'Liaison Aérienne Sans Stress',
      title: "Transferts Aéroport El Prat (T1 & T2)",
      description:
        'Commencez ou achevez votre voyage en toute sérénité. Nous suivons votre vol en direct pour nous adapter à toute modification d’horaire.',
      imageAlt:
        'Chauffeur accueillant des passagers devant le terminal 1 de l’Aéroport de Barcelone El Prat',
      badgeTitle: 'Aéroport BCN El Prat',
      badgeSub: 'Terminaux T1 & T2',
      f1Title: 'Suivi de Vol en Temps Réel',
      f1Desc:
        'En cas d’avance ou de retard, votre chauffeur sera présent au moment précis de l’atterrissage sans frais supplémentaires.',
      f2Title: 'Point de Rendez-vous Précis',
      f2Desc:
        'Nous vous attendons aux arrivées (T1 ou T2) avec pancarte nominative et port de vos bagages jusqu’au taxi.',
      f3Title: 'Grande Capacité pour Bagages',
      f3Desc:
        'Coffres spacieux et propres pour accueillir aisément les bagages de voyageurs individuels, familles ou groupes.',
    },
    areasSection: {
      tag: 'Couverture Territoriale',
      title: 'Zones Principales Desservies',
      subtitle:
        "Depuis notre emplacement stratégique à L'Hospitalet de Llobregat, nous assurons une intervention rapide sur toute la métropole.",
      areas: [
        {
          id: 'a1',
          icon: 'location_city',
          title: 'Barcelone Ville',
          description:
            'Eixample, Ciutat Vella, Gràcia, Sarrià-Sant Gervasi, Les Corts, Sant Martí, Sants-Montjuïc, Poblenou.',
          highlight: 'Prise en charge immédiate',
          highlightIcon: 'bolt',
        },
        {
          id: 'a2',
          icon: 'home_pin',
          title: "L'Hospitalet de Llobregat",
          badge: 'SIÈGE',
          description:
            'Centre-ville, Bellvitge, Santa Eulàlia, Collblanc, La Florida, Fira Gran Via et Quartier Économique.',
          highlight: 'Départ immédiat',
          highlightIcon: 'check_circle',
        },
        {
          id: 'a3',
          icon: 'near_me',
          title: 'Baix Llobregat',
          description:
            'Cornellà, Esplugues, Sant Boi, El Prat de Llobregat, Sant Joan Despí, Gavà et Castelldefels.',
          highlight: 'Disponibilité 24h/24',
          highlightIcon: 'schedule',
        },
        {
          id: 'a4',
          icon: 'map',
          title: 'Zone Métropolitaine & Vallès',
          description:
            'Badalona, Santa Coloma, Sant Cugat del Vallès, Sabadell, Terrassa, Cerdanyola et environs.',
          highlight: 'Itinéraires optimisés',
          highlightIcon: 'directions_car',
        },
      ],
      coordTitle: 'Centre de Coordination Central & Base Officielle',
      coordAddress:
        "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona",
    },
    whySection: {
      tag: 'Confiance & Professionnalisme',
      title: 'Pourquoi Choisir RodaTaxi ?',
      subtitle:
        'Engagés pour l’excellence, associant le confort d’un chauffeur privé et la sécurité des garanties officielles.',
      pillars: [
        {
          number: '01',
          title: 'Ponctualité et Fiabilité Absolue',
          description:
            'Nous respectons votre planning avec rigueur. Votre taxi se présente à l’heure et au lieu convenus.',
        },
        {
          number: '02',
          title: 'Chauffeurs Agréés et Courtois',
          description:
            'Chauffeurs expérimentés titulaires de la licence officielle, formés à l’accueil client et multilingues.',
        },
        {
          number: '03',
          title: 'Réponse Instantanée par WhatsApp',
          description:
            'Aucun automate vocal. Envoyez un message et recevez votre confirmation en moins d’une minute.',
        },
        {
          number: '04',
          title: 'Flotte Confortable et Hygiénique',
          description:
            'Véhicules soignés, climatisation réglable et espace généreux pour les passagers et les bagages.',
        },
        {
          number: '05',
          title: 'Excellente Connaissance de Barcelone',
          description:
            'Parfaite maîtrise des raccourcis et du trafic pour vous garantir l’itinéraire le plus fluide.',
        },
        {
          number: '06',
          title: 'Tarifs Clairs Sans Surprise',
          description:
            'Taximètre officiel homologué ou forfait fixe préalablement convenu pour les trajets aéroport et interurbains.',
        },
      ],
    },
    howSection: {
      tag: 'Simple & Rapide',
      title: 'Comment ça Marche',
      subtitle:
        'Fini les formulaires interminables. Commandez votre taxi en seulement 3 étapes :',
      steps: [
        {
          step: 1,
          title: 'Contactez-nous Directement',
          description:
            'Appelez le +34 687 71 84 47 ou écrivez-nous sur WhatsApp depuis votre smartphone.',
          extra: 'Appel ou WhatsApp',
        },
        {
          step: 2,
          title: 'Indiquez Trajet et Heure',
          description:
            'Précisez le lieu de prise en charge, la destination, le nombre de passagers et l’heure souhaitée.',
          extra: 'Confirmation instantanée',
        },
        {
          step: 3,
          title: 'Voyagez en Toute Tranquillité',
          description:
            'Votre chauffeur arrive à l’heure. Payez facilement à bord par carte bancaire, Bizum ou espèces.',
          extra: 'Trajet garanti',
        },
      ],
    },
    reviewsSection: {
      tag: 'Avis Clients',
      title: 'Retours d’Expérience sur RodaTaxi',
      subtitle:
        "Découvrez pourquoi particuliers et entreprises choisissent RodaTaxi pour leurs déplacements à Barcelone et L'Hospitalet.",
      score: '4.9 / 5',
      platform: '(Google & WhatsApp)',
      items: [
        {
          id: 'r1',
          author: 'Jordi Puigverd',
          tag: 'TRANSFERT AÉROPORT T1',
          rating: 5,
          text: '"Réservation WhatsApp pour un départ à 5h00 du matin vers le T1. Le chauffeur était là 10 minutes en avance. Conduite souple et véhicule impeccable."',
        },
        {
          id: 'r2',
          author: 'Marta Soler (BCN Events)',
          tag: 'VOYAGE D’AFFAIRES FIRA GRAN VIA',
          rating: 5,
          text: '"Prise en charge d’intervenants internationaux pour un salon à Fira Gran Via. Service ponctuel, voiture très propre et chauffeur parlant anglais."',
        },
        {
          id: 'r3',
          author: 'David Ross',
          tag: 'ACCUEIL MEET & GREET',
          rating: 5,
          text: '"Vol en provenance de Londres retardé de 40 minutes et le chauffeur m’attendait avec la pancarte sans problème. Prestation parfaite."',
        },
        {
          id: 'r4',
          author: 'Laura Giménez',
          tag: 'TRAJET SANTS - SITGES',
          rating: 5,
          text: '"Nous avons appelé en arrivant à la gare de Sants pour Sitges. Taxi sur place en 5 minutes. Prix transparent et paiement rapide par carte."',
        },
      ],
    },
    faqSection: {
      tag: 'Vos Questions',
      title: 'Foire Aux Questions (FAQ)',
      subtitle:
        "Tout ce qu'il faut savoir avant de commander votre taxi à Barcelone ou L'Hospitalet.",
      items: [
        {
          question: 'Comment réserver un taxi via WhatsApp ?',
          answer:
            'Cliquez sur le bouton WhatsApp du site ou envoyez un message au +34 687 71 84 47 avec votre adresse, destination et heure. Notre équipe confirme immédiatement votre course.',
        },
        {
          question:
            "Assurez-vous les transferts aller-retour à l'aéroport El Prat (T1 et T2) ?",
          answer:
            'Oui, nous assurons les liaisons 24h/24 toute l’année depuis et vers les terminaux 1 et 2 pour tout Barcelone et sa région métropolitaine.',
        },
        {
          question: 'Est-il possible de réserver plusieurs jours à l’avance ?',
          answer:
            'Absolument. Vous pouvez planifier votre course pour demain, la semaine prochaine ou le mois prochain avec garantie de ponctualité.',
        },
        {
          question: 'Quels sont les modes de paiement acceptés ?',
          answer:
            'Nous acceptons les cartes bancaires (Visa, Mastercard, Amex, Apple Pay, Google Pay), Bizum et les espèces. Facture d’entreprise fournie sur demande.',
        },
        {
          question: 'Quelles sont vos principales zones d’intervention ?',
          answer:
            "Notre base se situe à L'Hospitalet de Llobregat et nous couvrons Barcelone centre, le Baix Llobregat (Cornellà, Esplugues, El Prat, Castelldefels) et les trajets interurbains.",
        },
        {
          question: 'Que se passe-t-il si mon avion a du retard ?',
          answer:
            'Nous suivons votre vol en temps réel. L’heure de prise en charge est ajustée sans surcoût d’attente dû au retard du vol.',
        },
      ],
    },
    finalCta: {
      tag: 'DISPONIBLE IMMÉDIATEMENT',
      title: 'Besoin d’un taxi tout de suite ou pour planifier votre voyage ?',
      description:
        'Contactez-nous directement. Sans formulaire, assistance immédiate par appel ou WhatsApp 24 heures sur 24.',
    },
    footer: {
      about:
        "Service officiel de taxi privé et transport d'affaires basé à Barcelone et L'Hospitalet de Llobregat. Ponctualité garantie, assistance multilingue 24/7 et flotte haut de gamme.",
      routesTitle: 'Services & Itinéraires',
      areasTitle: 'Couverture',
      langTitle: 'Langues & Assistance',
      langSub: 'Assistance directe 24h/24 dans votre langue :',
      rights: '© 2025 RodaTaxi Barcelona. Tous droits réservés.',
      legalNotice: 'Mentions Légales',
      privacyPolicy: 'Politique de Confidentialité',
      cookiePolicy: 'Politique de Cookies',
      routesList: [
        'Aéroport BCN El Prat (T1 / T2)',
        'Gare Barcelona Sants',
        "Fira Gran Via & L'Hospitalet",
        'Transport Affaires & MICE',
        'Transferts Port de Croisières',
      ],
      areasList: [
        'Barcelone Centre',
        "L'Hospitalet de Llobregat",
        'El Baix Llobregat',
        'Badalona & Maresme',
        'Sitges & Costa Dorada',
      ],
    },
    mobileBar: {
      call: 'Appeler',
      whatsapp: 'WhatsApp',
    },
  },

  de: {
    nav: {
      services: 'Leistungen',
      airportTransfers: 'Flughafentransfer',
      areas: 'Regionen',
      whyRodaTaxi: 'Warum RodaTaxi',
      howItWorks: 'So funktioniert es',
      reviews: 'Bewertungen',
      faq: 'FAQ',
      blog: 'Blog',
    },
    actions: {
      callNow: 'Jetzt anrufen',
      callNowFull: 'Jetzt anrufen (+34 687 71 84 47)',
      callForTransfer: 'Transfer anrufen',
      callShort: 'Anrufen',
      bookWhatsApp: 'Über WhatsApp buchen',
      whatsappDirect: 'WhatsApp Dispatch',
      askTaxiHere: 'Hier Taxi anfordern',
      requestOnWhatsApp: 'Über WhatsApp anfragen',
    },
    hero: {
      badge: '24/7 SERVICE • SOFORTIGE VERFÜGBARKEIT',
      titleStart: 'Premium Taxiservice in ',
      titleHighlight: 'Barcelona',
      titleEnd: ' & Metropolregion',
      description:
        'Schneller, sicherer und zuverlässiger 24-Stunden-Transport. Transfers zum Flughafen El Prat, zu Bahnhöfen, Hotels und Fernreisen. Keine Online-Formulare: direkte Buchung per Anruf oder WhatsApp.',
      trust1: '24/7 verfügbar',
      trust2: 'Offizielle Tarife',
      trust3: 'Sofort oder Vorbestellung',
      trust4: 'Kartenzahlung, Bizum, Bar',
      responseTime: 'Durchschnittliche Antwortzeit: 5 Minuten',
      badgeOfficial: 'OFFIZIELL',
      badgeSub: "Standort L'Hospitalet • Abdeckung BCN",
    },
    servicesSection: {
      tag: 'Ganzheitliche Mobilität in Ganz Barcelona',
      title: 'Maßgeschneiderte Fahrdienste in Barcelona & AMB',
      subtitle:
        'Vollständige Abdeckung aller Stadtbezirke Barcelonas, Flughafen, Hafen, Krankenhäuser, Messegelände und Umlandgemeinden. Direkter Kontakt zum Chauffeur ohne Zwischenhändler.',
      badge: '10 Bezirke • 36 AMB-Gemeinden • 24/7',
      items: [
        {
          id: 's1',
          icon: 'local_taxi',
          title: 'Stadt-Taxi Barcelona (10 Bezirke)',
          description:
            'Schnelle und komfortable Fahrten durch alle Viertel Barcelonas. Nutzung der Bus-Taxi-Spur zur Stauvermeidung und pünktlichen Ankunft.',
          badge: 'Alle 10 Bezirke',
          category: 'city',
        },
        {
          id: 's2',
          icon: 'flight_takeoff',
          title: 'Flughafentransfer El Prat (T1 & T2)',
          description:
            'Direkte Anbindung an den Flughafen Josep Tarradellas Barcelona-El Prat. Flugzeitüberwachung für garantierte Abholung ohne Wartezeit.',
          badge: '24h Flugüberwachung',
          category: 'transit',
        },
        {
          id: 's3',
          icon: 'ship',
          title: 'Hafen Barcelona & Kreuzfahrt-Terminals',
          description:
            'Direktfahrten zu den Kreuzfahrtanlegern am Moll Adossat (A, B, C, D, E), World Trade Center und Marina Vela mit großem Gepäckraum.',
          badge: 'Moll Adossat & WTC',
          category: 'transit',
        },
        {
          id: 's4',
          icon: 'train',
          title: 'Bahnhöfe AVE Sants, França & Gràcia',
          description:
            'Schnelle Anbindung abgestimmt auf Hochgeschwindigkeitszüge AVE, Avlo, Ouigo, Iryo sowie den Regionalverkehr Rodalies.',
          badge: 'AVE & Fernzüge',
          category: 'transit',
        },
        {
          id: 's5',
          icon: 'heart_pulse',
          title: 'Krankenhäuser, Kliniken & 24h-Notfälle',
          description:
            'Krankenhaustransfers und Facharztbesuche zu Vall d’Hebron, Hospital Clínic, Bellvitge, Quirón, Teknon und Sant Joan de Déu.',
          badge: 'Medizin & Pflege',
          category: 'medical',
        },
        {
          id: 's6',
          icon: 'building_2',
          title: 'Fira Barcelona & Messen (MICE / MWC)',
          description:
            'Business-Mobilität für Messen und Kongresse an der Fira Gran Via, Fira Montjuïc, CCIB Fòrum und Palau de Congressos ohne Warteschlangen.',
          badge: 'Fira Gran Via & Montjuïc',
          category: 'corporate',
        },
        {
          id: 's7',
          icon: 'briefcase',
          title: 'Firmen- & Geschäftskunden',
          description:
            'Vorzugsbetreuung für Führungskräfte und Teams im 22@ Poblenou, Plaça Europa, Zona Franca mit monatlicher Sammelrechnung.',
          badge: 'Monatsrechnung',
          category: 'corporate',
        },
        {
          id: 's8',
          icon: 'hotel',
          title: 'Hotels, Resorts & Ferienwohnungen',
          description:
            'Bequemer Tür-zu-Tür-Transfer zu allen Hotels, Suiten und Unterkünften in Barcelona, Sitges und der Küste mit Chauffeur-Service.',
          badge: 'Tür-zu-Tür',
          category: 'city',
        },
        {
          id: 's9',
          icon: 'alt_route',
          title: 'Metropolregion (36 AMB-Gemeinden)',
          description:
            "Schnelle Verbindungen zwischen L'Hospitalet, Badalona, Cornellà, Sant Cugat, El Prat, Esplugues, Sant Boi, Gavà und Castelldefels.",
          badge: '36 AMB-Gemeinden',
          category: 'city',
        },
        {
          id: 's10',
          icon: 'navigation',
          title: 'Fernfahrten & Ganz Katalonien',
          description:
            'Fahrten nach Montserrat, Sitges, Costa Brava, Girona, Tarragona, Salou, PortAventura, Lleida oder Andorra mit transparentem Festpreis.',
          badge: 'Festpreis vereinbart',
          category: 'intercity',
        },
        {
          id: 's11',
          icon: 'sparkles',
          title: 'Nachtleben & Sicherer Heimweg 24/7',
          description:
            'Sichere und bequeme Heimfahrt zu jeder Nachtstunde von Clubs, Gourmet-Restaurants oder Konzerten im Palau Sant Jordi und Olympiastadion.',
          badge: 'Sicher 24/7',
          category: 'city',
        },
        {
          id: 's12',
          icon: 'compass',
          title: 'Individuelle Panorama- & Sightseeing-Touren',
          description:
            'Private Rundfahrten zur Sagrada Família, Park Güell, Montjuïc-Aussichtspunkten, Tibidabo und Passeig de Gràcia nach Ihrem Zeitplan.',
          badge: 'Maßgeschneiderte Tour',
          category: 'intercity',
        },
        {
          id: 's13',
          icon: 'package',
          title: 'Express-Kurier & Eildienste',
          description:
            'Direkte, vertrauliche und sofortige Zustellung von Notariatsdokumenten, Schlüsseln, Laborproben oder eiligen Päckchen im Stadtgebiet.',
          badge: 'Direktzustellung',
          category: 'corporate',
        },
        {
          id: 's14',
          icon: 'badge',
          title: 'VIP Meet & Greet am Terminal',
          description:
            'Persönlicher Chauffeur-Empfang mit Namensschild im Ankunftsbereich, Gepäckservice und exklusive Begleitung direkt zum Taxi.',
          badge: 'VIP-Service',
          category: 'transit',
        },
        {
          id: 's15',
          icon: 'event_available',
          title: 'Garantierte Vorbestellungen 24/7',
          description:
            'Buchen Sie Fahrten im Voraus für frühe Flüge oder wichtige Termine. Höchste Pünktlichkeit mit fest zugewiesenem Chauffeur.',
          badge: '100% Pünktlichkeit',
          category: 'city',
        },
      ],
    },
    airportSection: {
      tag: 'Stressfreie Flughafenanbindung',
      title: 'Transfers Flughafen El Prat (T1 & T2)',
      description:
        'Beginnen oder beenden Sie Ihre Reise absolut entspannt. Wir verfolgen Ihren Flug live und reagieren sofort auf Flugplanänderungen.',
      imageAlt:
        'Chauffeur begrüßt Fahrgäste vor Terminal 1 am Flughafen Barcelona El Prat',
      badgeTitle: 'Flughafen BCN El Prat',
      badgeSub: 'Terminals T1 & T2',
      f1Title: 'Flugverfolgung in Echtzeit',
      f1Desc:
        'Egal ob Ihr Flug verfrüht oder verspätet landet: Ihr Fahrer erwartet Sie pünktlich zur tatsächlichen Landung ohne Aufpreis.',
      f2Title: 'Klarer Treffpunkt am Terminal',
      f2Desc:
        'Wir empfangen Sie im Ankunftsbereich (T1 oder T2) mit persönlichem Namensschild und helfen beim Gepäck.',
      f3Title: 'Großzügiges Kofferraumvolumen',
      f3Desc:
        'Saubere und geräumige Kofferräume bieten ausreichend Platz für Gepäck von Einzelreisenden, Familien oder Geschäftsgruppen.',
    },
    areasSection: {
      tag: 'Einsatzgebiet',
      title: 'Wichtigste Servicezonen',
      subtitle:
        "Von unserem strategischen Standort in L'Hospitalet de Llobregat aus garantieren wir kurze Anfahrtszeiten im gesamten Großraum Barcelona.",
      areas: [
        {
          id: 'a1',
          icon: 'location_city',
          title: 'Stadt Barcelona',
          description:
            'Eixample, Ciutat Vella, Gràcia, Sarrià-Sant Gervasi, Les Corts, Sant Martí, Sants-Montjuïc, Poblenou.',
          highlight: 'Sofortige Abholung',
          highlightIcon: 'bolt',
        },
        {
          id: 'a2',
          icon: 'home_pin',
          title: "L'Hospitalet de Llobregat",
          badge: 'STANDORT',
          description:
            'Zentrum, Bellvitge, Santa Eulàlia, Collblanc, La Florida, Fira Gran Via und Wirtschaftsdistrikt.',
          highlight: 'Sofortige Abholung',
          highlightIcon: 'check_circle',
        },
        {
          id: 'a3',
          icon: 'near_me',
          title: 'Baix Llobregat',
          description:
            'Cornellà, Esplugues, Sant Boi, El Prat de Llobregat, Sant Joan Despí, Gavà und Castelldefels.',
          highlight: '24h verfügbar',
          highlightIcon: 'schedule',
        },
        {
          id: 'a4',
          icon: 'map',
          title: 'Metropolregion & Vallès',
          description:
            'Badalona, Santa Coloma, Sant Cugat del Vallès, Sabadell, Terrassa, Cerdanyola und Umland.',
          highlight: 'Optimierte Routen',
          highlightIcon: 'directions_car',
        },
      ],
      coordTitle: 'Zentrale Koordinationsstelle & Offizieller Standort',
      coordAddress:
        "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona",
    },
    whySection: {
      tag: 'Vertrauen & Professionalität',
      title: 'Warum RodaTaxi wählen?',
      subtitle:
        'Höchste Qualitätsstandards bei jeder Fahrt – Komfort eines Privattransfers kombiniert mit behördlicher Taxigarantie.',
      pillars: [
        {
          number: '01',
          title: 'Absolute Pünktlichkeit & Verlässlichkeit',
          description:
            'Wir respektieren Ihre Zeit. Ihr Fahrzeug steht pünktlich zur vereinbarten Zeit am gewünschten Ort bereit.',
        },
        {
          number: '02',
          title: 'Zugelassene & freundliche Chauffeure',
          description:
            'Erfahrene Berufsfahrer mit offizieller Taxilizenz, Sprachkenntnissen und vorbildlichem Kundenservice.',
        },
        {
          number: '03',
          title: 'Sofortige Rückmeldung über WhatsApp',
          description:
            'Keine Telefonwarteschleifen. Senden Sie eine Nachricht und erhalten Sie binnen einer Minute die Bestätigung.',
        },
        {
          number: '04',
          title: 'Komfortable & gepflegte Flotte',
          description:
            'Moderne, makellos saubere Fahrzeuge mit individueller Klimatisierung und viel Beinfreiheit.',
        },
        {
          number: '05',
          title: 'Exzellente Ortskenntnis in Barcelona',
          description:
            'Wir kennen jede Straße, Abkürzung und Verkehrssituation, um stets die schnellste Route zu wählen.',
        },
        {
          number: '06',
          title: 'Transparente Preise ohne Überraschungen',
          description:
            'Offizieller Taxitarif oder vorab vereinbarter Festpreis für Flughafenfahrten und weite Strecken.',
        },
      ],
    },
    howSection: {
      tag: 'Einfach & Direkt',
      title: 'So funktioniert der Service',
      subtitle:
        'Vergessen Sie lange Registrierungen oder Formulare. Ihr Taxi in nur 3 Schritten:',
      steps: [
        {
          step: 1,
          title: 'Direkt kontaktieren',
          description:
            'Rufen Sie uns unter +34 687 71 84 47 an oder senden Sie eine kurze WhatsApp-Nachricht.',
          extra: 'Anruf oder WhatsApp',
        },
        {
          step: 2,
          title: 'Route & Uhrzeit angeben',
          description:
            'Teilen Sie uns Abholort, Ziel, Personenanzahl und den gewünschten Zeitpunkt (sofort oder Termin) mit.',
          extra: 'Sofortige Bestätigung',
        },
        {
          step: 3,
          title: 'Komfortabel reisen',
          description:
            'Ihr Chauffeur trifft pünktlich ein. Genießen Sie die Fahrt und zahlen Sie bequem bar oder per Karte.',
          extra: 'Garantierte Fahrt',
        },
      ],
    },
    reviewsSection: {
      tag: 'Kundenstimmen',
      title: 'Echte Erfahrungen mit RodaTaxi',
      subtitle:
        "Erfahren Sie, warum Privat- und Geschäftskunden in Barcelona und L'Hospitalet täglich auf unseren Fahrservice vertrauen.",
      score: '4.9 / 5',
      platform: '(Google & WhatsApp)',
      items: [
        {
          id: 'r1',
          author: 'Jordi Puigverd',
          tag: 'FLUGHAFENTRANSFER T1',
          rating: 5,
          text: '"Per WhatsApp für 5:00 Uhr morgens zum Terminal 1 gebucht. Der Fahrer war 10 Minuten früher da. Sanfte Fahrt und sauberes Auto. Sehr empfehlenswert!"',
        },
        {
          id: 'r2',
          author: 'Marta Soler (BCN Events)',
          tag: 'GESCHÄFTSFAHRT FIRA GRAN VIA',
          rating: 5,
          text: '"Transfer für internationale Kongressgäste an der Fira Gran Via. Höchste Pünktlichkeit, gepflegtes Fahrzeug und fließendes Englisch."',
        },
        {
          id: 'r3',
          author: 'David Ross',
          tag: 'MEET & GREET EMPFANG',
          rating: 5,
          text: '"Mein Flug aus London hatte 40 Minuten Verspätung, und der Fahrer stand mit Namensschild bereit. Äußerst zuvorkommender Service."',
        },
        {
          id: 'r4',
          author: 'Laura Giménez',
          tag: 'FAHRT SANTS - SITGES',
          rating: 5,
          text: '"Am Bahnhof Sants angerufen für die Fahrt nach Sitges. In 5 Minuten war der Wagen da. Transparenter Preis und unkomplizierte Kartenzahlung."',
        },
      ],
    },
    faqSection: {
      tag: 'Häufige Fragen',
      title: 'Häufig gestellte Fragen (FAQ)',
      subtitle:
        "Alles, was Sie vor Ihrer Taxibestellung in Barcelona oder L'Hospitalet wissen müssen.",
      items: [
        {
          question: 'Wie reserviere ich ein Taxi über WhatsApp?',
          answer:
            'Klicken Sie einfach auf den WhatsApp-Button oder schreiben Sie an +34 687 71 84 47 mit Abholort, Ziel und Uhrzeit. Unser Team bestätigt Ihre Fahrt umgehend.',
        },
        {
          question:
            'Bieten Sie Fahrten zum und vom Flughafen El Prat (T1 & T2) an?',
          answer:
            'Ja, wir bedienen die Terminals T1 und T2 rund um die Uhr an 365 Tagen im Jahr aus allen Bezirken Barcelonas und der Region.',
        },
        {
          question: 'Kann ich Fahrten mehrere Tage im Voraus buchen?',
          answer:
            'Selbstverständlich. Sie können Ihre Fahrt für morgen, nächste Woche oder nächsten Monat mit voller Pünktlichkeitsgarantie vorbestellen.',
        },
        {
          question: 'Welche Zahlungsmethoden werden akzeptiert?',
          answer:
            'Wir akzeptieren alle gängigen Debit- und Kreditkarten (Visa, Mastercard, Amex, Apple Pay, Google Pay), Bizum und Barzahlung. Firmenrechnungen stellen wir direkt aus.',
        },
        {
          question: 'In welchen Regionen sind Sie im Einsatz?',
          answer:
            "Unser Hauptsitz liegt in L'Hospitalet de Llobregat. Wir bieten unmittelbaren Service in ganz Barcelona, Baix Llobregat (Cornellà, Esplugues, El Prat, Castelldefels) sowie Fernfahrten.",
        },
        {
          question: 'Was passiert bei einer Flugverspätung?',
          answer:
            'Wir verfolgen Ihre Flugnummer live. Ihr Fahrer passt die Abholzeit automatisch an, ohne dass Ihnen Wartezeitkosten entstehen.',
        },
      ],
    },
    finalCta: {
      tag: 'SOFORT EINSATZBEREIT',
      title: 'Brauchen Sie jetzt ein Taxi oder möchten Sie vorbestellen?',
      description:
        'Kontaktieren Sie uns direkt. Keine Formulare, sofortige Betreuung per Anruf oder WhatsApp rund um die Uhr.',
    },
    footer: {
      about:
        "Offizieller privater Taxiservice und Business-Mobilität mit Sitz in Barcelona und L'Hospitalet de Llobregat. Pünktlichkeitsgarantie, mehrsprachiger 24/7-Support und moderne Flotte für Flughäfen und Bahnhöfe.",
      routesTitle: 'Leistungen & Routen',
      areasTitle: 'Abdeckung',
      langTitle: 'Sprachen & Support',
      langSub: '24-Stunden-Direktservice in Ihrer Sprache:',
      rights: '© 2025 RodaTaxi Barcelona. Alle Rechte vorbehalten.',
      legalNotice: 'Impressum / Rechtliches',
      privacyPolicy: 'Datenschutzerklärung',
      cookiePolicy: 'Cookie-Richtlinie',
      routesList: [
        'Flughafen BCN El Prat (T1 / T2)',
        'Bahnhof Barcelona Sants',
        "Fira Gran Via & L'Hospitalet",
        'Geschäfts- & Messereisen',
        'Kreuzfahrthafen-Transfers',
      ],
      areasList: [
        'Barcelona Zentrum',
        "L'Hospitalet de Llobregat",
        'El Baix Llobregat',
        'Badalona & Maresme',
        'Sitges & Costa Dorada',
      ],
    },
    mobileBar: {
      call: 'Anrufen',
      whatsapp: 'WhatsApp',
    },
  },

  it: {
    nav: {
      services: 'Servizi',
      airportTransfers: 'Trasferimenti Aeroporto',
      areas: 'Zone di Copertura',
      whyRodaTaxi: 'Perché RodaTaxi',
      howItWorks: 'Come Funziona',
      reviews: 'Recensioni',
      faq: 'FAQ',
      blog: 'Blog',
    },
    actions: {
      callNow: 'Chiama Ora',
      callNowFull: 'Chiama Ora (+34 687 71 84 47)',
      callForTransfer: 'Chiama per Trasferimento',
      callShort: 'Chiama',
      bookWhatsApp: 'Prenota su WhatsApp',
      whatsappDirect: 'WhatsApp Dispatch',
      askTaxiHere: 'Richiedi Taxi Qui',
      requestOnWhatsApp: 'Richiedi su WhatsApp',
    },
    hero: {
      badge: 'SERVIZIO 24/7 • DISPONIBILITÀ IMMEDIATA',
      titleStart: 'Servizio Taxi Premium a ',
      titleHighlight: 'Barcellona',
      titleEnd: ' e Area Metropolitana',
      description:
        "Trasporto rapido, sicuro e di massima fiducia 24 ore su 24. Trasferimenti all'aeroporto El Prat, stazioni ferroviarie, hotel e viaggi a lunga percorrenza. Senza moduli online: contatto immediato tramite chiamata diretta o WhatsApp.",
      trust1: 'Disponibile 24/7',
      trust2: 'Tariffe Ufficiali',
      trust3: 'Immediato o Prenotazione',
      trust4: 'Carte, Bizum, Contanti',
      responseTime: 'Tempo medio di risposta: 5 minuti',
      badgeOfficial: 'UFFICIALE',
      badgeSub: "Sede a L'Hospitalet • Copertura BCN",
    },
    servicesSection: {
      tag: 'Mobilità Integrale in Tutta Barcellona',
      title: 'Servizi di Trasporto su Misura a Barcellona & AMB',
      subtitle:
        'Copertura totale in tutti i quartieri di Barcellona, aeroporto, porto, ospedali, poli fieristici e comuni metropolitani. Comunica direttamente con il tuo autista senza intermediari.',
      badge: '10 Distretti • 36 Comuni AMB • 24/7',
      items: [
        {
          id: 's1',
          icon: 'local_taxi',
          title: 'Taxi Urbano Barcellona (10 Distretti)',
          description:
            'Corse rapide e confortevoli in qualsiasi quartiere di Barcellona. Accesso alle corsie preferenziali bus-taxi per evitare il traffico cittadino.',
          badge: 'Tutti i 10 distretti',
          category: 'city',
        },
        {
          id: 's2',
          icon: 'flight_takeoff',
          title: 'Trasferimenti Aeroporto El Prat (T1 & T2)',
          description:
            "Collegamento diretto con l'Aeroporto Josep Tarradellas Barcellona-El Prat. Monitoraggio voli in tempo reale per ritiro senza attese.",
          badge: 'Monitoraggio voli 24h',
          category: 'transit',
        },
        {
          id: 's3',
          icon: 'ship',
          title: 'Porto di Barcellona & Terminal Crociere',
          description:
            'Trasferimenti diretti per i moli crociere del Moll Adossat (A, B, C, D, E), World Trade Center e Marina Vela con bagagliaio spazioso.',
          badge: 'Moll Adossat & WTC',
          category: 'transit',
        },
        {
          id: 's4',
          icon: 'train',
          title: 'Stazioni Treni Alta Velocità AVE Sants & França',
          description:
            'Pick-up e partenze veloci sincronizzati con i treni alta velocità AVE, Avlo, Ouigo, Iryo e la rete regionale Rodalies de Catalunya.',
          badge: 'AVE & Treni Veloci',
          category: 'transit',
        },
        {
          id: 's5',
          icon: 'heart_pulse',
          title: 'Ospedali, Cliniche & Emergenze 24/7',
          description:
            'Trasporti sanitari verso Vall d’Hebron, Hospital Clínic, Bellvitge, Quirón, Teknon, Dexeus e Sant Joan de Déu con massima cura.',
          badge: 'Sanitario & Urgenze',
          category: 'medical',
        },
        {
          id: 's6',
          icon: 'building_2',
          title: 'Fira Barcelona & Grandi Congressi (MICE / MWC)',
          description:
            'Mobilità executive per fiere ed eventi a Fira Gran Via, Fira Montjuïc, CCIB Fòrum e Palazzo dei Congressi senza code.',
          badge: 'Fira Gran Via & Montjuïc',
          category: 'corporate',
        },
        {
          id: 's7',
          icon: 'briefcase',
          title: 'Trasporto Corporate & Aziendale',
          description:
            'Servizio preferenziale per dirigenti e team al distretto 22@ Poblenou, Plaça Europa, Zona Franca con fatturazione mensile unificata.',
          badge: 'Fatturazione mensile',
          category: 'corporate',
        },
        {
          id: 's8',
          icon: 'hotel',
          title: 'Hotel, Resort & Appartamenti Turistici',
          description:
            'Pick-up e consegna porta a porta in qualsiasi hotel o residence a Barcellona, Sitges e sulla costa con totale riservatezza.',
          badge: 'Porta a porta',
          category: 'city',
        },
        {
          id: 's9',
          icon: 'alt_route',
          title: 'Area Metropolitana (36 Comuni AMB)',
          description:
            "Spostamenti immediati tra L'Hospitalet, Badalona, Cornellà, Sant Cugat, El Prat, Esplugues, Sant Boi, Gavà e Castelldefels.",
          badge: '36 Comuni AMB',
          category: 'city',
        },
        {
          id: 's10',
          icon: 'navigation',
          title: 'Viaggi Lunga Percorrenza & Tutta la Catalogna',
          description:
            'Trasferimenti privati verso Montserrat, Sitges, Costa Brava, Girona, Tarragona, Salou, PortAventura o Andorra con tariffa concordata.',
          badge: 'Prezzo fisso pattuito',
          category: 'intercity',
        },
        {
          id: 's11',
          icon: 'sparkles',
          title: 'Vita Notturna & Rientro Sicuro 24/7',
          description:
            'Rientra a casa in totale sicurezza e senza attese da locali notturni, ristoranti stellati o concerti al Palau Sant Jordi e Stadio Olimpico.',
          badge: 'Rientro sicuro 24h',
          category: 'city',
        },
        {
          id: 's12',
          icon: 'compass',
          title: 'Tour Panoramici & Itinerari Turistici',
          description:
            'Visite private personalizzate: Sagrada Família, Park Güell, belvedere del Montjuïc, Tibidabo e Passeig de Gràcia con autista locale.',
          badge: 'Tour su misura',
          category: 'intercity',
        },
        {
          id: 's13',
          icon: 'package',
          title: 'Corriere Espresso & Commissioni Urgenti',
          description:
            'Consegna diretta, immediata e confidenziale di atti notarili, chiavi, campioni medici o pacchi urgenti porta a porta in tutta la città.',
          badge: 'Consegna diretta',
          category: 'corporate',
        },
        {
          id: 's14',
          icon: 'badge',
          title: 'Accoglienza VIP Meet & Greet al Terminal',
          description:
            'Autista nella sala arrivi con cartello personalizzato, assistenza con i bagagli e accompagnamento riservato direttamente al veicolo.',
          badge: 'Servizio VIP',
          category: 'transit',
        },
        {
          id: 's15',
          icon: 'event_available',
          title: 'Prenotazioni Garantite 24/7',
          description:
            'Pianifica il tuo taxi con ore o giorni di anticipo per voli all’alba o appuntamenti critici. Massima puntualità garantita.',
          badge: 'Puntualità 100%',
          category: 'city',
        },
      ],
    },
    airportSection: {
      tag: 'PUNTUALITÀ ASSOLUTA',
      title: "Specialisti nei Trasferimenti all'Aeroporto El Prat",
      description:
        'Che tu parta dal Terminal 1 o arrivi al Terminal 2, RodaTaxi ti assicura un tragitto puntuale, rilassante e senza stress. Monitoriamo il tuo volo in tempo reale per essere presenti al tuo atterraggio.',
      imageAlt: 'Taxi aeroporto Barcellona El Prat',
      badgeTitle: 'Aeroporto El Prat (BCN)',
      badgeSub: 'Pick-up rapido T1 & T2',
      f1Title: 'Monitoraggio Voli in Tempo Reale',
      f1Desc:
        'Tracciamo lo stato del tuo aereo per adattarci automaticamente a eventuali anticipi o ritardi.',
      f2Title: 'Ritiro al Terminal Senza Attese',
      f2Desc:
        'Il tuo autista ti aspetta all’uscita passeggeri pronto a prendersi cura dei tuoi bagagli.',
      f3Title: 'Tariffe Trasparenti e Regolate',
      f3Desc:
        'Nessun supplemento nascosto: applicazione rigorosa delle tariffe ufficiali dell’Area Metropolitana.',
    },
    areasSection: {
      tag: 'PRESENZA LOCALE',
      title: 'Zone di Copertura e Pick-up Immediato',
      subtitle:
        "Con sede a L'Hospitalet de Llobregat, copriamo strategicamente tutta la conurbazione di Barcellona e le rotte interurbane.",
      areas: [
        {
          id: 'a1',
          icon: 'location_city',
          title: 'Barcellona Città',
          badge: 'PRINCIPALE',
          description:
            'Eixample, Gràcia, Ciutat Vella, Sarrià-Sant Gervasi, Les Corts, Sants-Montjuïc, Poblenou e Sant Martí.',
          highlight: 'Arrivo immediato',
          highlightIcon: 'schedule',
        },
        {
          id: 'a2',
          icon: 'apartment',
          title: "L'Hospitalet de Llobregat",
          badge: 'SEDE',
          description:
            'Centro, Bellvitge, Santa Eulàlia, Collblanc, La Florida, Fira Gran Via e Distretto Economico.',
          highlight: 'Ritiro immediato',
          highlightIcon: 'check_circle',
        },
        {
          id: 'a3',
          icon: 'navigation',
          title: 'El Baix Llobregat',
          badge: 'METROPOLITANA',
          description:
            'Cornellà, El Prat de Llobregat, Esplugues, Sant Boi, Sant Joan Despí, Gavà e Castelldefels.',
          highlight: 'Disponibilità 24/7',
          highlightIcon: 'verified',
        },
        {
          id: 'a4',
          icon: 'route',
          title: 'Lunga Percorrenza & Costa',
          badge: 'REGIONALE',
          description:
            'Sitges, Costa Brava, Lloret de Mar, Girona, Tarragona, Montserrat e Principato di Andorra.',
          highlight: 'Tariffa fissa concordata',
          highlightIcon: 'payments',
        },
      ],
      coordTitle: 'Punto di Coordinamento Centrale & Sede Ufficiale',
      coordAddress:
        "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona",
    },
    whySection: {
      tag: 'Fiducia & Professionalità',
      title: 'Perché Scegliere RodaTaxi a Barcellona',
      subtitle:
        'Offriamo un servizio di trasporto affidabile, puntuale e trasparente orientato alla massima soddisfazione del cliente.',
      pillars: [
        {
          number: '01',
          title: 'Puntualità Garantita',
          description:
            'Monitoriamo il traffico e gli orari dei voli in tempo reale per essere sempre puntuali all’appuntamento.',
        },
        {
          number: '02',
          title: 'Autisti Ufficiali Certificati',
          description:
            'Professionisti abilitati con profonda conoscenza delle strade di Barcellona e della normativa di sicurezza.',
        },
        {
          number: '03',
          title: 'Prenotazione Diretta 24/7',
          description:
            'Nessuna app complessa o modulo web. Risposta istantanea su WhatsApp e al telefono giorno e notte.',
        },
        {
          number: '04',
          title: 'Tariffe Trasparenti e Regolate',
          description:
            'Prezzi chiari e senza costi a sorpresa, conformi alle tariffe ufficiali del taxi metropolitano.',
        },
        {
          number: '05',
          title: 'Veicoli Moderni e Sanificati',
          description:
            'Flotta confortevole, climatizzata, pulita regolarmente e dotata di terminale POS per pagamenti con carta.',
        },
        {
          number: '06',
          title: 'Pagamento Flessibile',
          description:
            'Accettiamo tutte le carte di credito e debito (Visa, Mastercard, Amex), Apple Pay, Google Pay, Bizum e contanti.',
        },
      ],
    },
    howSection: {
      tag: 'SEMPLICITÀ & VELOCITÀ',
      title: 'Come Prenotare la Tua Corsa',
      subtitle:
        'Semplice, immediato e senza intermediari. Tre semplici passaggi per salire a bordo.',
      steps: [
        {
          step: 1,
          title: 'Contattaci',
          description:
            'Inviaci un messaggio su WhatsApp o chiamaci al +34 687 71 84 47 specificando punto di partenza e orario.',
          extra: 'Risposta istantanea 24/7',
        },
        {
          step: 2,
          title: 'Conferma Immediata',
          description:
            'Ti confermiamo in pochi secondi la disponibilità, l’orario esatto di arrivo e la stima della corsa.',
          extra: 'Tracciamento in tempo reale',
        },
        {
          step: 3,
          title: 'Viaggia Confortevole',
          description:
            'Il tuo autista ti accoglie all’orario convenuto per un tragitto tranquillo, sicuro ed efficiente.',
          extra: 'Pagamento a bordo con carta o contanti',
        },
      ],
    },
    reviewsSection: {
      tag: 'VALUTAZIONI CLIENTI',
      title: 'Cosa Dicono i Nostri Passeggeri',
      subtitle:
        'La soddisfazione di residenti, viaggiatori d’affari e turisti è la nostra migliore garanzia.',
      score: '4.9 / 5.0',
      platform: 'Punteggio medio basato sulle recensioni dei passeggeri',
      items: [
        {
          id: 'r1',
          author: 'Marco Bianchi',
          tag: 'Trasferimento Aeroporto',
          rating: 5,
          text: 'Servizio impeccabile per il mio volo delle 6 del mattino. Autista puntuale, auto pulitissima e guida tranquilla. Prenotato la sera prima su WhatsApp con risposta immediata.',
        },
        {
          id: 'r2',
          author: 'Elena Rossi',
          tag: 'Fira Barcelona & Business',
          rating: 5,
          text: 'Utilizziamo RodaTaxi per tutti gli spostamenti del nostro team durante il Mobile World Congress. Fatturazione puntuale, autisti cortesissimi ed eccellente conoscenza della città.',
        },
        {
          id: 'r3',
          author: 'Giuseppe Conti',
          tag: 'Viaggio Notturno',
          rating: 5,
          text: 'Avevo bisogno di un taxi urgente nel cuore della notte da L’Hospitalet al centro di Barcellona. Sono arrivati in meno di 7 minuti. Consigliatissimo!',
        },
        {
          id: 'r4',
          author: 'Silvia Moretti',
          tag: 'Famiglia & Bagagli',
          rating: 5,
          text: 'Viaggiavamo con due bambini e molti bagagli. Ci hanno fornito i seggiolini omologati e il bagagliaio era spazioso. Un viaggio sereno dall’aeroporto all’hotel.',
        },
      ],
    },
    faqSection: {
      tag: 'DUBBI FREQUENTI',
      title: 'Domande Frequenti',
      subtitle:
        'Tutto quello che c’è da sapere per prenotare la tua corsa in tutta tranquillità.',
      items: [
        {
          question: 'Come posso prenotare un taxi con RodaTaxi?',
          answer:
            'Basta chiamare il +34 687 71 84 47 o inviare un messaggio WhatsApp. Non usiamo moduli né registrazioni: ti rispondiamo all’istante e confermiamo la corsa.',
        },
        {
          question:
            'È possibile prenotare un taxi per l’Aeroporto di Barcellona El Prat?',
          answer:
            'Sì, effettuiamo collegamenti sia per il Terminal 1 che per il Terminal 2 tutti i giorni dell’anno 24 ore su 24 da qualsiasi punto di Barcellona e dintorni.',
        },
        {
          question: 'Posso prenotare con giorni di anticipo?',
          answer:
            'Certamente. Puoi prenotare per domani, la prossima settimana o il prossimo mese con garanzia di puntualità.',
        },
        {
          question: 'Quali metodi di pagamento sono accettati?',
          answer:
            'Accettiamo tutte le carte di credito e debito (Visa, Mastercard, Amex, Apple Pay, Google Pay), Bizum e contanti. Emettiamo ricevuta e fattura aziendale su richiesta.',
        },
        {
          question: 'Quali sono le zone principali di copertura?',
          answer:
            "La nostra sede centrale è a L'Hospitalet de Llobregat, Barcelona e garantiamo copertura immediata in tutta Barcellona città, Baix Llobregat (Cornellà, Esplugues, El Prat, Sant Boi, Castelldefels) e corse interurbane per Girona, Tarragona o Andorra.",
        },
        {
          question: 'Cosa succede se il mio volo è in ritardo?',
          answer:
            'Monitoriamo il numero del tuo volo in tempo reale. L’autista adatta automaticamente l’orario di ritiro senza alcun costo aggiuntivo per l’attesa.',
        },
      ],
    },
    finalCta: {
      tag: 'DISPONIBILE ORA',
      title: 'Hai bisogno di un taxi adesso o vuoi pianificare una corsa?',
      description:
        'Contattaci direttamente. Senza moduli online: assistenza immediata tramite chiamata o WhatsApp 24 ore su 24.',
    },
    footer: {
      about:
        "Servizio taxi privato e mobilità aziendale con sede a Barcellona e L'Hospitalet de Llobregat. Puntualità garantita, supporto multilingue 24/7 e flotta moderna per aeroporti e stazioni.",
      routesTitle: 'Servizi & Tratte',
      areasTitle: 'Copertura',
      langTitle: 'Lingue & Supporto',
      langSub: 'Assistenza diretta 24 ore nella tua lingua:',
      rights: '© 2025 RodaTaxi Barcelona. Tutti i diritti riservati.',
      legalNotice: 'Note Legali',
      privacyPolicy: 'Informativa sulla Privacy',
      cookiePolicy: 'Informativa sui Cookie',
      routesList: [
        'Aeroporto BCN El Prat (T1 / T2)',
        'Stazione Barcellona Sants',
        "Fira Gran Via & L'Hospitalet",
        'Trasferimenti Aziendali & Congressi',
        'Porto di Barcellona & Crociere',
      ],
      areasList: [
        'Barcellona Centro',
        "L'Hospitalet de Llobregat",
        'El Baix Llobregat',
        'Badalona & Maresme',
        'Sitges & Costa Dorada',
      ],
    },
    mobileBar: {
      call: 'Chiama',
      whatsapp: 'WhatsApp',
    },
  },
};

export const translations: Record<Language, Translations> = (['ca', 'es', 'en', 'fr', 'de', 'it'] as Language[]).reduce((acc, lang) => {
  const raw = rawTranslations[lang];
  const ext = translationExtensions[lang];
  acc[lang] = {
    ...raw,
    common: ext.common,
    nav: {
      ...raw.nav,
      ...ext.navExtra,
    },
    bookingWidget: ext.bookingWidget,
    hero: {
      ...raw.hero,
      ...ext.heroExtra,
    },
    servicesSection: {
      ...raw.servicesSection,
      ...ext.servicesExtra,
    },
    airportSection: {
      ...raw.airportSection,
      ...ext.airportExtra,
    },
    areasSection: {
      ...raw.areasSection,
      ...ext.areasExtra,
    },
    reviewsSection: {
      ...raw.reviewsSection,
      ...ext.reviewsExtra,
    },
    blogPreview: ext.blogPreview,
    finalCta: {
      ...raw.finalCta,
      ...ext.finalCtaExtra,
    },
    footer: {
      ...raw.footer,
      ...ext.footerExtra,
    },
    blogPage: ext.blogPage,
  };
  return acc;
}, {} as Record<Language, Translations>);
