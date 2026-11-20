import React, { useState } from 'react';
import {
  AlarmClock,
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
  Moon,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiAeropuertoMadrugadaProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiAeropuertoMadrugada: React.FC<ArticleTaxiAeropuertoMadrugadaProps> = ({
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
      q: '¿Con cuánta antelación debo reservar un taxi al aeropuerto para un vuelo de madrugada (ej. 06:00 h)?',
      a: 'Para vuelos que despegan entre las 05:30 h y las 07:00 h, recomendamos programar la recogida en el portal con 2 horas y media de antelación para vuelos europeos (Schengen) y con 3 horas y media para vuelos intercontinentales. La reserva se puede realizar la tarde o noche anterior por WhatsApp con confirmación garantizada.',
    },
    {
      q: '¿Por qué no es recomendable depender del NitBus o el Metro de madrugada?',
      a: 'El Metro de Barcelona cierra a medianoche entre semana (a las 02:00 h los viernes y solo abre continuo los sábados). El autobús nocturno (NitBus N17/N18) tiene frecuencias reducidas de 20 minutos, circula con paradas intermedias constantes, no garantiza espacio para maletas grandes si va lleno y puede demorar más de 50 minutos en llegar al aeropuerto.',
    },
    {
      q: '¿Cómo me aseguro de que el taxista llegará a las 04:00 de la madrugada y no se quedará dormido?',
      a: 'En RodaTaxi contamos con una central de asignación anticipada. La reserva de madrugada se programa la víspera en nuestro sistema y el conductor asignado te remite un mensaje previo. Si surgiera cualquier imprevisto técnico, un vehículo de guardia en L’Hospitalet o Barcelona toma el relevo automáticamente.',
    },
    {
      q: '¿Cuál es la tarifa de un taxi al aeropuerto a las 4 o 5 de la mañana?',
      a: 'En esa franja horaria se aplica la Tarifa T-2 oficial del AMB (nocturna). El precio promedio desde Barcelona centro suele rondar entre 34€ y 40€, y desde L’Hospitalet entre 22€ y 28€, incluyendo el suplemento de aeropuerto (4,60€). Sin tarifas dinámicas sorpresa.',
    },
    {
      q: '¿Cuánto dura el trayecto al aeropuerto de madrugada sin tráfico?',
      a: 'De madrugada las autopistas (Granvia, C-31 y Ronda Litoral) están completamente despejadas. Desde L’Hospitalet el trayecto a la T1 dura apenas 10-12 minutos, y desde el centro de Barcelona (Eixample, Sants, Gràcia) entre 15 y 20 minutos.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Tener programado un vuelo que despega a las 06:00 o 06:30 de la mañana en el Aeropuerto Josep Tarradellas Barcelona-El Prat suele generar la misma ansiedad: despertarse a las 03:30 AM, el temor a perder el vuelo por falta de transporte público y la incertidumbre de no encontrar vehículo en la calle. Reservar un <strong>taxi aeropuerto barcelona de madrugada</strong> con garantía de puntualidad es la única manera de descansar tranquilo y llegar a tiempo a la puerta de embarque.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> operamos una flota nocturna ininterrumpida los 365 días del año. Si deseas viajar sabiendo el precio exacto sin taxímetro, lee sobre el <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi con precio cerrado</a> o consulta nuestra guía completa de terminales en el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeropuerto barcelona T1 y T2</a>.
        </p>
      </div>

      {/* H2: Comparativa Taxi vs NitBus */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <AlarmClock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Vuelos a primera hora: Taxi reservado vs NitBus y Metro</span>
        </h2>
        <p>
          Analicemos las diferencias prácticas cuando cada minuto cuenta antes del cierre de facturación de equipaje:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Opción Confort · Taxi Oficial RodaTaxi
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Puerta a Puerta en 12 - 18 Minutos</h3>
            <p className="text-sm text-[#d5c4ad]">
              El taxi te espera en la misma puerta de tu casa. Metes el equipaje en el maletero, disfrutas del viaje sin paradas y bajas directamente junto a los mostradores de facturación de la T1 o T2.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Horas de sueño extra: puedes levantarte 45 minutos más tarde</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Cero estrés por frío, lluvia o maletas pesadas en la acera</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-mono font-bold">
              Transporte Público · NitBus N17 / N18
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Largas Esperas Nocturnas y Multitud de Paradas</h3>
            <p className="text-sm text-[#d5c4ad]">
              Frecuencia de 20 minutos; si se te escapa uno, la pérdida de tiempo es crítica. Realiza más de 25 paradas intermedias y a menudo va abarrotado de pasajeros.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-400 shrink-0" />
                <span>Tiempo de trayecto: 50 a 65 minutos más la caminata a la parada</span>
              </li>
              <li className="flex items-center gap-2">
                <Moon className="w-4 h-4 text-red-400 shrink-0" />
                <span>Metro cerrado de lunes a jueves a partir de las 00:00 h</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Horarios de recogida recomendados */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Calculadora de horarios de recogida para vuelos madrugadores</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Recomendaciones para Vuelos Matinales en El Prat</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Hora de Despegue</th>
                  <th className="pb-3 pr-4">Tipo de Vuelo</th>
                  <th className="pb-3 pr-4">Llegada a Terminal</th>
                  <th className="pb-3">Hora Recogida Taxi (Bcn / L’H)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">06:00 AM</td>
                  <td className="py-3 pr-4">Vuelo Europeo (Schengen)</td>
                  <td className="py-3 pr-4">04:15 - 04:30 AM</td>
                  <td className="py-3 text-[#ffc247] font-bold">03:50 - 04:05 AM</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">06:45 AM</td>
                  <td className="py-3 pr-4">Vuelo Europeo (Schengen)</td>
                  <td className="py-3 pr-4">04:45 - 05:00 AM</td>
                  <td className="py-3 text-[#ffc247] font-bold">04:20 - 04:35 AM</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">07:15 AM</td>
                  <td className="py-3 pr-4">Vuelo Internacional (USA/Asia)</td>
                  <td className="py-3 pr-4">04:15 - 04:30 AM</td>
                  <td className="py-3 text-[#ffc247] font-bold">03:45 - 04:00 AM</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">08:00 AM</td>
                  <td className="py-3 pr-4">Vuelo Nacional / Puente Aéreo</td>
                  <td className="py-3 pr-4">06:30 AM</td>
                  <td className="py-3 text-[#ffc247] font-bold">06:00 AM</td>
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
          <span>Preguntas frecuentes sobre el taxi al aeropuerto de madrugada</span>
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
          ¿Tienes vuelo de madrugada mañana en el Aeropuerto El Prat?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Deja tu taxi reservado hoy por WhatsApp con hora y dirección confirmadas. Duerme tranquilo sabiendo que tu vehículo estará puntual en tu puerta.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20quiero%20reservar%20un%20taxi%20al%20aeropuerto%20de%20madrugada"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Reservar taxi de madrugada por WhatsApp</span>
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
