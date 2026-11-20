import React, { useState } from 'react';
import {
  Compass,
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
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiSitgesProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiSitges: React.FC<ArticleTaxiSitgesProps> = ({ onNavigate }) => {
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
      q: '¿Cuánto cuesta un taxi de Barcelona a Sitges en 2026?',
      a: 'El precio medio de un taxi de Barcelona a Sitges ronda entre los 75€ y 90€ con tarifa diurna de taxímetro (T-1) o entre 85€ y 100€ en tarifa nocturna/festiva (T-2). Si se transita por la autopista de peaje Pau Casals (C-32), el importe del peaje (aproximadamente 8,05€) se abona según normativa aparte o queda integrado en el presupuesto cerrado.',
    },
    {
      q: '¿Cuánto cuesta un taxi desde el Aeropuerto de Barcelona (El Prat) a Sitges?',
      a: 'Dado que el Aeropuerto El Prat se encuentra ya en el sur de la conurbación, el trayecto hasta Sitges es mucho más directo: dura apenas 25 a 30 minutos y el importe suele situarse entre 60€ y 75€ (incluyendo suplemento de aeropuerto).',
    },
    {
      q: '¿Qué ruta es más conveniente: autopista C-32 con peaje o curvas de las Costas del Garraf (C-31)?',
      a: 'Por rapidez y máximo confort, la autopista C-32 a través de los túneles del Garraf es la opción recomendada (ahorra 20 minutos de curvas y posibles mareos). No obstante, si el cliente lo prefiere por motivos panorámicos o para evitar peajes, nuestros taxistas pueden circular por la carretera de las Costas del Garraf.',
    },
    {
      q: '¿Se puede reservar taxi para el Festival de Cine de Sitges o los Carnavales?',
      a: 'Sí. Durante eventos de enorme afluencia como el Sitges Film Festival o Carnaval de Sitges, los trenes de Cercanías van masificados. Reservando tu taxi con antelación en RodaTaxi garantizas ida y vuelta puntual directamente a la puerta de tu hotel o alojamiento.',
    },
    {
      q: '¿Disponen de monovolúmenes para grupos que viajen con maletas a Sitges?',
      a: 'Sí, contamos con vehículos monovolumen de 6, 7 y 8 plazas, ideales para grupos de amigos, familias y personas con equipaje voluminoso que deseen compartir un único vehículo sin duplicar gastos.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          <strong>Sitges</strong>, la joya modernista de la Costa del Garraf, es uno de los destinos costeros más populares y atractivos de Cataluña. Ya sea por sus playas, su animada vida cultural, el prestigioso <em>Festival Internacional de Cine Fantástico</em> o reuniones de empresa en sus resorts de 5 estrellas, viajar en <strong>taxi barcelona sitges</strong> es la forma más confortable, rápida y exclusiva de desplazarse puerta a puerta.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> realizamos traslados interurbanos continuos entre Barcelona, L'Hospitalet, el Aeropuerto El Prat y Sitges. Si necesitas conocer cómo funciona el precio cerrado sin taxímetro, consulta nuestra guía de <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi barcelona precio fijo</a> o el traslado en <a href="/blog/taxi-gran-capacitat-barcelona-7-8-places" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-gran-capacitat-barcelona-7-8-places')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi de 7 y 8 plazas</a>.
        </p>
      </div>

      {/* H2: Comparativa de Rutas C-32 vs C-31 */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Compass className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Rutas para viajar a Sitges: Autopista de Peaje C-32 vs Carretera de las Costas</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Opción Recomendada · Autopista Pau Casals (C-32)
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Vía Rápida por Túneles del Garraf</h3>
            <p className="text-sm text-[#d5c4ad]">
              Autovía moderna de doble calzada que cruza el macizo mediante túneles rectos. Travesía completamente llana, sin curvas cerradas y con la máxima comodidad.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center justify-between">
                <span>Tiempo de viaje desde Barcelona:</span>
                <span className="text-[#25D366] font-bold">35 - 40 minutos</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Tiempo desde Aeropuerto El Prat:</span>
                <span className="text-white font-bold">25 - 30 minutos</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Peaje Garraf (Vallcarca):</span>
                <span className="text-[#ffc247] font-bold">~8,05€</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Opción Panorámica · Costas del Garraf (C-31)
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Carretera Costera Sin Peaje</h3>
            <p className="text-sm text-[#d5c4ad]">
              Carretera serpenteante de 86 curvas sobre los acantilados mediterráneos. Muy atractiva por sus vistas marinas pero susceptible de retenciones y tráfico lento.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center justify-between">
                <span>Tiempo de viaje desde Barcelona:</span>
                <span className="text-white font-bold">55 - 65 minutos</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Peaje:</span>
                <span className="text-[#25D366] font-bold">0,00€ (gratuita)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Recomendación:</span>
                <span className="text-white">Solo si no hay prisa ni mareos</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Precios Orientativos */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <CreditCard className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Tarifas orientativas de taxi a Sitges y Costa del Garraf</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Tabla de Precios y Tiempos a Sitges</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Origen</th>
                  <th className="pb-3 pr-4">Tiempo aprox. (C-32)</th>
                  <th className="pb-3 pr-4">Distancia</th>
                  <th className="pb-3">Precio Estimado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeropuerto Josep Tarradellas T1</td>
                  <td className="py-3 pr-4">25 - 30 min</td>
                  <td className="py-3 pr-4">28 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">60€ - 75€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeropuerto Josep Tarradellas T2</td>
                  <td className="py-3 pr-4">28 - 34 min</td>
                  <td className="py-3 pr-4">32 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">65€ - 80€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">L'Hospitalet de Llobregat / Fira</td>
                  <td className="py-3 pr-4">30 - 35 min</td>
                  <td className="py-3 pr-4">35 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">70€ - 85€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Barcelona Centro (Plaça Catalunya)</td>
                  <td className="py-3 pr-4">38 - 45 min</td>
                  <td className="py-3 pr-4">42 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">78€ - 92€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Vilanova i la Geltrú (vecina a Sitges)</td>
                  <td className="py-3 pr-4">45 - 50 min</td>
                  <td className="py-3 pr-4">48 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">88€ - 105€</td>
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
          <span>Preguntas frecuentes sobre el taxi a Sitges</span>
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
          ¿Planeas tu escapada o viaje de negocios a Sitges?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva tu taxi con antelación y viaja sin preocupaciones por atascos o equipaje. Presupuesto cerrado disponible por WhatsApp.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20de%20Barcelona%20a%20Sitges"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Consultar tarifa por WhatsApp</span>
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
