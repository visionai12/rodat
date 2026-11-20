import React, { useState } from 'react';
import {
  Train,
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
  Luggage,
  Sparkles,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiSantsProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiSants: React.FC<ArticleTaxiSantsProps> = ({ onNavigate }) => {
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
      q: '¿Dónde están situadas las paradas oficiales de taxi en la Estación de Sants?',
      a: 'La Estación de Barcelona-Sants cuenta con dos paradas oficiales principales: una en la Plaça dels Països Catalans (salida principal norte, junto a los andenes de AVE) y otra en la Plaça Joan Peiró (salida sur, junto a la estación de autobuses). Ambas están debidamente señalizadas y vigiladas.',
    },
    {
      q: '¿Cuánto cuesta un taxi desde la Estación de Sants al Aeropuerto de Barcelona El Prat?',
      a: 'El precio oscila habitualmente entre 25€ y 32€ dependiendo del tráfico, si es tarifa diurna (T-1) o nocturna/fin de semana (T-2), y la terminal de destino (T1 o T2). El trayecto directo suele demorar entre 15 y 22 minutos.',
    },
    {
      q: '¿Hay algún suplemento obligatorio por salir de la Estación de Sants?',
      a: 'Sí, la normativa oficial del Área Metropolitana de Barcelona (AMB) contempla un suplemento de estación de tren de 2,50€ que se añade a la bajada de bandera en el taxímetro oficial, o bien ya viene contemplado si solicitas tarifa de precio cerrado.',
    },
    {
      q: '¿Puedo reservar un taxi con antelación para que me espere al bajar del AVE?',
      a: 'Sí, con RodaTaxi puedes solicitar tu reserva por WhatsApp indicando el número de tren y hora estimada de llegada. Nuestro conductor te confirmará el punto exacto de encuentro para que no pierdas tiempo en las colas.',
    },
    {
      q: '¿Se puede pagar con tarjeta de crédito, débito o Bizum en el taxi?',
      a: 'Por supuesto. Todos los vehículos de nuestra flota disponen de terminal TPV para pago con tarjeta (Visa, Mastercard, contactless, Apple Pay) y admiten también efectivo y Bizum previa consulta.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          La <strong>Estación de Barcelona-Sants</strong> es el principal nudo ferroviario de Cataluña y uno de los centros de transporte más transitados de España. Cada día, miles de viajeros llegan a bordo de trenes de alta velocidad (AVE, Avlo, Ouigo, Iryo) o Cercanías (Rodalies). Contar con un servicio ágil de <strong>taxi estación de sants barcelona</strong> es indispensable para conectar rápidamente con hoteles, reuniones de negocios o realizar el enlace hacia el Aeropuerto Josep Tarradellas Barcelona-El Prat.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> ofrecemos recogida puntual y enlace inmediato entre Sants, L'Hospitalet de Llobregat y cualquier punto del área metropolitana. También puedes consultar nuestra guía de <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi barcelona precio fijo</a> o revisar el detalle de traslados en el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeropuerto barcelona</a>.
        </p>
      </div>

      {/* H2: Puntos de recogida en Sants */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Train className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Puntos oficiales de recogida y paradas de taxi en Barcelona-Sants</span>
        </h2>
        <p>
          La estación cuenta con una arquitectura de gran escala con múltiples salidas. Para evitar confusiones al salir de los andenes subterráneos, conviene identificar las dos paradas autorizadas:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Salida Norte · Plaça Països Catalans
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Parada Principal AVE y Larga Distancia</h3>
            <p className="text-sm text-[#d5c4ad]">
              Situada justo enfrente del vestíbulo principal de llegada de los trenes de alta velocidad. Es la parada más frecuentada y con mayor volumen de taxis en rotación continua.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Salida directa a Carrer de Tarragona y Plaça d'Espanya</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Tiempo medio de espera sin reserva: 5 - 15 minutos en horas punta</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Salida Sur · Plaça Joan Peiró
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Salida Cercanías y Estación de Autobuses</h3>
            <p className="text-sm text-[#d5c4ad]">
              Ubicada junto a la terminal de autobuses interurbanos y la zona comercial del sur de Sants. Ideal si sales de andenes de Rodalies o del hotel Barceló Sants.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Acceso rápido hacia L'Hospitalet, Travessera de les Corts y Ronda del Mig</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Menor congestión peatonal para recogidas pactadas previamente</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Conexión Sants - Aeropuerto El Prat */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Plane className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Conexión directa entre la Estación de Sants y el Aeropuerto El Prat (T1 y T2)</span>
        </h2>
        <p>
          Muchos pasajeros realizan viajes intermodales combinando tren de alta velocidad con vuelos internacionales en el Aeropuerto Josep Tarradellas Barcelona-El Prat. Frente a las alternativas de transporte público (que requieren transbordos pesados con maletas y horarios rígidos), el <strong>taxi de Sants al aeropuerto</strong> representa la alternativa más rápida y segura:
        </p>

        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Comparativa de Rutas y Tiempos desde Sants</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Destino desde Sants</th>
                  <th className="pb-3 pr-4">Tiempo en Taxi</th>
                  <th className="pb-3 pr-4">Distancia aprox.</th>
                  <th className="pb-3">Precio Estimado (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeropuerto T1 (Vuelos Int.)</td>
                  <td className="py-3 pr-4">18 - 25 min</td>
                  <td className="py-3 pr-4">15 km (por Gran Via / C-31)</td>
                  <td className="py-3 text-[#ffc247] font-bold">28€ - 34€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeropuerto T2 (Low Cost)</td>
                  <td className="py-3 pr-4">15 - 20 min</td>
                  <td className="py-3 pr-4">12 km (por C-32B)</td>
                  <td className="py-3 text-[#ffc247] font-bold">25€ - 30€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Fira Gran Via (L'Hospitalet)</td>
                  <td className="py-3 pr-4">8 - 12 min</td>
                  <td className="py-3 pr-4">4,5 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">14€ - 18€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Plaça Catalunya / Centro</td>
                  <td className="py-3 pr-4">10 - 15 min</td>
                  <td className="py-3 pr-4">3,8 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">12€ - 16€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Puerto Cruceros (Moll Adossat)</td>
                  <td className="py-3 pr-4">15 - 20 min</td>
                  <td className="py-3 pr-4">7,5 km (por Paral·lel / Litoral)</td>
                  <td className="py-3 text-[#ffc247] font-bold">20€ - 26€</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* H2: Por qué reservar con RodaTaxi */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Ventajas de reservar tu taxi en Estación de Sants con RodaTaxi</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#25D366]" />
            <h4 className="text-white font-bold text-sm">Sin Colas Exteriores</h4>
            <p className="text-xs text-[#d5c4ad]">
              En días de alta afluencia o huelgas de transporte, las colas en Sants pueden superar los 30 minutos. Con reserva anticipada, tu conductor te espera en el punto convenido.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <Luggage className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Espacio para Equipaje</h4>
            <p className="text-xs text-[#d5c4ad]">
              Disponemos de maleteros amplios y furgonetas monovolumen para familias, grupos y pasajeros con maletas grandes o material deportivo.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CreditCard className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Facturación para Empresas</h4>
            <p className="text-xs text-[#d5c4ad]">
              Si viajas por trabajo, te emitimos factura legal con IVA desglosado al momento o te la remitimos por WhatsApp/email para tu departamento de gastos.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntas frecuentes sobre el taxi en la Estación de Sants</span>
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
          ¿Llegas a Barcelona-Sants o necesitas ir a la estación?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva tu taxi oficial con antelación o solicítalo en el momento para recogida inmediata en 3 a 5 minutos.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20en%20la%20Estación%20de%20Sants"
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
            <span>Llamar ahora 24/7</span>
          </a>
        </div>
      </div>
    </div>
  );
};
