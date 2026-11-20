import React, { useState } from 'react';
import {
  Plane,
  Clock,
  ShieldCheck,
  Luggage,
  MapPin,
  Phone,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Car,
  BadgeCheck,
  Calendar,
} from 'lucide-react';
import { AIRPORT_SEO_DATA, NEIGHBORHOODS } from '../data/seoPagesData';
import { Translations } from '../types';

interface AirportSeoPageProps {
  t: Translations;
  onNavigate: (page: string, target?: string) => void;
}

export const AirportSeoPage: React.FC<AirportSeoPageProps> = ({ t, onNavigate }) => {
  const [selectedTerminal, setSelectedTerminal] = useState<'t1' | 't2'>('t1');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Traslado Taxi Aeroport Barcelona T1 i T2 - RodaTaxi',
    serviceType: 'Airport Transfer',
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
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 41.3560148,
        longitude: 2.1028471,
      },
      url: 'https://rodataxi.es/aeropuerto-barcelona-t1-t2',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Aeropuerto Josep Tarradellas Barcelona-El Prat T1 T2',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Barcelona',
      },
      {
        '@type': 'AdministrativeArea',
        name: "L'Hospitalet de Llobregat",
      },
    ],
    availableLanguage: ['es', 'ca', 'en'],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: '23.00',
      description: 'Tarifa oficial mínima regulada AMB con recogida en el aeropuerto',
    },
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
        name: 'Taxi Aeroport Barcelona T1 i T2',
        item: 'https://rodataxi.es/aeropuerto-barcelona-t1-t2',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6] pt-24 pb-20">
      {/* Schema.org Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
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
          <span className="text-[#ffc247] font-semibold">Aeropuerto Barcelona T1 & T2</span>
        </nav>

        {/* HERO SECTION */}
        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#1b1b1f] to-[#161619] border border-[#2a2b30] p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-[#ffc247]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-[#25D366]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffc247]/15 border border-[#ffc247]/30 text-[#ffc247] text-xs font-bold font-outfit uppercase tracking-wider">
              <Plane className="w-3.5 h-3.5 text-[#ffc247]" />
              <span>Servicio Oficial 24/7 • Base a 10 min del Prat</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-outfit tracking-tight leading-tight">
              Taxi Aeroport Barcelona | Traslado T1 & T2 El Prat 24 Horas
            </h1>

            <p className="text-base sm:text-lg text-[#d5c4ad] font-manrope leading-relaxed">
              Reserva tu taxi al o desde el <strong>Aeropuerto Josep Tarradellas Barcelona-El Prat (BCN)</strong> con
              seguimiento de vuelo en tiempo real, recogida puntual puerta a puerta y tarifa oficial AMB o precio pactado de antemano. Sin esperas, sin sorpresas.
            </p>

            {/* Quick Hero Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {AIRPORT_SEO_DATA.heroHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#121316]/80 border border-[#2a2b30] flex flex-col justify-between"
                >
                  <span className="text-xs font-bold text-white font-outfit block">
                    {item.title}
                  </span>
                  <span className="text-[11px] text-[#8a8b94] font-manrope mt-1 block">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
              <a
                id="hero-airport-whatsapp"
                href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20quiero%20reservar%20un%20taxi%20para%20el%20Aeropuerto%20de%20Barcelona%20(T1/T2)"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-extrabold text-sm tracking-wide transition-all shadow-lg shadow-[#25D366]/20 active:scale-95"
              >
                <MessageCircle className="w-5 h-5 fill-black text-black" />
                <span>Reservar por WhatsApp</span>
              </a>

              <a
                id="hero-airport-call"
                href="tel:+34687718447"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#ffc247] hover:bg-[#e0a838] text-[#412d00] font-outfit font-bold text-sm tracking-wide transition-all shadow-md active:scale-95"
              >
                <Phone className="w-4 h-4 fill-[#412d00]" />
                <span>Llamar Ahora +34 687 71 84 47</span>
              </a>
            </div>
          </div>
        </header>

        {/* TERMINAL 1 VS TERMINAL 2 MEETING POINT SELECTOR */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#ffc247] font-outfit uppercase tracking-wider block">
                Punto de Encuentro Oficial
              </span>
              <h2 className="text-2xl font-bold text-white font-outfit mt-1">
                ¿Dónde te espera tu conductor en El Prat?
              </h2>
            </div>

            {/* Terminal Switcher Buttons */}
            <div className="inline-flex p-1 rounded-2xl bg-[#121316] border border-[#2a2b30] self-start md:self-auto">
              <button
                type="button"
                onClick={() => setSelectedTerminal('t1')}
                className={`px-5 py-2.5 rounded-xl font-outfit text-xs font-bold transition-all ${
                  selectedTerminal === 't1'
                    ? 'bg-[#ffc247] text-[#412d00] shadow-md'
                    : 'text-[#d5c4ad] hover:text-white'
                }`}
              >
                Terminal 1 (T1)
              </button>
              <button
                type="button"
                onClick={() => setSelectedTerminal('t2')}
                className={`px-5 py-2.5 rounded-xl font-outfit text-xs font-bold transition-all ${
                  selectedTerminal === 't2'
                    ? 'bg-[#ffc247] text-[#412d00] shadow-md'
                    : 'text-[#d5c4ad] hover:text-white'
                }`}
              >
                Terminal 2 (T2 A/B/C)
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#121316] border border-[#25262c] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#25D366] font-outfit">
                <BadgeCheck className="w-4 h-4" />
                <span>
                  {selectedTerminal === 't1'
                    ? 'Punto de Encuentro Terminal 1'
                    : 'Punto de Encuentro Terminal 2 (Vuelos low-cost & chárter)'}
                </span>
              </div>
              <p className="text-sm font-manrope text-[#d5c4ad] leading-relaxed">
                {selectedTerminal === 't1' ? (
                  <>
                    Al cruzar la salida de recogida de equipajes en la <strong>Planta 0 (Llegadas)</strong>, dirígete hacia el vestíbulo principal. Tu conductor de RodaTaxi te esperará debidamente acreditado y en comunicación directa por WhatsApp para coordinar tu subida al taxi en segundos.
                  </>
                ) : (
                  <>
                    En la Terminal 2, el punto de reunión emblemático se encuentra frente al <strong>Mural de Joan Miró en la T2B</strong> o en el acceso directo de llegadas de la T2A / T2C. Te enviamos la matrícula exacta de antemano para una localización inmediata.
                  </>
                )}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-manrope text-[#8a8b94] pt-1">
                <span className="flex items-center gap-1 text-white">
                  <Clock className="w-3.5 h-3.5 text-[#ffc247]" />
                  Espera de cortesía sin recargo
                </span>
                <span className="flex items-center gap-1 text-white">
                  <Luggage className="w-3.5 h-3.5 text-[#ffc247]" />
                  Ayuda completa con el equipaje
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center bg-[#1b1b1f] p-4 rounded-xl border border-[#2a2b30] space-y-2 text-center">
              <span className="text-xs text-[#8a8b94] font-manrope">
                ¿Aterrizas en los próximos minutos?
              </span>
              <a
                href={`https://wa.me/34687718447?text=Hola,%20acabo%20de%20aterrizar%20en%20la%20Terminal%20${selectedTerminal.toUpperCase()}%20del%20Aeropuerto%20de%20Barcelona`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] text-black font-outfit font-bold text-xs hover:bg-[#20ba59] transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-black" />
                <span>Avisar a mi taxista</span>
              </a>
            </div>
          </div>
        </section>

        {/* 4 SERVICE HIGHLIGHTS */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Garantía de Servicio
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              Por qué viajar con RodaTaxi al Aeropuerto
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AIRPORT_SEO_DATA.servicesHighlights.map((serv, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/40 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#ffc247]/15 border border-[#ffc247]/30 flex items-center justify-center text-[#ffc247]">
                  {idx === 0 && <Plane className="w-5 h-5" />}
                  {idx === 1 && <MapPin className="w-5 h-5" />}
                  {idx === 2 && <Luggage className="w-5 h-5" />}
                  {idx === 3 && <ShieldCheck className="w-5 h-5" />}
                </div>
                <h3 className="text-lg font-bold text-white font-outfit">{serv.title}</h3>
                <p className="text-xs sm:text-sm text-[#d5c4ad] font-manrope leading-relaxed">
                  {serv.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ESTIMATED TRANSIT TIMES & PRICING TABLE */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
                Tarifas de Referencia
              </span>
              <h2 className="text-2xl font-bold text-white font-outfit mt-1">
                Tiempos y Precios Estimados desde el Aeropuerto
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tarifas')}
              className="inline-flex items-center gap-1.5 text-xs text-[#ffc247] hover:underline font-bold font-manrope"
            >
              <span>Ver todas las tarifas AMB 2026</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-manrope">
              <thead className="bg-[#121316] text-[#ffc247] uppercase font-outfit text-[11px] tracking-wider border-b border-[#2a2b30]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Destino Principal</th>
                  <th className="py-3 px-4">Tiempo Estimado</th>
                  <th className="py-3 px-4">Precio Estimado (Diurno)</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c]">
                {AIRPORT_SEO_DATA.routesEstimate.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#121316]/60 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">{item.destination}</td>
                    <td className="py-3.5 px-4 text-[#d5c4ad]">{item.time}</td>
                    <td className="py-3.5 px-4 font-bold text-[#25D366]">{item.price}</td>
                    <td className="py-3.5 px-4 text-right">
                      <a
                        href={`https://wa.me/34687718447?text=Hola,%20quiero%20reservar%20un%20taxi%20desde%20el%20Aeropuerto%20hasta%20${encodeURIComponent(
                          item.destination
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#ffc247]/15 hover:bg-[#ffc247] text-[#ffc247] hover:text-[#412d00] font-bold text-xs transition-colors"
                      >
                        <span>Pedir</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-[#8a8b94] font-manrope italic">
            * Importes orientativos bajo condiciones normales de tráfico. Incluyen el suplemento reglamentario de entrada/salida del Aeropuerto decretado por el AMB (4,60 €). Posibilidad de precio cerrado concertado antes de iniciar el servicio.
          </p>
        </section>

        {/* CROSS-LINKING TO BARRIOS */}
        <section className="rounded-3xl bg-gradient-to-r from-[#1b1b1f] to-[#161619] border border-[#2a2b30] p-6 sm:p-8 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
                Cobertura Metropolitana
              </span>
              <h3 className="text-xl font-bold text-white font-outfit mt-1">
                Conectamos el Aeropuerto con todos los barrios de Barcelona
              </h3>
              <p className="text-xs text-[#d5c4ad] font-manrope mt-1">
                Descubre tiempos de llegada y puntos de recogida en tu zona habitual:
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('barrios')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25262c] hover:bg-[#ffc247] text-[#ffc247] hover:text-[#412d00] font-outfit font-bold text-xs transition-colors"
            >
              <span>Ver todos los barrios</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {Object.values(NEIGHBORHOODS).map((n) => (
              <button
                key={n.slug}
                type="button"
                onClick={() => onNavigate('barrio-detail', n.slug)}
                className="px-3.5 py-1.5 rounded-xl bg-[#121316] hover:bg-[#25262c] border border-[#2a2b30] text-xs font-manrope text-[#d5c4ad] hover:text-white transition-all flex items-center gap-1.5"
              >
                <MapPin className="w-3 h-3 text-[#ffc247]" />
                <span>Taxi {n.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Preguntas Frecuentes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              Dudas sobre el Taxi en el Aeropuerto de Barcelona
            </h2>
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            {AIRPORT_SEO_DATA.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-outfit font-bold text-sm sm:text-base text-white hover:text-[#ffc247] transition-colors"
                >
                  <span>{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#ffc247] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8a8b94] shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#d5c4ad] font-manrope leading-relaxed border-t border-[#25262c] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CONVERSION STRIP */}
        <div className="rounded-3xl bg-gradient-to-r from-[#ffc247]/20 via-[#1b1b1f] to-[#25D366]/20 border border-[#ffc247]/30 p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white font-outfit">
            ¿Necesitas un taxi en el Aeropuerto del Prat ahora mismo?
          </h3>
          <p className="text-sm text-[#d5c4ad] font-manrope max-w-xl mx-auto">
            Escríbenos tu terminal y número de vuelo por WhatsApp. Conductor asignado al instante sin colas.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20en%20el%20Aeropuerto%20de%20Barcelona"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] text-black font-outfit font-extrabold text-sm hover:bg-[#20ba59] transition-all shadow-lg shadow-[#25D366]/20"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>Pedir por WhatsApp</span>
            </a>
            <a
              href="tel:+34687718447"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#ffc247] text-[#412d00] font-outfit font-bold text-sm hover:bg-[#e0a838] transition-all"
            >
              <Phone className="w-4 h-4 fill-[#412d00]" />
              <span>Llamar: +34 687 71 84 47</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
