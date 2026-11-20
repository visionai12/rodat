import React, { useState } from 'react';
import {
  Plane,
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
  Car,
  Sparkles,
  ArrowRight,
  Luggage,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiAeropuertoProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiAeropuerto: React.FC<ArticleTaxiAeropuertoProps> = ({ onNavigate }) => {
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
      q: '¿Cuánto cuesta un taxi aeropuerto barcelona desde el centro de la ciudad?',
      a: 'El precio medio de un taxi aeropuerto barcelona desde Plaça Catalunya o el Eixample se sitúa entre los 30€ y 38€ según el tráfico, la hora (tarifa diurna T-1 o nocturna T-2) y la terminal de llegada (T1 o T2). Dicho importe incluye el suplemento regulado de aeropuerto de 4,60€ establecido por el AMB.',
    },
    {
      q: '¿Con cuánta antelación debo reservar mi taxi aeropuerto barcelona?',
      a: 'Para viajes con horario programado (vuelos a primera hora o de madrugada), recomendamos reservar con 12 a 24 horas de antelación. Sin embargo, gracias a nuestra flota activa en L\'Hospitalet y Barcelona, también atendemos recogidas urgentes en 5 a 10 minutos contactando por WhatsApp.',
    },
    {
      q: '¿Qué ocurre si mi vuelo sufre retraso al aterrizar en El Prat?',
      a: 'Al contratar tu servicio de recogida, puedes facilitarnos tu número de vuelo comercial. Nuestro equipo monitoriza los aterrizajes en tiempo real de AENA, por lo que el taxista adaptará la hora de llegada al punto de encuentro sin ningún coste adicional por demoras de la aerolínea.',
    },
    {
      q: '¿Dónde me recoge el taxi aeropuerto barcelona en la Terminal 1 y Terminal 2?',
      a: 'En la T1 te esperamos en la Planta 0 (puerta de llegadas, punto de encuentro oficial). En la T2, la recogida se efectúa frente al icónico mural de Joan Miró en la T2B. Te enviamos la matrícula y color del vehículo por WhatsApp para un encuentro sin esperas.',
    },
    {
      q: '¿Puedo solicitar factura para mi empresa o gastos de viaje?',
      a: 'Sí, todos nuestros taxis oficiales emiten tickets impresos en el acto y facturas oficiales desglosadas con IVA y datos fiscales si nos los facilitas por WhatsApp.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Intro Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Planificar tu traslado hacia o desde el Aeropuerto Josep Tarradellas Barcelona-El Prat (BCN) es un paso fundamental para comenzar o terminar cualquier viaje sin estrés. En 2026, optar por un <strong>taxi aeropuerto barcelona</strong> se consolida como la alternativa de transporte más ágil, puntual y fiable del área metropolitana, ofreciendo un trayecto directo puerta a puerta sin transbordos molestos ni cargas pesadas de equipaje.
        </p>
        <p>
          Ya sea que tu vuelo despegue a primera hora de la mañana o aterrices en plena madrugada, en <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> ponemos a tu disposición una flota moderna de vehículos oficiales, con base estratégica en L'Hospitalet de Llobregat y servicio disponible las 24 horas del día. Puedes consultar también nuestra guía sobre el <a href="/blog/taxi-lhospitalet-de-llobregat" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-lhospitalet-de-llobregat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi l'hospitalet de llobregat</a> y descubrir cómo beneficiarte del <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi barcelona precio fijo</a> para disfrutar de una tarifa cerrada sin sorpresas en el taxímetro.
        </p>
      </div>

      {/* H2 Section 1: T1 vs T2 */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Plane className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Diferencias entre terminales: cómo funciona tu taxi aeropuerto barcelona en T1 y T2</span>
        </h2>
        <p>
          Uno de los aspectos más importantes al viajar es conocer con precisión tu terminal de salida o llegada. El Aeropuerto de Barcelona cuenta con dos complejos separados por más de 4 kilómetros de distancia, lo que hace inviable equivocarse de terminal cuando el tiempo de facturación es ajustado.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Terminal 1 */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Terminal T1 (Principal)
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Vuelos Internacionales y Grandes Alianzas</h3>
            <p className="text-sm text-[#d5c4ad]">
              Diseñada por Ricardo Bofill, la T1 concentra más del 70% del tráfico aéreo del aeropuerto, acogiendo a aerolíneas como Vueling, Iberia, Air France, KLM, Lufthansa, British Airways, Emirates y Qatar Airways.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-2 pt-1 border-t border-[#25262c]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
                <span><strong>Punto de recogida:</strong> Planta 0, salida de Llegadas junto al punto de encuentro oficial.</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
                <span><strong>Tiempo desde el centro:</strong> Entre 20 y 25 minutos por Autovía C-31 o Ronda Litoral.</span>
              </li>
            </ul>
          </div>

          {/* Terminal 2 */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/10 text-[#25D366] text-xs font-mono font-bold">
              Terminal T2 (A, B y C)
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Vuelos Low-Cost y Compañías Regionales</h3>
            <p className="text-sm text-[#d5c4ad]">
              La terminal histórica agrupa los vuelos de compañías como Ryanair, EasyJet, Wizz Air, Norwegian y Eurowings. Se divide en tres sectores interconectados: T2A, T2B (la nave principal) y T2C (exclusiva para EasyJet).
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-2 pt-1 border-t border-[#25262c]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <span><strong>Punto de recogida:</strong> Exterior de T2B frente al célebre mural de cerámica de Joan Miró.</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <span><strong>Tiempo desde el centro:</strong> Entre 18 y 22 minutos, con acceso directo desde Gran Via.</span>
              </li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-[#d5c4ad] italic pt-1">
          Nota de utilidad: Si por algún motivo debes cambiar de terminal una vez en el aeropuerto, existe un autobús lanzadera gratuito (Bustransit) con una frecuencia de 5 a 10 minutos, aunque el trayecto entre ambas terminales demora entre 12 y 15 minutos. Contar con un taxista profesional evita este contratiempo dejándote en la puerta de embarque correcta.
        </p>
      </section>

      {/* H2 Section 2: Fixed Prices & Tariffs */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <CreditCard className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Tarifas oficiales y precio cerrado para tu taxi aeropuerto barcelona sin sorpresas</span>
        </h2>
        <p>
          El servicio metropolitano de taxi en Barcelona está regulado por el Institut Metropolità del Taxi (IMT) y el Área Metropolitana de Barcelona (AMB). Esto garantiza que las tarifas sean totalmente públicas, transparentes y auditadas, protegiendo al viajero de abusos o incrementos repentinos.
        </p>
        <p>
          Al solicitar tu <strong>taxi aeropuerto barcelona</strong> con RodaTaxi, tienes la ventaja de acogerte a la <strong>Tarifa T-3 de precio cerrado</strong>. Esto significa que antes de subirte al vehículo conoces el precio exacto del trayecto, calculado mediante el algoritmo oficial de kilometraje y tiempo estimado.
        </p>

        {/* Pricing Table Card */}
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl p-5 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#2a2b30] text-[#ffc247] font-outfit">
                <th className="pb-3 font-bold">Origen / Destino</th>
                <th className="pb-3 font-bold">Tiempo Estimado</th>
                <th className="pb-3 font-bold">Precio Orientativo T-3</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
              <tr>
                <td className="py-3 font-medium text-white">L'Hospitalet de Llobregat ⇄ Aeropuerto BCN</td>
                <td className="py-3">10 - 15 min</td>
                <td className="py-3 text-white font-bold">24€ - 28€</td>
              </tr>
              <tr>
                <td className="py-3 font-medium text-white">Estación de Sants (AVE) ⇄ Aeropuerto BCN</td>
                <td className="py-3">15 - 18 min</td>
                <td className="py-3 text-white font-bold">28€ - 34€</td>
              </tr>
              <tr>
                <td className="py-3 font-medium text-white">Plaça Catalunya / Eixample ⇄ Aeropuerto BCN</td>
                <td className="py-3">20 - 25 min</td>
                <td className="py-3 text-white font-bold">32€ - 38€</td>
              </tr>
              <tr>
                <td className="py-3 font-medium text-white">Poblenou / Diagonal Mar / CCIB ⇄ Aeropuerto BCN</td>
                <td className="py-3">22 - 28 min</td>
                <td className="py-3 text-white font-bold">36€ - 44€</td>
              </tr>
              <tr>
                <td className="py-3 font-medium text-white">Sarrià / Sant Gervasi / Bonanova ⇄ Aeropuerto BCN</td>
                <td className="py-3">16 - 22 min</td>
                <td className="py-3 text-white font-bold">30€ - 36€</td>
              </tr>
              <tr>
                <td className="py-3 font-medium text-white">Port de Barcelona (Cruceros Moll Adossat) ⇄ Aeropuerto BCN</td>
                <td className="py-3">15 - 20 min</td>
                <td className="py-3 text-[#25D366] font-bold">45,00€ (Tarifa Fija T-4)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#8a8b94]">
          * Nota: Todos los trayectos con origen o destino en el Aeropuerto Josep Tarradellas incorporan el suplemento oficial de 4,60€. Asimismo, existe una tarifa mínima regulada con origen en el aeropuerto de 23,00€. Puedes consultar todos los detalles en nuestra página de <a href="/tarifas-taxi-barcelona-2026" onClick={(e) => handleLinkClick(e, 'tarifas')} className="text-[#ffc247] underline">tarifas taxi Barcelona 2026</a>.
        </p>
      </section>

      {/* H2 Section 3: Why Taxi vs Others */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Por qué elegir un taxi aeropuerto barcelona frente a Aerobús, metro o VTC</span>
        </h2>
        <p>
          Quienes aterrizan en Barcelona suelen preguntarse cuál es el medio más conveniente para llegar al centro. Aunque existen alternativas como el Aerobús o el metro, un <strong>taxi aeropuerto barcelona</strong> proporciona ventajas competitivas insuperables en comodidad, ahorro de tiempo y fiabilidad:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h3 className="font-outfit font-bold text-white text-base text-[#ffc247]">Frente al Aerobús</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              El billete individual del Aerobús cuesta más de 7€ por pasajero y solo para en puntos específicos (Plaça Espanya, Gran Via, Plaça Catalunya). Si viajan 3 o 4 personas con maletas, el coste total del autobús es prácticamente idéntico al del taxi, pero el taxi te lleva hasta la puerta misma de tu hotel sin necesidad de caminar ni hacer transbordos.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h3 className="font-outfit font-bold text-white text-base text-[#25D366]">Frente al Metro L9 Sud</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              La línea 9 de metro no llega directamente al centro turístico ni a Sants, requiriendo transbordos obligatorios en Torrassa o Collblanc. Además, el billete aeroportuario especial cuesta 5,50€ por persona y el trayecto suele demorar entre 45 y 60 minutos con escaleras mecánicas y andenes repletos.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h3 className="font-outfit font-bold text-white text-base text-[#ffc247]">Frente a las VTC (Uber / Cabify)</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Las aplicaciones VTC aplican algoritmos de "tarifa dinámica" que disparan los precios al doble o triple cuando llueve, hay congresos como el Mobile World Congress o aterrizan muchos vuelos simultáneamente. El taxi oficial mantiene siempre tarifas fijadas por ley y cuenta con acceso prioritario al Carril Bus-Taxi para esquivar atascos.
            </p>
          </div>
        </div>
      </section>

      {/* H2 Section 4: Service Areas */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MapPin className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Zonas de cobertura directa del taxi aeropuerto barcelona: L'Hospitalet, Cornellà y Esplugues</span>
        </h2>
        <p>
          Nuestra base operativa en Passatge de Milans (08907 L'Hospitalet de Llobregat) nos permite tener una capacidad de respuesta inmediata en los municipios más cercanos a las pistas de El Prat. Ofrecemos conexiones directas y rápidas en:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c]">
            <h4 className="font-bold text-white text-sm mb-1 text-[#ffc247]">L'Hospitalet de Llobregat (10 - 14 min)</h4>
            <p className="text-xs text-[#d5c4ad]">
              Recogida inmediata en Bellvitge, Santa Eulàlia, Plaça d'Europa, Collblanc y La Florida. Es la lanzadera más rápida al aeropuerto gracias al enlace directo con la C-31 y la Gran Via.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c]">
            <h4 className="font-bold text-white text-sm mb-1 text-[#ffc247]">Cornellà de Llobregat (10 - 15 min)</h4>
            <p className="text-xs text-[#d5c4ad]">
              Servicio rápido para residentes de Cornellà Centre, Riera, Gavarra, Almeda y áreas empresariales contiguas a la Ronda de Dalt (B-20).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c]">
            <h4 className="font-bold text-white text-sm mb-1 text-[#ffc247]">Esplugues de Llobregat y Sant Just (15 - 18 min)</h4>
            <p className="text-xs text-[#d5c4ad]">
              Traslados para residentes y ejecutivos de la zona alta de Ponent, La Miranda, Finestrelles y colegios internacionales.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#151619] border border-[#25262c]">
            <h4 className="font-bold text-white text-sm mb-1 text-[#ffc247]">Barcelona Centro y Sants Estació (15 - 22 min)</h4>
            <p className="text-xs text-[#d5c4ad]">
              Conexión directa con los andenes de alta velocidad del AVE en Sants y los principales hoteles de Eixample, Gràcia y Ciutat Vella.
            </p>
          </div>
        </div>
      </section>

      {/* H2 Section 5: How to Book */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-[#25D366] shrink-0" />
          <span>Cómo reservar tu taxi aeropuerto barcelona por WhatsApp en 30 segundos</span>
        </h2>
        <p>
          Olvídate de descargar aplicaciones móviles complejas, registrar contraseñas o introducir datos de tarjeta en pasarelas desconocidas. En RodaTaxi gestionamos tu reserva de forma humana y directa a través de nuestro canal de WhatsApp:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] text-center space-y-2">
            <div className="w-10 h-10 mx-auto rounded-full bg-[#ffc247]/20 border border-[#ffc247] flex items-center justify-center font-outfit font-black text-[#ffc247]">
              1
            </div>
            <h3 className="font-outfit font-bold text-white text-sm">Envía tu Ubicación</h3>
            <p className="text-xs text-[#d5c4ad]">
              Indica tu dirección de recogida o comparte tu ubicación en tiempo real junto a la terminal de destino (T1 o T2).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] text-center space-y-2">
            <div className="w-10 h-10 mx-auto rounded-full bg-[#25D366]/20 border border-[#25D366] flex items-center justify-center font-outfit font-black text-[#25D366]">
              2
            </div>
            <h3 className="font-outfit font-bold text-white text-sm">Precio Confirmado</h3>
            <p className="text-xs text-[#d5c4ad]">
              Te respondemos al instante con el tiempo de llegada de tu conductor y el precio estimado o cerrado de tu servicio.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] text-center space-y-2">
            <div className="w-10 h-10 mx-auto rounded-full bg-[#ffc247]/20 border border-[#ffc247] flex items-center justify-center font-outfit font-black text-[#ffc247]">
              3
            </div>
            <h3 className="font-outfit font-bold text-white text-sm">Viaje Seguro</h3>
            <p className="text-xs text-[#d5c4ad]">
              Tu taxi oficial llega puntualmente. Paga cómodamente al finalizar mediante tarjeta, Bizum o efectivo.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h3 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-[#ffc247]" />
          <span>Preguntas frecuentes sobre el taxi aeropuerto barcelona</span>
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

      {/* Final WhatsApp CTA Box */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1b1b1f] via-[#151619] to-[#121316] border-2 border-[#ffc247]/50 p-6 sm:p-8 space-y-5 shadow-2xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-mono font-bold uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Servicio Oficial 24 Horas</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-outfit font-black text-white">
            Reserva tu Taxi Aeropuerto Barcelona Ahora
          </h3>
          <p className="text-sm sm:text-base text-[#d5c4ad]">
            Tanto si necesitas una recogida inmediata como si deseas programar tu traslado para mañana de madrugada, estamos a tu disposición los 365 días del año.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            id="cta-blog1-whatsapp-btn"
            href="https://wa.me/34687718447?text=%C2%A1Hola!%20Deseo%20reservar%20un%20taxi%20al%20Aeropuerto%20de%20Barcelona%20(T1/T2)."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-black" />
            <span>Reservar por WhatsApp al +34 687 71 84 47</span>
          </a>
          <a
            id="cta-blog1-call-btn"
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
