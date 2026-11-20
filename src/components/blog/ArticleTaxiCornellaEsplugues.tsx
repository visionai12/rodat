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
  Building2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiCornellaEspluguesProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiCornellaEsplugues: React.FC<ArticleTaxiCornellaEspluguesProps> = ({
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
      q: '¿Cuánto tiempo tarda en llegar un taxi en Cornellà, Esplugues o Sant Just Desvern?',
      a: 'Gracias a la proximidad directa con nuestra base de RodaTaxi en L’Hospitalet de Llobregat y la rápida conexión por la Avinguda Diagonal y la Ronda de Dalt (B-20), el tiempo medio de respuesta en Cornellà de Llobregat, Esplugues y Sant Just Desvern es de solo 3 a 5 minutos.',
    },
    {
      q: '¿Cuánto cuesta un taxi desde Cornellà de Llobregat al Aeropuerto El Prat?',
      a: 'Cornellà es uno de los municipios metropolitanos más cercanos al aeropuerto. El trayecto dura apenas 10 a 14 minutos por la autovía C-31/C-32B y el precio suele oscilar entre los 18€ y 24€, con el suplemento de aeropuerto del AMB ya incluido.',
    },
    {
      q: '¿Tienen servicio de taxi para el Hospital Sant Joan de Déu en Esplugues?',
      a: 'Sí. Es un servicio prioritario diario. Trasladamos a familias, niños y pacientes directamente a la entrada de Urgencias o Consultes Externes del Hospital Maternoinfantil Sant Joan de Déu en Esplugues con vehículos cómodos y conductores atentos.',
    },
    {
      q: '¿Cómo salir en taxi del RCDE Stadium (Cornellà-El Prat) tras un partido o concierto?',
      a: 'Al terminar un evento en el estadio del Espanyol o en el Centro Comercial Splau, el tráfico en el nudo de Cornellà se congestiona. Recomendamos reservar por WhatsApp con antelación fijando un punto de encuentro claro para evitar esperas.',
    },
    {
      q: '¿Hay disponibilidad de taxis en Sant Just Desvern para urbanizaciones altas (Bellsoleig, La Miranda)?',
      a: 'Sí. Damos servicio a todas las zonas de Sant Just Desvern, tanto el casco antiguo como las urbanizaciones residenciales de montaña (Bellsoleig, La Miranda, Can Melich), garantizando recogida puntual.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          El eje formado por <strong>Cornellà de Llobregat</strong>, <strong>Esplugues de Llobregat</strong> y <strong>Sant Just Desvern</strong> representa el corazón residencial y empresarial del Baix Llobregat norte, limitando de forma directa con Barcelona ciudad y L'Hospitalet. Con centros de referencia como el <em>Hospital Sant Joan de Déu</em>, los estudios de TV3, el <em>RCDE Stadium / Splau</em> y sedes corporativas multinacionales, contar con un <strong>taxi Cornellà</strong> y <strong>taxi Esplugues de Llobregat</strong> rápido y disponible las 24 horas es fundamental.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> te recogemos en 3-5 minutos en cualquier barrio de Cornellà, Esplugues o Sant Just. Si tu destino es el aeropuerto, revisa nuestra guía sobre el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeropuerto barcelona</a> o consulta los detalles de tarifas cerradas en el <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi barcelona precio fijo</a>.
        </p>
      </div>

      {/* H2: Cobertura de las tres localidades */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Building2 className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Servicio 24h en Cornellà, Esplugues y Sant Just Desvern</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Cornellà · Núcleo y Estadio
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Cornellà de Llobregat</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Recogida inmediata en Almeda, Gavarra, San Ildefonso, Riera y Centro. Salida rápida hacia el Aeropuerto El Prat y enlace exprés con la Fira Gran Via.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Esplugues · Sant Joan de Déu
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Esplugues de Llobregat</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Cobertura en Can Vidalet, Can Clota, La Miranda y entorno hospitalario de Sant Joan de Déu. Conexión directa por Avinguda Diagonal con Barcelona.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Sant Just · Residencial y TV3
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Sant Just Desvern</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Servicio puerta a puerta en Bellsoleig, Walden 7, polígono industrial y estudios de televisión. Taxis equipados para familias y traslados corporativos.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Tiempos y Precios Orientativos */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Tiempos habituales y tarifas estimadas desde Cornellà y Esplugues</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Rutas Frecuentes en el Baix Llobregat Norte</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Trayecto</th>
                  <th className="pb-3 pr-4">Tiempo en Taxi</th>
                  <th className="pb-3 pr-4">Ruta recomendada</th>
                  <th className="pb-3">Precio Estimado (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Cornellà Centro → Aeropuerto El Prat T1</td>
                  <td className="py-3 pr-4">12 - 16 min</td>
                  <td className="py-3 pr-4">C-32B / Autovía</td>
                  <td className="py-3 text-[#ffc247] font-bold">20€ - 25€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Esplugues (Sant Joan de Déu) → Sants Estación</td>
                  <td className="py-3 pr-4">10 - 15 min</td>
                  <td className="py-3 pr-4">Diagonal / Numància</td>
                  <td className="py-3 text-[#ffc247] font-bold">14€ - 18€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Sant Just Desvern → Plaça Catalunya (Centro)</td>
                  <td className="py-3 pr-4">15 - 22 min</td>
                  <td className="py-3 pr-4">Avinguda Diagonal</td>
                  <td className="py-3 text-[#ffc247] font-bold">18€ - 24€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Cornellà (RCDE Stadium) → Fira Gran Via</td>
                  <td className="py-3 pr-4">8 - 12 min</td>
                  <td className="py-3 pr-4">Autovía C-31</td>
                  <td className="py-3 text-[#ffc247] font-bold">13€ - 17€</td>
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
          <span>Preguntas frecuentes sobre el taxi en Cornellà, Esplugues y Sant Just</span>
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
          ¿Necesitas un taxi en Cornellà, Esplugues o Sant Just ahora mismo?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva por WhatsApp en 1 minuto al +34 687 71 84 47. Te recogemos en 3-5 minutos con vehículo oficial y tarifa regulada.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20en%20Cornellà%20/%20Esplugues%20/%20Sant%20Just"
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
