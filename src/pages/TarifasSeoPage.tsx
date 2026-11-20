import React, { useState } from 'react';
import {
  Coins,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Phone,
  MessageCircle,
  Clock,
  ArrowRight,
  Sparkles,
  Star,
  ChevronDown,
  ChevronUp,
  FileText,
  BadgePercent,
  Check,
  Plane,
  Building,
} from 'lucide-react';
import { PRICING_SEO_DATA, NEIGHBORHOODS } from '../data/seoPagesData';
import { Translations } from '../types';

interface TarifasSeoPageProps {
  t: Translations;
  onNavigate: (page: string, target?: string) => void;
}

export const TarifasSeoPage: React.FC<TarifasSeoPageProps> = ({ t, onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: PRICING_SEO_DATA.h1,
    description: PRICING_SEO_DATA.metaDescription,
    url: 'https://rodataxi.es/tarifas-taxi-barcelona-2026',
    mainEntity: {
      '@type': 'TaxiService',
      name: 'RodaTaxi Barcelona',
      telephone: '+34687718447',
      priceRange: '€€',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Tarifas Oficiales Taxi AMB 2026',
        itemListElement: PRICING_SEO_DATA.ambTariffs.map((tariff) => ({
          '@type': 'Offer',
          name: tariff.name,
          description: tariff.description,
          price: tariff.startPrice,
          priceCurrency: 'EUR',
        })),
      },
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
        name: 'Tarifes Taxi Barcelona 2026',
        item: 'https://rodataxi.es/tarifas-taxi-barcelona-2026',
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
          <span className="text-[#ffc247] font-semibold">Tarifas Taxi Barcelona 2026</span>
        </nav>

        {/* HERO SECTION */}
        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#1b1b1f] to-[#161619] border border-[#2a2b30] p-6 sm:p-10 lg:p-14 shadow-2xl space-y-6">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#ffc247]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffc247]/15 border border-[#ffc247]/30 text-[#ffc247] text-xs font-bold font-outfit uppercase tracking-wider">
              <Coins className="w-3.5 h-3.5 text-[#ffc247]" />
              <span>Precios Oficiales AMB 2026 • Sin Sorpresas</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-outfit tracking-tight leading-tight">
              Tarifas Taxi Barcelona 2026 | Precio Oficial AMB + Transparente
            </h1>

            {/* Opening mandate: Price transparency = builds trust */}
            <p className="text-base sm:text-lg text-[#d5c4ad] font-manrope leading-relaxed">
              En RodaTaxi creemos firmemente que la <strong>transparencia en el precio genera confianza</strong>. Trabajamos exclusivamente con el <strong>taxímetro oficial auditado por el Institut Metropolità del Taxi (AMB)</strong> o con <strong>tarifa pactada de antemano</strong> por WhatsApp para que sepas exactamente lo que vas a pagar antes de subirte al vehículo.
            </p>

            {/* Trust Badges Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#121316] border border-[#25262c] text-xs font-manrope text-white">
                <ShieldCheck className="w-4 h-4 text-[#25D366]" />
                <span>Normativa Oficial AMB</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#121316] border border-[#25262c] text-xs font-manrope text-white">
                <Star className="w-4 h-4 text-[#ffc247] fill-[#ffc247]" />
                <span className="font-bold">4.9 / 5</span>
                <span className="text-[#8a8b94]">(+340 opiniones verificadas)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#121316] border border-[#25262c] text-xs font-manrope text-white">
                <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
                <span>Pago con Tarjeta, Bizum y Efectivo</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              <a
                id="tarifas-whatsapp-cta"
                href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20deseo%20consultar%20el%20precio%20de%20un%20traslado"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-extrabold text-sm tracking-wide transition-all shadow-lg shadow-[#25D366]/20 active:scale-95"
              >
                <MessageCircle className="w-5 h-5 fill-black text-black" />
                <span>Calcular Precio por WhatsApp</span>
              </a>

              <a
                id="tarifas-call-cta"
                href="tel:+34687718447"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#ffc247] hover:bg-[#e0a838] text-[#412d00] font-outfit font-bold text-sm tracking-wide transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 fill-[#412d00]" />
                <span>Llamar: +34 687 71 84 47</span>
              </a>
            </div>
          </div>
        </header>

        {/* 1. OFFICIAL AMB TARIFFS (2026) */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Regulación Pública
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-outfit">
              Tarifas Oficiales AMB 2026 (Àrea Metropolitana de Barcelona)
            </h2>
            <p className="text-xs sm:text-sm text-[#d5c4ad] font-manrope">
              Tarifas autorizadas y precintadas por la Generalitat de Catalunya y el IMT para todo el servicio metropolitano:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRICING_SEO_DATA.ambTariffs.map((tariff, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#121316] border border-[#25262c] space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white font-outfit">{tariff.name}</h3>
                    <span className="text-xs font-bold text-[#ffc247] px-2.5 py-0.5 rounded-full bg-[#ffc247]/10">
                      AMB 2026
                    </span>
                  </div>
                  <p className="text-xs text-[#8a8b94] font-manrope">{tariff.hours}</p>
                  <p className="text-xs text-[#d5c4ad] font-manrope leading-relaxed">
                    {tariff.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#25262c] text-center">
                  <div className="p-2 rounded-xl bg-[#1b1b1f]">
                    <span className="text-[10px] text-[#8a8b94] block uppercase font-outfit">
                      Bajada Bandera
                    </span>
                    <span className="text-sm font-bold text-white font-outfit mt-0.5 block">
                      {tariff.startPrice}
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#1b1b1f]">
                    <span className="text-[10px] text-[#8a8b94] block uppercase font-outfit">
                      Precio / Km
                    </span>
                    <span className="text-sm font-bold text-[#25D366] font-outfit mt-0.5 block">
                      {tariff.kmPrice}
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#1b1b1f]">
                    <span className="text-[10px] text-[#8a8b94] block uppercase font-outfit">
                      Hora Espera
                    </span>
                    <span className="text-sm font-bold text-white font-outfit mt-0.5 block">
                      {tariff.hourWait}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Official Supplements Table */}
          <div className="pt-4 space-y-3">
            <h3 className="text-lg font-bold text-white font-outfit">
              Suplementos Oficiales Autorizados por el AMB
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PRICING_SEO_DATA.supplements.map((sup, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#121316] border border-[#25262c] flex items-center justify-between gap-3"
                >
                  <span className="text-xs font-manrope text-[#d5c4ad]">{sup.concept}</span>
                  <span className="text-xs font-bold text-[#ffc247] font-outfit shrink-0">
                    {sup.fee}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#8a8b94] font-manrope italic">
              * Nota: Los suplementos de estación y aeropuerto nunca son acumulativos entre sí en un mismo trayecto directo. No se cobra suplemento por maletas normales de viaje ni por perros guía.
            </p>
          </div>
        </section>

        {/* 2. FIXED PRICE EXAMPLES (POPULAR ROUTES) */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
                Ejemplos Reales
              </span>
              <h2 className="text-2xl font-bold text-white font-outfit mt-1">
                Rutas Populares con Precio Orientativo Cerrado
              </h2>
              <p className="text-xs text-[#d5c4ad] font-manrope mt-0.5">
                Pactada de antemano por WhatsApp o taxímetro oficial, sin tarifas dinámicas por lluvia o eventos:
              </p>
            </div>
            <a
              href="https://wa.me/34687718447?text=Hola,%20quisiera%20pedir%20precio%20cerrado%20para%20un%20trayecto"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-black font-bold text-xs font-outfit hover:bg-[#20ba59] transition-all self-start sm:self-auto shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-black" />
              <span>Pactar mi trayecto</span>
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-manrope">
              <thead className="bg-[#121316] text-[#ffc247] uppercase font-outfit text-[11px] tracking-wider border-b border-[#2a2b30]">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Ruta Habitual</th>
                  <th className="py-3 px-4">Tiempo Estimado</th>
                  <th className="py-3 px-4">Rango Estimado (Diurno)</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">Reservar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c]">
                {PRICING_SEO_DATA.popularRoutes.map((route, idx) => (
                  <tr key={idx} className="hover:bg-[#121316]/60 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">{route.route}</td>
                    <td className="py-3.5 px-4 text-[#d5c4ad]">{route.estTime}</td>
                    <td className="py-3.5 px-4 font-bold text-[#25D366]">{route.range}</td>
                    <td className="py-3.5 px-4 text-right">
                      <a
                        href={`https://wa.me/34687718447?text=Hola%20RodaTaxi,%20me%20interesa%20la%20tarifa%20para%20${encodeURIComponent(
                          route.route
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#ffc247] hover:underline"
                      >
                        <span>Consultar</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. TAXI VS VTC COMPARISON TABLE */}
        <section className="rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl space-y-1">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Comparativa de Valor
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-outfit">
              Taxi Oficial RodaTaxi vs Uber / Cabify (VTC)
            </h2>
            <p className="text-xs sm:text-sm text-[#d5c4ad] font-manrope">
              Por qué el taxi oficial ofrece mayor seguridad, mejor precio en horas punta y mayor rapidez de desplazamiento:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-manrope">
              <thead className="bg-[#121316] text-white uppercase font-outfit text-[11px] tracking-wider border-b border-[#2a2b30]">
                <tr>
                  <th className="py-3.5 px-4 rounded-l-xl w-1/3">Aspecto</th>
                  <th className="py-3.5 px-4 w-1/3 text-[#ffc247] bg-[#ffc247]/10 font-extrabold">
                    RodaTaxi (Taxi Oficial)
                  </th>
                  <th className="py-3.5 px-4 rounded-r-xl w-1/3 text-[#8a8b94]">
                    Uber / Cabify (VTC)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c]">
                {PRICING_SEO_DATA.vtcComparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#121316]/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-white">{row.feature}</td>
                    <td className="py-3.5 px-4 text-[#25D366] font-semibold bg-[#ffc247]/5">
                      <div className="flex items-start gap-1.5">
                        <Check className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                        <span>{row.rodataxi}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[#8a8b94]">
                      <div className="flex items-start gap-1.5">
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{row.vtc}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. HOW TO GET A QUOTE (3 SIMPLE STEPS) */}
        <section className="rounded-3xl bg-gradient-to-b from-[#1b1b1f] to-[#121316] border border-[#2a2b30] p-6 sm:p-10 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Pide Presupuesto Inmediato
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
              Cómo Obtener tu Tarifa Cerrada en 30 Segundos
            </h2>
            <p className="text-xs sm:text-sm text-[#d5c4ad] font-manrope">
              Sin registros en aplicaciones complejas ni necesidad de facilitar datos bancarios:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {PRICING_SEO_DATA.quoteSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#1b1b1f] border border-[#25262c] text-center space-y-3 relative"
              >
                <div className="w-10 h-10 rounded-full bg-[#ffc247] text-[#412d00] font-extrabold font-outfit flex items-center justify-center mx-auto text-base">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-white font-outfit">{step.title}</h3>
                <p className="text-xs text-[#d5c4ad] font-manrope leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <a
              href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20quiero%20conocer%20la%20tarifa%20para%20un%20traslado:%20[Indica%20Origen]%20a%20[Indica%20Destino]"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-extrabold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-black text-black" />
              <span>WhatsApp: Origen + Destino = Precio Inmediato</span>
            </a>
          </div>
        </section>

        {/* 5. FAQ SECTION */}
        <section className="space-y-4">
          <div className="max-w-xl space-y-1">
            <span className="text-xs font-bold text-[#ffc247] uppercase tracking-wider font-outfit">
              Resolución de Dudas
            </span>
            <h2 className="text-2xl font-bold text-white font-outfit">
              Preguntas Frecuentes sobre Tarifas y Pagos
            </h2>
          </div>

          <div className="space-y-3">
            {PRICING_SEO_DATA.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] overflow-hidden"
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

        {/* CROSS-LINKING BAR TO AIRPORT & NEIGHBORHOODS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('aeropuerto')}
            className="p-5 rounded-2xl bg-[#1b1b1f] hover:bg-[#25262c] border border-[#2a2b30] text-left transition-all flex items-center justify-between group"
          >
            <div>
              <span className="text-[11px] text-[#ffc247] font-bold uppercase tracking-wider font-outfit block">
                Traslados Especiales
              </span>
              <span className="text-sm font-bold text-white font-outfit block mt-0.5">
                Taxi Aeroport Barcelona T1 T2
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#ffc247] group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('barrios')}
            className="p-5 rounded-2xl bg-[#1b1b1f] hover:bg-[#25262c] border border-[#2a2b30] text-left transition-all flex items-center justify-between group"
          >
            <div>
              <span className="text-[11px] text-[#25D366] font-bold uppercase tracking-wider font-outfit block">
                Directorio Local
              </span>
              <span className="text-sm font-bold text-white font-outfit block mt-0.5">
                Tiempos de Recogida por Barrios
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#25D366] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
