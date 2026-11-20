import React from 'react';
import { Translations, AreaItem } from '../types';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
} from '@vis.gl/react-google-maps';
import {
  Building2,
  Home,
  Navigation,
  Map,
  Bolt,
  CheckCircle2,
  Clock,
  Car,
  MapPin,
  MessageCircle,
  ExternalLink,
  Phone,
  Navigation2,
  Facebook,
} from 'lucide-react';

const GOOGLE_MAPS_API_KEY =
  (import.meta as unknown as { env: Record<string, string | undefined> }).env
    ?.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyBh7dp4xlDjPTZK3jlUm-Y13MLniRrqUj8';

export const RODA_TAXI_MAPS_URL =
  'https://www.google.com/maps/place/Roda+Taxi/@41.3560148,2.1028471,613m/data=!3m2!1e3!4b1!4m6!3m5!1s0x12a499c6abc56b83:0xc1555895cbe29912!8m2!3d41.3560148!4d2.1028471!16s%2Fg%2F11zxh1964k!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D';

export const RODA_TAXI_ADDRESS =
  "Passatge de Milans, 08907 L'Hospitalet de Llobregat, Barcelona";

export const RODA_TAXI_FACEBOOK_URL =
  'https://www.facebook.com/profile.php?id=61594209778650';

interface CoverageAreasProps {
  t: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

const getAreaIcon = (iconName: string) => {
  const iconClass = "w-5 h-5 text-[#ffc247]";
  switch (iconName) {
    case 'location_city':
      return <Building2 className={iconClass} />;
    case 'home_pin':
      return <Home className={iconClass} />;
    case 'near_me':
      return <Navigation className={iconClass} />;
    case 'map':
    default:
      return <Map className={iconClass} />;
  }
};

const getHighlightIcon = (iconName: string) => {
  switch (iconName) {
    case 'bolt':
      return <Bolt className="w-3.5 h-3.5 text-[#ffc247]" />;
    case 'check_circle':
      return <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />;
    case 'schedule':
      return <Clock className="w-3.5 h-3.5 text-[#ffc247]" />;
    case 'directions_car':
    default:
      return <Car className="w-3.5 h-3.5 text-[#ffc247]" />;
  }
};

export const CoverageAreas: React.FC<CoverageAreasProps> = ({ t, onNavigate }) => {
  const { areasSection, actions } = t;

  return (
    <section id="areas" className="py-20 bg-[#121316] relative scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            {areasSection.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit">
            {areasSection.title}
          </h2>
          <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
            {areasSection.subtitle}
          </p>
        </div>

        {/* 4 Area Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {areasSection.areas.map((area: AreaItem) => (
            <div
              key={area.id}
              id={`area-card-${area.id}`}
              className="p-6 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/50 flex flex-col justify-between transition-all duration-300 shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#25262c] border border-[#34353d] flex items-center justify-center group-hover:scale-105 transition-all">
                    {getAreaIcon(area.icon)}
                  </div>

                  {area.badge && (
                    <span className="px-2.5 py-1 rounded-full bg-[#ffc247] text-[#412d00] font-outfit font-bold text-[10px] tracking-wider uppercase">
                      {area.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-lg text-white font-outfit mb-2 group-hover:text-[#ffc247] transition-colors">
                  {area.title}
                </h3>

                <p className="text-sm text-[#d5c4ad] leading-relaxed mb-6 font-manrope">
                  {area.description}
                </p>
              </div>

              {/* Highlight Pill */}
              <div className="pt-4 border-t border-[#25262c] flex items-center gap-2">
                {getHighlightIcon(area.highlightIcon)}
                <span className="text-xs font-manrope font-semibold text-[#d5c4ad]">
                  {area.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Link to Barrios Hub Directory */}
        {onNavigate && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('barrios')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1b1b1f] hover:bg-[#25262c] border border-[#ffc247]/40 text-[#ffc247] hover:text-white text-xs sm:text-sm font-bold font-outfit transition-all group shadow-md text-left"
            >
              <span>
                {areasSection.exploreBarriosLink ||
                  'Explorar Guia Completa de Taxi per Barris de Barcelona (Eixample, Gràcia, Sarrià, Sants...)'}
              </span>
              <Navigation className="w-4 h-4 text-[#ffc247] group-hover:translate-x-1 transition-transform shrink-0" />
            </button>
          </div>
        )}

        {/* Official Dispatch Location & Interactive Google Map */}
        <div
          id="ubicacio-mapa"
          className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] shadow-2xl overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Address & Dispatch Information Column */}
            <div className="p-6 sm:p-8 lg:p-10 lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 border border-[#ffc247]/30 text-[#ffc247] text-xs font-bold font-outfit uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-[#ffc247]" />
                  <span>{areasSection.coordTitle}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white font-outfit">
                  {areasSection.baseStationTitle || 'Base Operativa Roda Taxi a L’Hospitalet'}
                </h3>

                <address className="not-italic text-sm sm:text-base font-semibold text-white font-manrope bg-[#121316] p-4 rounded-2xl border border-[#25262c] flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#ffc247]/15 border border-[#ffc247]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-[#ffc247]" />
                  </div>
                  <div>
                    <span className="text-white text-sm sm:text-base font-bold block">
                      {areasSection.coordAddress}
                    </span>
                    <span className="text-xs text-[#d5c4ad] font-normal block mt-1">
                      {areasSection.gpsNote ||
                        'Coordenades GPS: 41.3560148, 2.1028471 • Baix Llobregat / Barcelona'}
                    </span>
                  </div>
                </address>

                {/* Tactical Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#121316]/60 border border-[#25262c]/60 text-xs text-[#d5c4ad]">
                    <Clock className="w-4 h-4 text-[#25D366] shrink-0" />
                    <span>{areasSection.service24h || areasSection.service24hWeekends || 'Servei 24h & Caps de Setmana'}</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#121316]/60 border border-[#25262c]/60 text-xs text-[#d5c4ad]">
                    <Bolt className="w-4 h-4 text-[#ffc247] shrink-0" />
                    <span>{areasSection.quickPickup || 'Recollida ràpida immediata'}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  id="google-maps-direct-btn"
                  href={RODA_TAXI_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-xl bg-[#ffc247] hover:bg-[#e0a838] text-[#412d00] font-outfit font-bold text-xs tracking-wide transition-all shadow-md active:scale-95"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{areasSection.openGoogleMaps || 'Obrir a Google Maps'}</span>
                </a>

                <a
                  id="coord-whatsapp-btn"
                  href={`https://wa.me/34687718447?text=${encodeURIComponent(
                    areasSection.baseWhatsAppMsg ||
                      "Hola RodaTaxi, necessito un taxi a Passatge de Milans (L'Hospitalet)"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-extrabold text-xs tracking-wide transition-all shadow-md shadow-[#25D366]/20 active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-black text-black" />
                  <span>{actions.askTaxiHere}</span>
                </a>

                <a
                  id="coord-facebook-btn"
                  href={RODA_TAXI_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#1877F2]/15 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border border-[#1877F2]/30 font-outfit font-bold text-xs tracking-wide transition-all shadow-md active:scale-95 shrink-0"
                  title={areasSection.facebookTitle || 'Pàgina Oficial de Facebook de RodaTaxi'}
                  aria-label="Seguir a Facebook"
                >
                  <Facebook className="w-4 h-4 fill-current" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Map Column */}
            <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[380px] bg-[#121316] border-t lg:border-t-0 lg:border-l border-[#2a2b30] overflow-hidden">
              <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
                <GoogleMap
                  defaultCenter={{ lat: 41.3560148, lng: 2.1028471 }}
                  defaultZoom={16}
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  colorScheme="DARK"
                  gestureHandling="cooperative"
                  disableDefaultUI={false}
                  zoomControl={true}
                  mapTypeControl={false}
                  streetViewControl={false}
                  fullscreenControl={true}
                  className="w-full h-full min-h-[340px] sm:min-h-[400px]"
                >
                  <AdvancedMarker
                    position={{ lat: 41.3560148, lng: 2.1028471 }}
                    title="Roda Taxi - Passatge de Milans, L'Hospitalet de Llobregat"
                  >
                    <div className="relative cursor-pointer">
                      <span className="absolute -inset-2 rounded-full bg-[#ffc247] opacity-60 animate-ping" />
                      <div className="px-3 py-1.5 rounded-full bg-[#ffc247] text-[#412d00] font-extrabold text-xs shadow-xl flex items-center gap-1.5 border-2 border-white">
                        <Car className="w-3.5 h-3.5 text-[#412d00]" />
                        <span>Roda Taxi Base</span>
                      </div>
                    </div>
                  </AdvancedMarker>
                </GoogleMap>
              </APIProvider>

              {/* Floating Map Overlay Badge */}
              <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <div className="bg-[#121316]/95 backdrop-blur-md border border-[#ffc247]/40 px-3.5 py-1.5 rounded-xl shadow-lg flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
                  <span className="text-xs font-bold text-white font-outfit">
                    Roda Taxi • Passatge de Milans
                  </span>
                </div>
              </div>

              {/* Direct Link Overlay Pill */}
              <div className="absolute bottom-4 right-4 z-10">
                <a
                  href={RODA_TAXI_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#121316]/95 hover:bg-[#ffc247] text-white hover:text-[#412d00] border border-[#2a2b30] hover:border-[#ffc247] text-xs font-bold font-manrope shadow-lg transition-all"
                >
                  <Navigation2 className="w-3.5 h-3.5 text-[#ffc247] group-hover:text-[#412d00]" />
                  <span>{areasSection.howToGetThere || 'Com arribar (Google Maps)'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
