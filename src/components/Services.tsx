import React, { useState, useMemo } from 'react';
import { Translations, ServiceItem, Language } from '../types';
import {
  Phone,
  MessageCircle,
  Car,
  Plane,
  Ship,
  Train,
  HeartPulse,
  Building2,
  Briefcase,
  Building,
  Navigation2,
  Compass,
  Sparkles,
  Package,
  UserCheck,
  CalendarCheck,
  Search,
  CheckCircle2,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowRight,
  X,
} from 'lucide-react';

interface ServicesProps {
  t: Translations;
  currentLang?: Language;
  onNavigate?: (page: string, target?: string) => void;
}

const UI_TEXT: Record<
  string,
  {
    allServices: string;
    cityDistricts: string;
    transitHubs: string;
    medicalHealth: string;
    corporateMice: string;
    regionalTrips: string;
    searchPlaceholder: string;
    matchingCount: string;
    coverageBannerTitle: string;
    coverageBannerSub: string;
    statsDistricts: string;
    statsDistrictsSub: string;
    statsMunicipalities: string;
    statsMunicipalitiesSub: string;
    statsEta: string;
    statsEtaSub: string;
    stats247: string;
    stats247Sub: string;
    customTripTitle: string;
    customTripSub: string;
    customTripBtn: string;
    noResults: string;
    clearSearch: string;
    seeDetails: string;
  }
> = {
  ca: {
    allServices: 'Tots els serveis',
    cityDistricts: 'Ciutat & Barris',
    transitHubs: 'Aeroport, Port & AVE',
    medicalHealth: 'Hospitals & Salut 24h',
    corporateMice: 'Empreses & Fires',
    regionalTrips: 'Llarg Recorregut & Oci',
    searchPlaceholder: 'Cerca per barri, hospital, port, estació o servei...',
    matchingCount: 'serveis disponibles a Barcelona',
    coverageBannerTitle: 'Cobertura Integral a Barcelona & Àrea Metropolitana',
    coverageBannerSub:
      'Arribem a qualsevol carrer dels 10 districtes de Barcelona i els 36 municipis de l’AMB en pocs minuts.',
    statsDistricts: '10 Districtes',
    statsDistrictsSub: '100% de barris de Barcelona',
    statsMunicipalities: '36 Municipis',
    statsMunicipalitiesSub: 'Tota l’Àrea Metropolitana',
    statsEta: 'Ràpid & Immediat',
    statsEtaSub: 'Temps mínim de recollida',
    stats247: '24h / 365 Dies',
    stats247Sub: 'Servei continu dia i nit',
    customTripTitle: 'Necessites un trajecte especial o no trobes el teu destí?',
    customTripSub:
      'A RodaTaxi cobrim qualsevol punt de Barcelona, Catalunya i connexions nacionals. Parla directament amb el xofer per WhatsApp.',
    customTripBtn: 'Consultar trajecte a mida per WhatsApp',
    noResults: 'No s’han trobat serveis amb aquesta cerca.',
    clearSearch: 'Netejar cerca',
    seeDetails: 'Guia completa',
  },
  es: {
    allServices: 'Todos los servicios',
    cityDistricts: 'Ciudad & Barrios',
    transitHubs: 'Aeropuerto, Puerto & AVE',
    medicalHealth: 'Hospitales & Salud 24h',
    corporateMice: 'Empresas & Ferias',
    regionalTrips: 'Largo Recorrido & Ocio',
    searchPlaceholder: 'Busca por barrio, hospital, puerto, estación o servicio...',
    matchingCount: 'servicios disponibles en Barcelona',
    coverageBannerTitle: 'Cobertura Integral en Barcelona & Área Metropolitana',
    coverageBannerSub:
      'Llegamos a cualquier calle de los 10 distritos de Barcelona y los 36 municipios del AMB en cuestión de minutos.',
    statsDistricts: '10 Distritos',
    statsDistrictsSub: '100% de barrios de Barcelona',
    statsMunicipalities: '36 Municipios',
    statsMunicipalitiesSub: 'Toda el Área Metropolitana',
    statsEta: 'Rápido e Inmediato',
    statsEtaSub: 'Tiempo mínimo de recogida',
    stats247: '24h / 365 Días',
    stats247Sub: 'Servicio ininterrumpido',
    customTripTitle: '¿Necesitas un trayecto especial o no encuentras tu destino?',
    customTripSub:
      'En RodaTaxi cubrimos cualquier punto de Barcelona, Cataluña y rutas nacionales. Habla directamente con tu chófer por WhatsApp.',
    customTripBtn: 'Consultar trayecto a medida por WhatsApp',
    noResults: 'No se encontraron servicios que coincidan con la búsqueda.',
    clearSearch: 'Limpiar búsqueda',
    seeDetails: 'Guía completa',
  },
  en: {
    allServices: 'All Services',
    cityDistricts: 'City & Districts',
    transitHubs: 'Airport, Port & Rail',
    medicalHealth: 'Hospitals & Medical 24/7',
    corporateMice: 'Corporate & Fairs',
    regionalTrips: 'Long-Distance & Leisure',
    searchPlaceholder: 'Search by neighborhood, hospital, port, station, or service...',
    matchingCount: 'services available across Barcelona',
    coverageBannerTitle: 'Comprehensive Coverage Across Barcelona & Metro Area',
    coverageBannerSub:
      'We serve every street in Barcelona’s 10 districts and all 36 metropolitan municipalities within minutes.',
    statsDistricts: '10 Districts',
    statsDistrictsSub: '100% of Barcelona neighborhoods',
    statsMunicipalities: '36 Towns',
    statsMunicipalitiesSub: 'Full Metropolitan Area (AMB)',
    statsEta: 'Fast & Immediate',
    statsEtaSub: 'Minimum pickup wait time',
    stats247: '24/7 / 365 Days',
    stats247Sub: 'Non-stop day & night service',
    customTripTitle: 'Need a custom route or destination anywhere in Catalonia?',
    customTripSub:
      'RodaTaxi guarantees immediate door-to-door service across Barcelona and intercity journeys. Chat directly with your driver on WhatsApp.',
    customTripBtn: 'Request custom quote on WhatsApp',
    noResults: 'No services match your search.',
    clearSearch: 'Clear search',
    seeDetails: 'Full guide',
  },
  fr: {
    allServices: 'Tous les services',
    cityDistricts: 'Ville & Quartiers',
    transitHubs: 'Aéroport, Port & TGV',
    medicalHealth: 'Hôpitaux & Santé 24h',
    corporateMice: 'Entreprises & Salons',
    regionalTrips: 'Longue Distance & Loisirs',
    searchPlaceholder: 'Rechercher un quartier, hôpital, port, gare ou trajet...',
    matchingCount: 'services disponibles à Barcelone',
    coverageBannerTitle: 'Couverture Intégrale de Barcelone & Agglomération',
    coverageBannerSub:
      'Nous desservons chaque rue des 10 arrondissements de Barcelone et les 36 communes métropolitaines.',
    statsDistricts: '10 Districts',
    statsDistrictsSub: '100% des quartiers de Barcelone',
    statsMunicipalities: '36 Communes',
    statsMunicipalitiesSub: 'Toute l’aire métropolitaine',
    statsEta: 'Rapide & Immédiat',
    statsEtaSub: 'Délai minimum de prise en charge',
    stats247: '24h/24 & 365 Jours',
    stats247Sub: 'Service continu jour et nuit',
    customTripTitle: 'Besoin d’un itinéraire sur mesure ou d’une destination spécifique ?',
    customTripSub:
      'RodaTaxi assure tous vos trajets dans Barcelone, en Catalogne et vers l’Andorre. Contactez directement votre chauffeur sur WhatsApp.',
    customTripBtn: 'Demander un devis sur mesure sur WhatsApp',
    noResults: 'Aucun service ne correspond à votre recherche.',
    clearSearch: 'Effacer la recherche',
    seeDetails: 'Guide complet',
  },
  de: {
    allServices: 'Alle Fahrdienste',
    cityDistricts: 'Stadt & Bezirke',
    transitHubs: 'Flughafen, Hafen & Bahn',
    medicalHealth: 'Krankenhäuser & 24h-Medizin',
    corporateMice: 'Business & Messen',
    regionalTrips: 'Fernfahrten & Ausflüge',
    searchPlaceholder: 'Nach Viertel, Klinik, Hafen, Bahnhof oder Service suchen...',
    matchingCount: 'Fahrdienste in Barcelona verfügbar',
    coverageBannerTitle: 'Vollständige Abdeckung in Barcelona & Metropolregion',
    coverageBannerSub:
      'Wir bedienen jede Straße in allen 10 Stadtbezirken Barcelonas und 36 Umlandgemeinden in wenigen Minuten.',
    statsDistricts: '10 Bezirke',
    statsDistrictsSub: '100% aller Viertel Barcelonas',
    statsMunicipalities: '36 Gemeinden',
    statsMunicipalitiesSub: 'Gesamte Metropolregion AMB',
    statsEta: 'Schnell & Sofort',
    statsEtaSub: 'Minimale Wartezeit bei Abholung',
    stats247: '24h / 365 Tage',
    stats247Sub: 'Rund um die Uhr erreichbar',
    customTripTitle: 'Benötigen Sie eine Sonderfahrt oder ein spezielles Ziel?',
    customTripSub:
      'RodaTaxi deckt ganz Barcelona, Katalonien und Fernstrecken ab. Kommunizieren Sie direkt mit Ihrem Chauffeur per WhatsApp.',
    customTripBtn: 'Individuelle Fahrt per WhatsApp anfragen',
    noResults: 'Keine Dienste für diese Suche gefunden.',
    clearSearch: 'Suche zurücksetzen',
    seeDetails: 'Komplette Übersicht',
  },
  it: {
    allServices: 'Tutti i servizi',
    cityDistricts: 'Città & Quartieri',
    transitHubs: 'Aeroporto, Porto & AVE',
    medicalHealth: 'Ospedali & Salute 24h',
    corporateMice: 'Aziende & Fiere',
    regionalTrips: 'Lunga Percorrenza & Svago',
    searchPlaceholder: 'Cerca quartiere, ospedale, porto, stazione o servizio...',
    matchingCount: 'servizi disponibili a Barcellona',
    coverageBannerTitle: 'Copertura Totale a Barcellona & Area Metropolitana',
    coverageBannerSub:
      'Raggiungiamo qualsiasi via dei 10 distretti di Barcellona e dei 36 comuni dell’AMB in pochi minuti.',
    statsDistricts: '10 Distretti',
    statsDistrictsSub: '100% dei quartieri di Barcellona',
    statsMunicipalities: '36 Comuni',
    statsMunicipalitiesSub: 'Tutta l’Area Metropolitana',
    statsEta: 'Rapido & Immediato',
    statsEtaSub: 'Tempo minimo di attesa al ritiro',
    stats247: '24h / 365 Giorni',
    stats247Sub: 'Servizio continuo giorno e notte',
    customTripTitle: 'Hai bisogno di un percorso speciale o di una destinazione su misura?',
    customTripSub:
      'RodaTaxi copre ogni angolo di Barcellona, Catalogna e collegamenti nazionali. Parla subito con il tuo autista su WhatsApp.',
    customTripBtn: 'Richiedi preventivo su misura su WhatsApp',
    noResults: 'Nessun servizio trovato con questa ricerca.',
    clearSearch: 'Cancella ricerca',
    seeDetails: 'Guida completa',
  },
};

const COVERAGE_DISTRICTS = [
  'Eixample',
  'Ciutat Vella',
  'Gràcia',
  'Sarrià-Sant Gervasi',
  'Les Corts',
  'Sants-Montjuïc',
  'Sant Martí & 22@',
  'Horta-Guinardó',
  'Nou Barris',
  'Sant Andreu',
  "L'Hospitalet de Llobregat",
  'Badalona',
  'Cornellà',
  'Sant Cugat',
  'El Prat Aeroport',
  'Castelldefels',
  'Sitges',
  'Port & Moll Adossat',
];

const getServiceIcon = (iconName: string) => {
  const iconClass = 'w-5 h-5 text-[#ffc247]';

  switch (iconName) {
    case 'local_taxi':
      return <Car className={iconClass} />;
    case 'flight_takeoff':
      return <Plane className={iconClass} />;
    case 'ship':
    case 'directions_boat':
      return <Ship className={iconClass} />;
    case 'train':
      return <Train className={iconClass} />;
    case 'heart_pulse':
    case 'accessible':
      return <HeartPulse className={iconClass} />;
    case 'building_2':
      return <Building2 className={iconClass} />;
    case 'briefcase':
    case 'business_center':
      return <Briefcase className={iconClass} />;
    case 'hotel':
      return <Building className={iconClass} />;
    case 'alt_route':
      return <Navigation2 className={iconClass} />;
    case 'navigation':
    case 'map':
      return <Compass className={iconClass} />;
    case 'sparkles':
    case 'nights_stay':
      return <Sparkles className={iconClass} />;
    case 'package':
      return <Package className={iconClass} />;
    case 'badge':
      return <UserCheck className={iconClass} />;
    case 'event_available':
    default:
      return <CalendarCheck className={iconClass} />;
  }
};

export const Services: React.FC<ServicesProps> = ({ t, currentLang = 'ca', onNavigate }) => {
  const { servicesSection, actions } = t;
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const langKey = currentLang in UI_TEXT ? currentLang : 'ca';
  const ui = UI_TEXT[langKey];

  const categoryTabs = [
    { id: 'all', label: ui.allServices },
    { id: 'city', label: ui.cityDistricts },
    { id: 'transit', label: ui.transitHubs },
    { id: 'medical', label: ui.medicalHealth },
    { id: 'corporate', label: ui.corporateMice },
    { id: 'intercity', label: ui.regionalTrips },
  ];

  // Filter items by category and search term
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return servicesSection.items.filter((item: ServiceItem) => {
      // Category match
      const matchesCategory =
        activeCategory === 'all' || !item.category || item.category === activeCategory;

      // Search match
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.badge && item.badge.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [servicesSection.items, activeCategory, searchQuery]);

  return (
    <section id="services" className="py-20 bg-[#121316] relative scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 border-b border-[#25262c] pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {servicesSection.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit tracking-tight">
              {servicesSection.title}
            </h2>
            <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
              {servicesSection.subtitle}
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1b1b1f] border border-[#2a2b30] text-xs font-manrope font-bold text-[#d5c4ad] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>{servicesSection.badge}</span>
            </div>
          </div>
        </div>

        {/* Total Barcelona Coverage Spotlight Banner */}
        <div className="mb-12 rounded-3xl bg-gradient-to-br from-[#1a1b20] via-[#16171b] to-[#121316] border border-[#2a2b30] p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffc247]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ffc247]">
                <MapPin className="w-4 h-4 text-[#ffc247]" />
                <span>{ui.coverageBannerTitle}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-outfit">
                {ui.coverageBannerSub}
              </h3>
              <p className="text-xs sm:text-sm text-[#a3a3a8] font-manrope leading-relaxed">
                {servicesSection.coverageDesc ||
                  'Connectem barris residencials, zones financeres, polígons industrials, platges i totes les terminals de transport públic amb tarifes oficials regulades.'}
              </p>
            </div>

            {/* Quick 4 Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 shrink-0">
              <div className="p-3.5 rounded-2xl bg-[#202126] border border-[#2f3037] flex flex-col">
                <div className="flex items-center gap-1.5 text-[#ffc247] mb-1">
                  <Building2 className="w-4 h-4" />
                  <span className="text-sm font-bold font-outfit text-white">
                    {ui.statsDistricts}
                  </span>
                </div>
                <span className="text-[11px] text-[#93949a] font-manrope">{ui.statsDistrictsSub}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#202126] border border-[#2f3037] flex flex-col">
                <div className="flex items-center gap-1.5 text-[#ffc247] mb-1">
                  <Navigation2 className="w-4 h-4" />
                  <span className="text-sm font-bold font-outfit text-white">
                    {ui.statsMunicipalities}
                  </span>
                </div>
                <span className="text-[11px] text-[#93949a] font-manrope">
                  {ui.statsMunicipalitiesSub}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#202126] border border-[#2f3037] flex flex-col">
                <div className="flex items-center gap-1.5 text-[#25D366] mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-bold font-outfit text-white">{ui.statsEta}</span>
                </div>
                <span className="text-[11px] text-[#93949a] font-manrope">{ui.statsEtaSub}</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#202126] border border-[#2f3037] flex flex-col">
                <div className="flex items-center gap-1.5 text-[#ffc247] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-sm font-bold font-outfit text-white">{ui.stats247}</span>
                </div>
                <span className="text-[11px] text-[#93949a] font-manrope">{ui.stats247Sub}</span>
              </div>
            </div>
          </div>

          {/* Interactive Barcelona Key Locations Pills */}
          <div className="mt-6 pt-5 border-t border-[#25262c] flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#8a8b92] uppercase tracking-wider mr-1">
              {servicesSection.keyAreas || 'Àrees Clau:'}
            </span>
            {COVERAGE_DISTRICTS.map((district) => (
              <button
                key={district}
                onClick={() => {
                  setSearchQuery(district.split(' ')[0]);
                }}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#202126] hover:bg-[#ffc247] hover:text-[#412d00] text-[#d5c4ad] border border-[#2e2f36] transition-all cursor-pointer"
                title={`Filtrar per ${district}`}
              >
                {district}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Controls: Category Tabs & Search Bar */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none no-scrollbar">
              {categoryTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold font-manrope transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#ffc247] text-[#412d00] shadow-md shadow-[#ffc247]/20 scale-102'
                        : 'bg-[#1b1b1f] text-[#a3a3a8] hover:text-white hover:bg-[#25262c] border border-[#2a2b30]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative md:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#75767d] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] focus:border-[#ffc247] text-white text-xs font-manrope placeholder-[#75767d] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#75767d] hover:text-white"
                  title={ui.clearSearch}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Active filter / count counter */}
          <div className="flex items-center justify-between text-xs text-[#8a8b92] px-1 font-manrope">
            <span>
              <strong className="text-[#ffc247]">{filteredItems.length}</strong> {ui.matchingCount}
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-[#ffc247] hover:underline cursor-pointer"
              >
                {ui.clearSearch}
              </button>
            )}
          </div>
        </div>

        {/* 15 Services Grid with rich badges, animations and direct CTAs */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item: ServiceItem) => {
              const waMessage = encodeURIComponent(
                `${t.common?.interestedService || "Hola RodaTaxi, m'interessa el servei de:"} ${item.title}`
              );

              return (
                <div
                  key={item.id}
                  id={`service-card-${item.id}`}
                  className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-xl group hover:-translate-y-1"
                >
                  <div>
                    {/* Header with Icon and Badge */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#25262c] border border-[#34353d] group-hover:scale-105 group-hover:bg-[#2e2f36] transition-all">
                        {getServiceIcon(item.icon)}
                      </div>

                      {item.badge && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#ffc247]/10 text-[#ffc247] border border-[#ffc247]/20 tracking-wide uppercase">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-lg text-white font-outfit mb-2.5 group-hover:text-[#ffc247] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#d5c4ad] leading-relaxed font-manrope">
                      {item.description}
                    </p>
                  </div>

                  {/* Direct Card Action Links */}
                  <div className="pt-5 mt-6 border-t border-[#25262c] flex items-center justify-between gap-3">
                    <a
                      href={`https://wa.me/34687718447?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-manrope font-bold text-[#25D366] hover:text-[#42e883] transition-colors py-1"
                    >
                      <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#25D366]" />
                      <span>WhatsApp</span>
                    </a>

                    <div className="flex items-center gap-2">
                      {/* Special link to SEO pages if applicable */}
                      {onNavigate && item.id === 's2' && (
                        <button
                          onClick={() => onNavigate('aeropuerto')}
                          className="text-[11px] font-bold text-[#93949a] hover:text-[#ffc247] px-2 py-1 rounded-lg transition-colors cursor-pointer"
                          title={ui.seeDetails}
                        >
                          {servicesSection.t1t2Info || 'T1/T2 Info'}
                        </button>
                      )}

                      {onNavigate && (item.id === 's1' || item.id === 's9') && (
                        <button
                          onClick={() => onNavigate('barrios')}
                          className="text-[11px] font-bold text-[#93949a] hover:text-[#ffc247] px-2 py-1 rounded-lg transition-colors cursor-pointer"
                          title={ui.seeDetails}
                        >
                          {servicesSection.neighborhoods || 'Barris'}
                        </button>
                      )}

                      <a
                        href="tel:+34687718447"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#25262c] hover:bg-[#ffc247] hover:text-[#412d00] text-white text-xs font-manrope font-bold transition-all cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{actions.callShort}</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 px-4 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] max-w-lg mx-auto space-y-4">
            <p className="text-sm text-[#a3a3a8] font-manrope">{ui.noResults}</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#ffc247] text-[#412d00] text-xs font-bold font-manrope transition-all cursor-pointer"
            >
              {ui.clearSearch}
            </button>
          </div>
        )}

        {/* Custom Route / Destination Guarantee Box */}
        <div className="mt-14 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <h4 className="text-lg sm:text-xl font-bold text-white font-outfit">
              {ui.customTripTitle}
            </h4>
            <p className="text-sm text-[#a3a3a8] font-manrope leading-relaxed">
              {ui.customTripSub}
            </p>
          </div>

          <a
            href={`https://wa.me/34687718447?text=${encodeURIComponent(
              servicesSection.customQuoteMsg ||
                "Hola RodaTaxi, m'agradaria consultar el preu per a un trajecte personalitzat a Barcelona:"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white font-outfit font-bold text-sm shadow-lg shadow-[#25D366]/20 transition-all hover:scale-102"
          >
            <MessageCircle className="w-4 h-4 fill-white text-white" />
            <span>{ui.customTripBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
