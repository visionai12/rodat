import React, { useState } from 'react';
import {
  CreditCard,
  ShieldCheck,
  Clock,
  MapPin,
  CheckCircle2,
  MessageCircle,
  Phone,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Calculator,
  Percent,
  TrendingDown,
  FileText,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiPrecioFijoProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiPrecioFijo: React.FC<ArticleTaxiPrecioFijoProps> = ({ onNavigate }) => {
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
      q: '¿Cómo se calcula el importe en un taxi barcelona precio fijo?',
      a: 'El precio fijo está regulado bajo la Tarifa T-3 del Institut Metropolità del Taxi (IMT). Se calcula tomando la distancia kilométrica óptima entre el origen y el destino, los tiempos habituales de paso y los suplementos oficiales aplicables (como el de aeropuerto de 4,60€). El importe acordado se mantiene inalterable aunque encuentres tráfico o semáforos en rojo.',
    },
    {
      q: '¿Puede subir el precio fijo si hay un atasco imprevisto en la Ronda Litoral?',
      a: 'No. Una de las grandes ventajas de contratar un taxi barcelona precio fijo es que el usuario asume cero riesgo ante embotellamientos, cortes de tráfico o desvíos viales. Pagas exactamente la tarifa pactada antes de iniciar el trayecto.',
    },
    {
      q: '¿Por qué el taxi con precio cerrado es más fiable que Uber o Cabify en Barcelona?',
      a: 'A diferencia de las aplicaciones de VTC privadas, que multiplican sus precios de forma salvaje (tarifa dinámica) durante días de lluvia, huelgas de metro o eventos como el Mobile World Congress, el taxi oficial de Barcelona tiene sus tarifas fijadas por ley y nunca aplica sobreprecios arbitrarios.',
    },
    {
      q: '¿Qué métodos de pago se aceptan al contratar precio cerrado?',
      a: 'Puedes abonar el trayecto mediante cualquier tarjeta bancaria (Visa, Mastercard, contactless, Apple Pay y Google Pay), Bizum directo al taxista o pago en efectivo con cambio garantizado.',
    },
    {
      q: '¿Emitís factura con IVA para profesionales y empresas?',
      a: 'Sí, emitimos tickets oficiales al momento y facturas completas con desglose de IVA y datos fiscales de tu empresa si nos los remites por WhatsApp.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Para muchos pasajeros, subir a un taxi y contemplar con nerviosismo cómo corre el taxímetro en cada semáforo en rojo o atasco es motivo de inquietud. La modalidad de <strong>taxi barcelona precio fijo</strong> ha llegado para transformar radicalmente la experiencia de viajar en la capital catalana, brindando la máxima tranquilidad de conocer de antemano el coste exacto de tu traslado antes incluso de cerrar la puerta del coche.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> apostamos decididamente por la transparencia absoluta: ni sobrecostes dinámicos, ni recargos sorpresa de última hora. Además de este servicio de tarifa cerrada, te invitamos a consultar nuestra guía exhaustiva sobre el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeropuerto barcelona</a> con conexiones T1 y T2, así como nuestra cobertura continua las 24 horas con el <a href="/blog/taxi-lhospitalet-de-llobregat" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-lhospitalet-de-llobregat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi l'hospitalet de llobregat</a>.
        </p>
      </div>

      {/* H2 1: What is Fixed Price & Tariff T-3 */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Calculator className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>¿Qué es el taxi barcelona precio fijo y cómo funciona la Tarifa T-3 oficial?</span>
        </h2>
        <p>
          El sistema de precio cerrado no es una estimación improvisada ni una oferta comercial opaca. En el Área Metropolitana de Barcelona (AMB), esta modalidad está expresamente tipificada y respaldada por la <strong>Tarifa T-3</strong>, aprobada por la Generalitat de Catalunya y el Institut Metropolità del Taxi.
        </p>
        <p>
          A través de este marco normativo, el precio del viaje se fija en base a una ruta óptima por satélite antes de que comience el desplazamiento. Dicho cálculo tiene en cuenta:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1.5">
            <span className="text-[#ffc247] font-bold text-sm block">1. Distancia Kilométrica</span>
            <p className="text-xs text-[#d5c4ad]">Calculada según el recorrido más eficiente entre el punto exacto de recogida y el destino deseado.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1.5">
            <span className="text-[#ffc247] font-bold text-sm block">2. Franja Horaria</span>
            <p className="text-xs text-[#d5c4ad]">Ajuste regulado entre tarifa laborable diurna o nocturna/festiva sin recargos arbitrarios.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1.5">
            <span className="text-[#ffc247] font-bold text-sm block">3. Suplementos Legales</span>
            <p className="text-xs text-[#d5c4ad]">Inclusión transparente de suplementos de aeropuerto o estaciones sin sumas extras al final del trayecto.</p>
          </div>
        </div>
        <p className="text-xs text-[#d5c4ad]">
          Para profundizar en la normativa y estructura de costes, puedes examinar nuestra página oficial de <a href="/tarifas-taxi-barcelona-2026" onClick={(e) => handleLinkClick(e, 'tarifas')} className="text-[#ffc247] underline font-semibold">tarifas de taxi en Barcelona 2026</a>.
        </p>
      </section>

      {/* H2 2: Comparison: Fixed vs Meter vs VTC */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <TrendingDown className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Comparativa directa: taxi barcelona precio fijo frente a taxímetro y plataformas VTC</span>
        </h2>
        <p>
          Para entender por qué el <strong>taxi barcelona precio fijo</strong> se ha convertido en la alternativa preferida tanto para turistas como para empresas y particulares, conviene comparar los tres modelos existentes en el mercado actual:
        </p>

        {/* Comparison Table */}
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl p-5 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#2a2b30] text-[#ffc247] font-outfit">
                <th className="pb-3 font-bold">Criterio</th>
                <th className="pb-3 font-bold text-[#ffc247]">Taxi Precio Fijo (RodaTaxi)</th>
                <th className="pb-3 font-bold">Taxímetro Tradicional</th>
                <th className="pb-3 font-bold">VTC (Uber / Cabify / Bolt)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
              <tr>
                <td className="py-3 font-bold text-white">Certeza de Precio</td>
                <td className="py-3 text-[#25D366] font-bold">100% garantizado de antemano</td>
                <td className="py-3">Variable según atascos y semáforos</td>
                <td className="py-3">Cerrado en app, pero con subidas drásticas</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-white">Tarifa Dinámica en Lluvia / Ferias</td>
                <td className="py-3 text-[#25D366] font-bold">Nunca (Prohibida por ley)</td>
                <td className="py-3">No aplica (solo tiempo de espera)</td>
                <td className="py-3 text-[#f87171]">Precios inflados x2 o x3 en alta demanda</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-white">Uso de Carriles Bus-Taxi</td>
                <td className="py-3 text-[#25D366] font-bold">Sí (acceso rápido exclusivo)</td>
                <td className="py-3 text-[#25D366] font-bold">Sí</td>
                <td className="py-3 text-[#f87171]">No (atrapados en tráfico general)</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-white">Facilidad de Contratación</td>
                <td className="py-3 text-white">WhatsApp directo sin registrarse</td>
                <td className="py-3">Parada o a mano en la calle</td>
                <td className="py-3">Obligatorio app y vincular tarjeta</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-white">Factura Oficial Desglosada</td>
                <td className="py-3 text-[#25D366] font-bold">Sí (con CIF e IVA deducible)</td>
                <td className="py-3">Ticket impreso estándar</td>
                <td className="py-3">Factura digital en app</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* H2 3: Key Routes with Fixed Price */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MapPin className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Rutas más solicitadas con taxi barcelona precio fijo hacia el Aeropuerto El Prat y Sants</span>
        </h2>
        <p>
          Las conexiones con los grandes nodos de transporte son las que mayor tranquilidad exigen a los viajeros. Reservar con un <strong>taxi barcelona precio fijo</strong> permite cuadrar el presupuesto de viaje desde el primer minuto. A continuación detallamos los precios orientativos para los trayectos más populares:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <div className="flex justify-between items-center">
              <strong className="text-white text-sm">Plaça Catalunya / Eixample ⇄ Aeropuerto</strong>
              <span className="text-xs font-mono font-bold text-[#ffc247]">32€ - 38€</span>
            </div>
            <p className="text-xs text-[#d5c4ad]">
              El traslado de referencia para turistas y visitantes en hoteles céntricos. Tiempo de viaje: 20 a 25 min. Incluye suplemento de aeropuerto.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <div className="flex justify-between items-center">
              <strong className="text-white text-sm">Estació de Sants (AVE) ⇄ Aeropuerto T1/T2</strong>
              <span className="text-xs font-mono font-bold text-[#ffc247]">28€ - 34€</span>
            </div>
            <p className="text-xs text-[#d5c4ad]">
              Enlace directo entre el tren de alta velocidad y las pistas de vuelo. Tiempo de viaje: 15 a 18 min.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <div className="flex justify-between items-center">
              <strong className="text-white text-sm">L'Hospitalet / Fira Gran Via ⇄ Aeropuerto</strong>
              <span className="text-xs font-mono font-bold text-[#ffc247]">24€ - 28€</span>
            </div>
            <p className="text-xs text-[#d5c4ad]">
              El enlace más veloz del área metropolitana por la autovía C-31. Tiempo de viaje: 10 a 14 min.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <div className="flex justify-between items-center">
              <strong className="text-white text-sm">Poblenou / 22@ / Diagonal Mar ⇄ Aeropuerto</strong>
              <span className="text-xs font-mono font-bold text-[#ffc247]">36€ - 44€</span>
            </div>
            <p className="text-xs text-[#d5c4ad]">
              Ruta directa a través de la Ronda Litoral (B-10) hasta el distrito tecnológico y las playas de Barcelona. Tiempo de viaje: 22 a 28 min.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1 sm:col-span-2">
            <div className="flex justify-between items-center">
              <strong className="text-white text-sm">Moll Adossat (Puerto de Cruceros) ⇄ Aeropuerto BCN</strong>
              <span className="text-xs font-mono font-bold text-[#25D366]">45,00€ (Tarifa Fija Oficial T-4)</span>
            </div>
            <p className="text-xs text-[#d5c4ad]">
              Tarifa plana cerrada oficial establecida por el AMB sin ningún suplemento añadido para el trayecto directo entre las terminales de cruceros y el aeropuerto.
            </p>
          </div>
        </div>
      </section>

      {/* H2 4: How to Get a Quote */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-[#25D366] shrink-0" />
          <span>Cómo solicitar tu presupuesto de taxi barcelona precio fijo por WhatsApp en minutos</span>
        </h2>
        <p>
          Obtener un precio pactado antes de viajar nunca había sido tan ágil. A través de nuestro canal directo de WhatsApp al <strong>+34 687 71 84 47</strong>, solo necesitas facilitarnos tres datos esenciales:
        </p>

        <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-4">
          <ul className="text-xs sm:text-sm text-[#d5c4ad] space-y-2.5">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
              <span><strong>Punto de recogida y destino:</strong> Indícanos la calle y número o el hotel de salida, y el destino (terminal del aeropuerto, estación de Sants o dirección metropolitana).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
              <span><strong>Fecha y hora del traslado:</strong> Si viajas ahora mismo o deseas una reserva anticipada con fecha y hora programada.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
              <span><strong>Pasajeros y volumen de maletas:</strong> Si viajas solo, en familia o requieres un monovolumen de gran maletero para equipaje voluminoso o sillita infantil.</span>
            </li>
          </ul>
          <div className="p-3.5 rounded-xl bg-[#ffc247]/10 border border-[#ffc247]/30 text-xs text-[#ffc247]">
            Nuestro equipo calcula la ruta mediante el sistema oficial AMB y te responde de inmediato con el importe exacto. Si estás conforme, tu reserva queda confirmada sin ningún adelanto previo.
          </div>
        </div>
      </section>

      {/* H2 5: Trust and Transparency */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Garantía de confianza y transparencia con taxi barcelona precio fijo en RodaTaxi</span>
        </h2>
        <p>
          En el transporte de personas, la profesionalidad y la legalidad son innegociables. Todos los vehículos que operan bajo el servicio de RodaTaxi son taxis metropolitanos oficiales dotados de la correspondiente licencia expedida por el AMB. Esto implica:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <h4 className="font-bold text-white text-sm text-[#ffc247]">Chóferes Profesionales Homologados</h4>
            <p className="text-xs text-[#d5c4ad]">Conductores acreditados que han superado los exámenes de callejero metropolitano, normativa y atención al cliente.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <h4 className="font-bold text-white text-sm text-[#ffc247]">Seguridad y Cobertura Total</h4>
            <p className="text-xs text-[#d5c4ad]">Seguro de responsabilidad civil para viajeros con cobertura ilimitada e inspecciones técnicas periódicas de los vehículos.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <h4 className="font-bold text-white text-sm text-[#ffc247]">Múltiples Formas de Pago</h4>
            <p className="text-xs text-[#d5c4ad]">Datáfonos TPV modernos compatibles con tarjetas nacionales e internacionales, contactless y Bizum.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c] space-y-1">
            <h4 className="font-bold text-white text-sm text-[#ffc247]">Facturación para Empresas</h4>
            <p className="text-xs text-[#d5c4ad]">Emisión puntual de facturas desglosadas para autónomos y departamentos de contabilidad corporativa.</p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h3 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-[#ffc247]" />
          <span>Preguntas frecuentes sobre el precio fijo en taxi Barcelona</span>
        </h3>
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
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-outfit font-bold text-white text-sm sm:text-base hover:text-[#ffc247] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#ffc247] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#d5c4ad] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-[#d5c4ad] leading-relaxed border-t border-[#2a2b30]/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* WhatsApp CTA Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1b1b1f] via-[#151619] to-[#121316] border-2 border-[#ffc247]/50 p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-mono font-bold uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tarifa Oficial T-3 Garantizada</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-outfit font-black text-white">
            Pide tu Presupuesto de Taxi Barcelona Precio Fijo
          </h3>
          <p className="text-sm sm:text-base text-[#d5c4ad]">
            Escríbenos tu trayecto por WhatsApp y recibe el precio exacto cerrado en menos de 1 minuto. Sin compromiso ni costes ocultos.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            id="cta-blog3-whatsapp-btn"
            href="https://wa.me/34687718447?text=%C2%A1Hola!%20Quiero%20solicitar%20un%20presupuesto%20de%20taxi%20a%20precio%20fijo%20en%20Barcelona."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-black" />
            <span>Pedir Precio Fijo por WhatsApp al +34 687 71 84 47</span>
          </a>
          <a
            id="cta-blog3-call-btn"
            href="tel:+34687718447"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#ffc247] hover:bg-[#ffd680] text-[#412d00] font-manrope font-bold text-sm tracking-wide shadow-lg shadow-[#ffc247]/20 transition-all cursor-pointer"
          >
            <Phone className="w-5 h-5 fill-[#412d00]" />
            <span>Llamar al +34 687 71 84 47</span>
          </a>
        </div>
      </div>
    </div>
  );
};
