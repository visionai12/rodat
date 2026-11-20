import React, { useState } from 'react';
import {
  Palmtree,
  Clock,
  MapPin,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  Phone,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Plane,
  Sparkles,
  ArrowRight,
  Sun,
  Waves,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiCastelldefelsGavaProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiCastelldefelsGava: React.FC<ArticleTaxiCastelldefelsGavaProps> = ({
  onNavigate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleLinkClick = (e: React.MouseEvent, page: string, target?: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, target);
    }
  };

  const faqs = [
    {
      q: '¿Cuánto cuesta un taxi desde Castelldefels, Gavà o Viladecans al Aeropuerto El Prat?',
      a: 'Al ser municipios colindantes directos con el aeropuerto, el trayecto es sumamente rápido y económico: desde Viladecans ronda los 18€ - 23€ (8-10 min), desde Gavà entre 22€ y 26€ (10-12 min) y desde Castelldefels Playa / Centro entre 24€ y 30€ (12-15 min), con el suplemento de aeropuerto incluido.',
    },
    {
      q: '¿Cuánto cuesta un taxi de Barcelona a Castelldefels o Gavà Mar?',
      a: 'El precio medio de un taxi de Barcelona a Castelldefels pueblo o playa suele situarse entre 38€ y 48€ en tarifa diurna (T-1) o 44€ - 54€ en tarifa nocturna/fin de semana (T-2) circulando por la autovía C-31 o C-32.',
    },
    {
      q: '¿Tienen taxis con espacio para tablas de surf, maletas grandes o familias en Castelldefels?',
      a: 'Sí. Disponemos de vehículos monovolumen de 6, 7 y 8 plazas y maleteros XL ideales para amantes del surf, kitesurf en la playa de Castelldefels y familias que viajan con abundante equipaje.',
    },
    {
      q: '¿Hacen recogidas en el centro comercial Viladecans The Style Outlets?',
      a: 'Por supuesto. Atendemos recogidas frecuentes en Viladecans The Style Outlets y en el Parque de Negocios de Viladecans, con traslado directo a hoteles del centro de Barcelona o terminales de crucero.',
    },
    {
      q: '¿Cómo solicitar un taxi en urbanizaciones residenciales como Bellamar, Montemar o Poal?',
      a: 'Basta con enviar la ubicación exacta por WhatsApp al +34 687 71 84 47. Nuestro taxista acudirá directamente a tu puerta residencial sin complicaciones de acceso.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          La franja costera del Baix Llobregat, integrada por <strong>Castelldefels</strong>, <strong>Gavà</strong> y <strong>Viladecans</strong>, combina kilométricas playas mediterráneas, exclusivas zonas residenciales (<em>Gavà Mar, Bellamar, Montemar</em>), colegios internacionales y destacados centros comerciales como <em>Viladecans The Style Outlets</em> o <em>Barnasud</em>. Su estratégica ubicación a apenas 10 minutos del Aeropuerto Josep Tarradellas convierte al servicio de <strong>taxi Castelldefels</strong>, <strong>taxi Gavà</strong> y <strong>taxi Viladecans</strong> en la alternativa más cómoda frente a las masificaciones del transporte público.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> te recogemos en tiempo récord las 24 horas del día. Si vas a tomar un vuelo, consulta nuestra guía sobre el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeropuerto barcelona T1 y T2</a> o descubre cómo viajar en grupo en el <a href="/blog/taxi-gran-capacitat-barcelona-7-8-places" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-gran-capacitat-barcelona-7-8-places')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi de 7 y 8 plazas</a>.
        </p>
      </div>

      {/* H2: Cobertura de las tres localidades */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Waves className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Servicio 24h en Castelldefels, Gavà y Viladecans</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Castelldefels · Playa y Montaña
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Castelldefels</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Recogida en Paseo Marítimo, La Pineda, Baixador, Bellamar, Montemar, Granvia Mar y Centro. Servicio de enlace rápido con Barcelona y Sitges por la autovía C-31/C-32.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Gavà · Mar y Casco Urbano
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Gavà y Gavà Mar</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Cobertura en primera línea de Gavà Mar, Les Bòbiles, Can Tintorer y Barnasud. Traslados directos al Aeropuerto El Prat en solo 10 minutos.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Viladecans · Negocios y Shopping
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Viladecans</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Servicio en Viladecans The Style Outlets, Hospital de Viladecans, polígonos industriales y núcleo urbano. La conexión más próxima con el Aeropuerto BCN.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Tiempos y Precios Orientativos */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Tiempos habituales y tarifas estimadas en el litoral del Baix Llobregat</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Rutas Frecuentes Castelldefels, Gavà, Viladecans → Aeropuerto y Barcelona</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Trayecto</th>
                  <th className="pb-3 pr-4">Tiempo en Taxi</th>
                  <th className="pb-3 pr-4">Distancia</th>
                  <th className="pb-3">Precio Estimado (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Viladecans → Aeropuerto El Prat T1</td>
                  <td className="py-3 pr-4">8 - 12 min</td>
                  <td className="py-3 pr-4">8,5 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">18€ - 23€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Gavà Mar → Aeropuerto El Prat T1</td>
                  <td className="py-3 pr-4">10 - 14 min</td>
                  <td className="py-3 pr-4">10 km (por autovía C-31)</td>
                  <td className="py-3 text-[#ffc247] font-bold">22€ - 26€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Castelldefels Playa → Aeropuerto El Prat T1</td>
                  <td className="py-3 pr-4">12 - 16 min</td>
                  <td className="py-3 pr-4">14 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">25€ - 30€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Castelldefels → Barcelona (Plaça Catalunya)</td>
                  <td className="py-3 pr-4">25 - 32 min</td>
                  <td className="py-3 pr-4">22 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">40€ - 48€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Castelldefels → Sitges (Costa del Garraf)</td>
                  <td className="py-3 pr-4">15 - 20 min</td>
                  <td className="py-3 pr-4">18 km (por C-32)</td>
                  <td className="py-3 text-[#ffc247] font-bold">28€ - 35€</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntas frecuentes sobre el taxi en Castelldefels, Gavà y Viladecans</span>
        </h2>
        <div className="space-y-3 pt-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-[#151619] border border-[#25262c] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-outfit font-bold text-white hover:text-[#ffc247] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#ffc247] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#d5c4ad] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#d5c4ad] border-t border-[#25262c]/60 pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1f1a14] via-[#1b1b1f] to-[#151619] border border-[#ffc247]/30 space-y-4">
        <h3 className="text-xl sm:text-2xl font-outfit font-black text-white">
          ¿Estás en Castelldefels, Gavà o Viladecans y necesitas un taxi?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva rápida por WhatsApp al +34 687 71 84 47. Te recogemos en la playa, tu domicilio u hotel en pocos minutos.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20en%20Castelldefels%20/%20Gavà%20/%20Viladecans"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Pedir por WhatsApp al +34 687 71 84 47</span>
          </a>
          <a
            href="tel:+34687718447"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] font-bold text-xs sm:text-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Llamar ahora 24h</span>
          </a>
        </div>
      </div>
    </div>
  );
};
