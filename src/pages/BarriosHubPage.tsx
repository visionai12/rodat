import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  ArrowRight,
  Phone,
  MessageCircle,
  Building2,
  Plane,
  Sparkles,
  ShieldCheck,
  Search,
} from 'lucide-react';
import { NEIGHBORHOODS } from '../data/seoPagesData';
import { Translations } from '../types';

interface BarriosHubPageProps {
  t: Translations;
  onNavigate: (page: string, target?: string) => void;
}

export const BarriosHubPage: React.FC<BarriosHubPageProps> = ({ t, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const neighborhoodsList = Object.values(NEIGHBORHOODS);
  const filteredNeighborhoods = neighborhoodsList.filter(
    (n) =>
      n.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.landmarks.some((l) => l.toLowerCase().includes(searchTerm.toLowerCase())) ||
      n.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Servicio de Taxi en Barcelona por Barrios - RodaTaxi',
    serviceType: 'Taxi Service',
    provider: {
      '@type': 'TaxiService',
      name: 'RodaTaxi Barcelona',
      telephone: '+34687718447',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Passatge de Milans',
        postalCode: '08907',
        addressLocality: "L'Hospitalet de Llobregat",
        addressRegion: 'Barcelona',
        addressCountry: 'ES',
      },
    },
    areaServed: neighborhoodsList.map((n) => ({
      '@type': 'AdministrativeArea',
      name: n.name,
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t.blogPage?.breadcrumbHome || 'Inici',
        item: 'https://rodataxi.es/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Taxi per Barris de Barcelona',
        item: 'https://rodataxi.es/barrios-barcelona',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6] pt-24 pb-20">
      {/* Schema.org markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-manrope text-[#8a8b94]"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#ffc247] transition-colors"
          >
            {t.blogPage?.breadcrumbHome || 'Inici'}
          </button>
          <span>/</span>
          <span className="text-[#ffc247] font-semibold">Barrios de Barcelona</span>
        </nav>

        {/* HERO SECTION */}
        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#1b1b1f] to-[#161619] border border-[#2a2b30] p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#ffc247]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffc247]/15 border border-[#ffc247]/30 text-[#ffc247] text-xs font-bold font-outfit uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#ffc247]" />
              <span>Cobertura Metropolitana 24 Horas</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-outfit tracking-tight leading-tight">
              Taxi en Barcelona por Barrios | RodaTaxi Recogida Inmediata
            </h1>

            <p className="text-base sm:text-lg text-[#d5c4ad] font-manrope leading-relaxed">
              Descubre nuestro servicio de taxi puerta a puerta por distritos y barrios de Barcelona y L'Hospitalet. Desde nuestra base centralizada garantizamos tiempos récord de llegada (3 a 10 minutos), conductores acreditados y traslados sin esperas al aeropuerto o a las estaciones de tren.
            </p>

            {/* Quick search input */}
            <div className="pt-2 max-w-md">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8a8b94] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Busca tu barrio (Eixample, Gràcia, Sants, Sagrada Família...)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#121316] border border-[#2a2b30] text-xs font-manrope text-white placeholder-[#8a8b94] focus:outline-none focus:border-[#ffc247]"
                />
              </div>
            </div>
          </div>
        </header>

        {/* NEIGHBORHOODS BENTO GRID */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
                Directorio por Zonas
              </span>
              <h2 className="text-2xl font-bold text-white font-outfit mt-0.5">
                Selecciona tu Zona o Distrito
              </h2>
            </div>
            <span className="text-xs text-[#8a8b94] font-manrope">
              Mostrando {filteredNeighborhoods.length} de {neighborhoodsList.length} zonas clave
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNeighborhoods.map((n) => (
              <article
                key={n.slug}
                className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/50 transition-all p-6 flex flex-col justify-between space-y-4 group shadow-lg"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#ffc247]/10 text-[#ffc247] text-xs font-bold font-outfit">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Espera: {n.waitTime}</span>
                    </span>
                    {n.slug === 'taxi-lhospitalet-barcelona' && (
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30">
                        Base HQ
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white font-outfit group-hover:text-[#ffc247] transition-colors">
                    {n.name}
                  </h3>

                  <p className="text-xs text-[#d5c4ad] font-manrope line-clamp-3 leading-relaxed">
                    {n.description}
                  </p>

                  <div className="pt-2 border-t border-[#25262c]">
                    <span className="text-[11px] font-bold text-[#8a8b94] uppercase tracking-wider block mb-1.5">
                      Puntos destacados:
                    </span>
                    <ul className="text-xs font-manrope text-[#d5c4ad] space-y-1">
                      {n.landmarks.slice(0, 3).map((lm, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ffc247]" />
                          <span className="truncate">{lm}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('barrio-detail', n.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffc247] group-hover:underline font-outfit"
                  >
                    <span>Ver cobertura y tarifas</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <a
                    href={`https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20en%20${encodeURIComponent(
                      n.name
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black transition-colors"
                    title={`Pedir taxi en ${n.name}`}
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* STRATEGIC ADVANTAGES */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Ventajas RodaTaxi
            </span>
            <h2 className="text-2xl font-bold text-white font-outfit">
              Por qué pedir tu taxi por WhatsApp en cualquier barrio
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#121316] border border-[#25262c] space-y-2">
              <Clock className="w-6 h-6 text-[#ffc247]" />
              <h4 className="text-sm font-bold text-white font-outfit">Sin esperas en la calle</h4>
              <p className="text-xs text-[#d5c4ad] font-manrope leading-relaxed">
                No necesitas salir a buscar un taxi libre con la mano levantada bajo el sol o la lluvia. Te avisa cuando está en tu puerta.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#121316] border border-[#25262c] space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#25D366]" />
              <h4 className="text-sm font-bold text-white font-outfit">Tarifa Oficial Regulada</h4>
              <p className="text-xs text-[#d5c4ad] font-manrope leading-relaxed">
                Sin sobrecostes por alta demanda de lluvia o ferias. Aplicamos el taxímetro oficial del AMB o precio cerrado.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#121316] border border-[#25262c] space-y-2">
              <Building2 className="w-6 h-6 text-[#ffc247]" />
              <h4 className="text-sm font-bold text-white font-outfit">Facturación para Empresas</h4>
              <p className="text-xs text-[#d5c4ad] font-manrope leading-relaxed">
                Ideal para oficinas del 22@, Eixample o Fira Gran Via. Tickets oficiales y facturación periódica con CIF.
              </p>
            </div>
          </div>
        </section>

        {/* QUICK LINK TO AIRPORT & TARIFFS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1b1b1f] to-[#121316] border border-[#2a2b30] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#ffc247]/15 flex items-center justify-center text-[#ffc247]">
                <Plane className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-outfit">
                ¿Vas al Aeropuerto de Barcelona?
              </h3>
              <p className="text-xs text-[#d5c4ad] font-manrope">
                Consulta nuestra guía especializada en traslados a Terminal 1 y Terminal 2 con seguimiento de vuelo y puntos de encuentro.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('aeropuerto')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#ffc247] hover:underline font-outfit"
            >
              <span>Ver página de traslados al Aeropuerto</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1b1b1f] to-[#121316] border border-[#2a2b30] flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/15 flex items-center justify-center text-[#25D366]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-outfit">
                Tarifas Oficiales AMB 2026
              </h3>
              <p className="text-xs text-[#d5c4ad] font-manrope">
                Conoce las tarifas T-1, T-2, T-3 y T-4, suplementos y comparativa frente a VTC para viajar con total tranquilidad.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tarifas')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#25D366] hover:underline font-outfit"
            >
              <span>Consultar Tarifas 2026</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
