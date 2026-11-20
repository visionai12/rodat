import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  ArrowRight,
  Plane,
  Train,
  Building,
  Briefcase,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  CheckCircle2,
  Share2,
  Navigation,
} from 'lucide-react';
import { NEIGHBORHOODS, NeighborhoodData } from '../data/seoPagesData';
import { Translations } from '../types';

interface BarrioDetailPageProps {
  t: Translations;
  neighborhoodSlug: string;
  onNavigate: (page: string, target?: string) => void;
}

export const BarrioDetailPage: React.FC<BarrioDetailPageProps> = ({
  t,
  neighborhoodSlug,
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Find the neighborhood data matching the slug or key
  const neighborhood: NeighborhoodData | undefined =
    Object.values(NEIGHBORHOODS).find((n) => n.slug === neighborhoodSlug) ||
    NEIGHBORHOODS[neighborhoodSlug] ||
    NEIGHBORHOODS.eixample;

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const otherNeighborhoods = Object.values(NEIGHBORHOODS).filter(
    (n) => n.slug !== neighborhood.slug
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: neighborhood.h1,
    serviceType: 'Taxi Service',
    description: neighborhood.metaDescription,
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
    areaServed: {
      '@type': 'AdministrativeArea',
      name: `${neighborhood.name}, Barcelona`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Servicios de Taxi en ${neighborhood.name}`,
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `Traslado Aeropuerto El Prat desde ${neighborhood.name}`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `Taxi Estació de Sants AVE desde ${neighborhood.name}`,
          },
        },
      ],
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
        name: 'Taxi per Barris de Barcelona',
        item: 'https://rodataxi.es/barrios-barcelona',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `Taxi en ${neighborhood.name}`,
        item: `https://rodataxi.es/${neighborhood.slug}`,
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

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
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
          <button
            type="button"
            onClick={() => onNavigate('barrios')}
            className="hover:text-[#ffc247] transition-colors"
          >
            Barrios
          </button>
          <span>/</span>
          <span className="text-[#ffc247] font-semibold">{neighborhood.name}</span>
        </nav>

        {/* HEADER / HERO SECTION */}
        <header className="rounded-3xl bg-gradient-to-b from-[#1b1b1f] to-[#161619] border border-[#2a2b30] p-6 sm:p-10 lg:p-12 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/15 border border-[#ffc247]/30 text-[#ffc247] text-xs font-bold font-outfit uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#ffc247]" />
              <span>Distrito {neighborhood.name} • Barcelona 24h</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] text-xs font-bold font-outfit">
              <Clock className="w-3.5 h-3.5" />
              <span>Tiempo medio de recogida: {neighborhood.waitTime}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-outfit tracking-tight leading-tight">
            {neighborhood.h1}
          </h1>

          {/* Prompt-mandated opening line */}
          <div className="p-4 rounded-2xl bg-[#121316] border border-[#25262c] text-sm sm:text-base font-semibold text-[#ffc247] font-manrope flex items-center gap-3">
            <Navigation className="w-5 h-5 text-[#ffc247] shrink-0" />
            <span>
              Taxi en {neighborhood.name} · Recogida inmediata desde L'Hospitalet
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#d5c4ad] font-manrope leading-relaxed">
            {neighborhood.description}
          </p>

          {/* Quick CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              id="barrio-whatsapp-btn"
              href={`https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20en%20${encodeURIComponent(
                neighborhood.name
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-extrabold text-xs sm:text-sm tracking-wide transition-all shadow-md shadow-[#25D366]/20 active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-black text-black" />
              <span>Pedir Taxi por WhatsApp</span>
            </a>

            <a
              id="barrio-phone-btn"
              href="tel:+34687718447"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#ffc247] hover:bg-[#e0a838] text-[#412d00] font-outfit font-bold text-xs sm:text-sm tracking-wide transition-all active:scale-95"
            >
              <Phone className="w-4 h-4 fill-[#412d00]" />
              <span>Llamar: +34 687 71 84 47</span>
            </a>
          </div>
        </header>

        {/* SERVICE HIGHLIGHTS (2-3 SECTIONS) */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-1">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Ventajas en {neighborhood.name}
            </span>
            <h2 className="text-2xl font-bold text-white font-outfit">
              Servicio de Confianza en tu Zona
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {neighborhood.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] space-y-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#ffc247]/15 border border-[#ffc247]/30 flex items-center justify-center text-[#ffc247]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-outfit">{feat.title}</h3>
                <p className="text-xs text-[#d5c4ad] font-manrope leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* KEY SERVICES AVAILABLE IN AREA */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Gama de Trayectos
            </span>
            <h2 className="text-2xl font-bold text-white font-outfit">
              Servicios Clave Disponibles en {neighborhood.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-[#121316] border border-[#25262c] space-y-2">
              <Plane className="w-5 h-5 text-[#ffc247]" />
              <h4 className="text-sm font-bold text-white font-outfit">Airport Transfers</h4>
              <p className="text-xs text-[#8a8b94] font-manrope">
                Lanzadera directa a T1 y T2 de El Prat con seguimiento de vuelos y tarifa oficial.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#121316] border border-[#25262c] space-y-2">
              <Train className="w-5 h-5 text-[#25D366]" />
              <h4 className="text-sm font-bold text-white font-outfit">Estaciones de Tren</h4>
              <p className="text-xs text-[#8a8b94] font-manrope">
                Conexión puntual con Barcelona Sants (AVE), Estació de França y Passeig de Gràcia.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#121316] border border-[#25262c] space-y-2">
              <Building className="w-5 h-5 text-[#ffc247]" />
              <h4 className="text-sm font-bold text-white font-outfit">Recogidas en Hoteles</h4>
              <p className="text-xs text-[#8a8b94] font-manrope">
                Puntualidad en recepciones de hoteles, apartamentos turísticos y domicilios particulares.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#121316] border border-[#25262c] space-y-2">
              <Briefcase className="w-5 h-5 text-[#25D366]" />
              <h4 className="text-sm font-bold text-white font-outfit">Transporte Corporativo</h4>
              <p className="text-xs text-[#8a8b94] font-manrope">
                Facturación con CIF para empresas, traslados entre sedes y eventos de negocios.
              </p>
            </div>
          </div>
        </section>

        {/* LANDMARKS & COVERAGE AREA */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Landmarks Box */}
          <div className="p-6 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#ffc247]" />
              <h3 className="text-lg font-bold text-white font-outfit">
                Puntos de Interés y Referencias
              </h3>
            </div>
            <p className="text-xs text-[#d5c4ad] font-manrope">
              Lugares emblemáticos donde realizamos recogidas y entregas con la máxima rapidez:
            </p>
            <ul className="space-y-2 text-xs font-manrope text-white">
              {neighborhood.landmarks.map((lm, i) => (
                <li key={i} className="flex items-center gap-2 p-2 rounded-xl bg-[#121316]">
                  <span className="w-2 h-2 rounded-full bg-[#ffc247]" />
                  <span>{lm}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Streets & Nearby Districts */}
          <div className="p-6 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] space-y-4">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-[#25D366]" />
              <h3 className="text-lg font-bold text-white font-outfit">
                Calles Principales y Zonas Próximas
              </h3>
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#8a8b94] uppercase tracking-wider block mb-2">
                Ejes de circulación:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {neighborhood.keyStreets.map((street, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-[#121316] text-xs font-manrope text-[#d5c4ad] border border-[#25262c]"
                  >
                    {street}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2 border-t border-[#25262c]">
              <span className="text-[11px] font-bold text-[#8a8b94] uppercase tracking-wider block mb-2">
                Distritos colindantes con cobertura directa:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {neighborhood.nearbyDistricts.map((d, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-[#25262c] text-xs font-manrope text-[#ffc247]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="space-y-4">
          <div className="max-w-xl space-y-1">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Preguntas Frecuentes
            </span>
            <h2 className="text-2xl font-bold text-white font-outfit">
              Dudas sobre el Taxi en {neighborhood.name}
            </h2>
          </div>

          <div className="space-y-3">
            {neighborhood.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-4 flex items-center justify-between gap-4 font-outfit font-bold text-sm text-white hover:text-[#ffc247] transition-colors"
                >
                  <span>{faq.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#ffc247] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8a8b94] shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-[#d5c4ad] font-manrope leading-relaxed border-t border-[#25262c] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* OTHER NEIGHBORHOODS NAVIGATOR */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-white font-outfit">
                Explora otros barrios de Barcelona
              </h3>
              <p className="text-xs text-[#8a8b94] font-manrope">
                Reserva taxi oficial con respuesta rápida e inmediata en toda el área metropolitana:
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('barrios')}
              className="text-xs font-bold text-[#ffc247] hover:underline font-outfit"
            >
              Ver índice completo
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
            {otherNeighborhoods.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onNavigate('barrio-detail', other.slug)}
                className="p-3 rounded-2xl bg-[#121316] hover:bg-[#25262c] border border-[#25262c] text-left transition-all group"
              >
                <span className="text-xs font-bold text-white font-outfit group-hover:text-[#ffc247] block truncate">
                  {other.name}
                </span>
                <span className="text-[11px] text-[#8a8b94] font-manrope block mt-0.5">
                  {other.waitTime}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* BOTTOM CALL TO ACTION */}
        <div className="rounded-3xl bg-gradient-to-r from-[#ffc247]/20 via-[#1b1b1f] to-[#25D366]/20 border border-[#ffc247]/30 p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white font-outfit">
            ¿Estás en {neighborhood.name} y necesitas moverte ya?
          </h3>
          <p className="text-sm text-[#d5c4ad] font-manrope max-w-xl mx-auto">
            Envíanos tu ubicación exacta por WhatsApp y te enviamos el taxi más próximo a tu puerta.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={`https://wa.me/34687718447?text=Hola%20RodaTaxi,%20quiero%20pedir%20un%20taxi%20en%20${encodeURIComponent(
                neighborhood.name
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#25D366] text-black font-outfit font-extrabold text-sm hover:bg-[#20ba59] transition-all shadow-md shadow-[#25D366]/20"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>Pedir taxi en {neighborhood.name}</span>
            </a>
            <a
              href="tel:+34687718447"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#ffc247] text-[#412d00] font-outfit font-bold text-sm hover:bg-[#e0a838] transition-all"
            >
              <Phone className="w-4 h-4 fill-[#412d00]" />
              <span>+34 687 71 84 47</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
