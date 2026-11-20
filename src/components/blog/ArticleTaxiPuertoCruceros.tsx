import React, { useState } from 'react';
import {
  Anchor,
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
  Train,
  Sparkles,
  ArrowRight,
  Luggage,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiPuertoCrucerosProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiPuertoCruceros: React.FC<ArticleTaxiPuertoCrucerosProps> = ({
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
      q: '¿Dónde te recoge el taxi en el Puerto de Barcelona si bajas de un crucero?',
      a: 'Cada terminal internacional del Moll Adossat (Terminales A, B, C, D y Helix E) dispone de su propia parada oficial de taxis ubicada justo enfrente de la puerta de desembarque de pasajeros y recogida de maletas. También hay parada en el World Trade Center (Moll de Barcelona) para ferris y barcos de menor eslora.',
    },
    {
      q: '¿Cuánto cuesta un taxi desde el Puerto de Barcelona al Aeropuerto El Prat?',
      a: 'La tarifa habitual regulada por el AMB oscila entre 35€ y 45€ (incluyendo el suplemento de salida del Puerto de 4,50€ y el suplemento de entrada al Aeropuerto de 4,60€). El trayecto dura aproximadamente entre 20 y 25 minutos por la Ronda Litoral (B-10) y C-31.',
    },
    {
      q: '¿Cuál es el suplemento oficial del Puerto de Barcelona (Moll Adossat)?',
      a: 'El Área Metropolitana de Barcelona fija un suplemento regulado de 4,50€ por entrada/salida de las terminales de cruceros del Moll Adossat. Este suplemento se suma automáticamente al taxímetro oficial o queda integrado si contratas precio cerrado.',
    },
    {
      q: '¿Cómo puedo evitar las colas masivas al desembarcar de un crucero grande?',
      a: 'Cuando atracan megacruceros con más de 4.000 o 6.000 pasajeros simultáneos, las colas para coger taxi pueden superar los 45 minutos. Reservando con RodaTaxi con anterioridad por WhatsApp, tu taxista estará avisado de tu hora de desembarque y te contactará directamente con la matrícula y punto de encuentro sin colas.',
    },
    {
      q: '¿Disponen de vehículos grandes para familias con muchas maletas?',
      a: 'Sí, disponemos de furgonetas monovolumen de 6, 7 y 8 plazas con amplio maletero, ideales para familias y grupos de cruceristas que viajan con 6 o más maletas voluminosas.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          El <strong>Puerto de Barcelona</strong> es el primer puerto de cruceros del Mediterráneo y el cuarto a nivel mundial. Cada temporada, millones de turistas embarcan o desembarcan en sus muelles para comenzar o finalizar sus travesías por el mar. Tanto si necesitas llegar a tiempo al embarque como si desembarcas y debes coger tu vuelo o tren, disponer de un <strong>taxi puerto barcelona cruceros</strong> fiable es el factor decisivo para un viaje sin estrés.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> coordinamos recogidas directas en todas las terminales del Moll Adossat. Si necesitas enlazar con tu vuelo, revisa nuestra guía de <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeropuerto barcelona</a> o infórmate sobre el enlace ferroviario en <a href="/blog/taxi-barcelona-estacion-sants" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-estacion-sants')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi estación de sants</a>.
        </p>
      </div>

      {/* H2: Terminales del Puerto */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Anchor className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Guía de terminales de crucero: Moll Adossat vs World Trade Center</span>
        </h2>
        <p>
          El Puerto de Barcelona cuenta con dos zonas diferenciadas para embarcaciones de pasaje según el calado y tamaño del buque:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Moll Adossat */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Moll Adossat · Dique Sur
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Grandes Cruceros Internacionales (Terminales A, B, C, D, E)</h3>
            <p className="text-sm text-[#d5c4ad]">
              Situado a más de 3 km del puente Porta d'Europa. Aquí atracan las grandes navieras internacionales (Royal Caribbean, MSC Cruceros, Costa Cruceros, Norwegian Cruise Line, Celebrity Cruises). El acceso a pie es impracticable con equipaje; el taxi es el medio más seguro y directo.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Parada oficial a pie de terminal bajo marquesina</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Tiempo hasta el Aeropuerto El Prat: 20 - 25 minutos</span>
              </li>
            </ul>
          </div>

          {/* WTC */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Moll de Barcelona · World Trade Center
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Ferris y Cruceros Boutique (Terminales N, S, Balears)</h3>
            <p className="text-sm text-[#d5c4ad]">
              Ubicado al final de La Rambla y junto al Mirador de Colom. Conecta principalmente ferris regulares a las Islas Baleares (Mallorca, Menorca, Ibiza) e Italia (Génova, Civitavecchia con Grimaldi Lines), así como cruceros de lujo de tamaño medio.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Acceso inmediato a Paral·lel y Plaça de les Drassanes</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Tiempo al centro de Barcelona: 5 - 8 minutos</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Conexión Puerto - Aeropuerto y Sants */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Plane className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Traslados directos: Puerto de Cruceros al Aeropuerto BCN y Estación de Sants</span>
        </h2>
        <p>
          La mayoría de los cruceristas necesitan conectar directamente con sus vuelos en El Prat o con trenes AVE en Sants. Consulta la tabla con los tiempos habituales y precios estimados según la normativa tarifaria del AMB:
        </p>

        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Rutas Principales desde Moll Adossat (Terminales A-E)</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Destino</th>
                  <th className="pb-3 pr-4">Tiempo en Taxi</th>
                  <th className="pb-3 pr-4">Ruta recomendada</th>
                  <th className="pb-3">Precio Estimado (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeropuerto T1 (Vuelos Int.)</td>
                  <td className="py-3 pr-4">20 - 25 min</td>
                  <td className="py-3 pr-4">Ronda Litoral (B-10) → C-31</td>
                  <td className="py-3 text-[#ffc247] font-bold">39€ - 46€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeropuerto T2 (Vuelos Europeos)</td>
                  <td className="py-3 pr-4">18 - 22 min</td>
                  <td className="py-3 pr-4">B-10 → C-32B directa</td>
                  <td className="py-3 text-[#ffc247] font-bold">36€ - 42€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Estación de Barcelona-Sants (AVE)</td>
                  <td className="py-3 pr-4">15 - 20 min</td>
                  <td className="py-3 pr-4">Av. Paral·lel → Carrer de Tarragona</td>
                  <td className="py-3 text-[#ffc247] font-bold">20€ - 26€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Plaça Catalunya / Ramblas</td>
                  <td className="py-3 pr-4">10 - 15 min</td>
                  <td className="py-3 pr-4">Passeig de Josep Carner / Via Laietana</td>
                  <td className="py-3 text-[#ffc247] font-bold">16€ - 22€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Sagrada Família</td>
                  <td className="py-3 pr-4">18 - 25 min</td>
                  <td className="py-3 pr-4">Ronda Litoral → Carrer Marina</td>
                  <td className="py-3 text-[#ffc247] font-bold">22€ - 28€</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* H2: Por qué elegir RodaTaxi para cruceros */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Ventajas de reservar tu taxi de crucero con RodaTaxi</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#25D366]" />
            <h4 className="text-white font-bold text-sm">Sin Esperas de 45 Minutos</h4>
            <p className="text-xs text-[#d5c4ad]">
              Desembarcar a la vez que miles de pasajeros satura las paradas. Al reservar tu servicio por WhatsApp, tu taxista se coordina contigo por mensaje y te recoge puntualmente.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <Luggage className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Monovolúmenes para Grupos</h4>
            <p className="text-xs text-[#d5c4ad]">
              Los viajes en crucero acumulan gran cantidad de maletas. Disponemos de taxis de 6, 7 y 8 plazas para que toda la familia y su equipaje viajen juntos.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CreditCard className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Pago Cómodo y Seguro</h4>
            <p className="text-xs text-[#d5c4ad]">
              Aceptamos todas las tarjetas de crédito internacionales sin recargo, pago contactless y efectivo, con entrega inmediata de comprobante oficial.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntas frecuentes sobre el taxi en el Puerto de Cruceros</span>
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
          ¿Desembarcas o vas a tomar un crucero en Barcelona?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Asegura tu taxi oficial con antelación y viaja directo entre el Moll Adossat, el Aeropuerto El Prat y la ciudad con total comodidad.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20en%20el%20Puerto%20de%20Barcelona%20(Cruceros)"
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
