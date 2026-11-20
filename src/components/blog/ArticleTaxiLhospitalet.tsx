import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Building2,
  Plane,
  MessageCircle,
  Phone,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Car,
  Calendar,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiLhospitaletProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiLhospitalet: React.FC<ArticleTaxiLhospitaletProps> = ({ onNavigate }) => {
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
      q: '¿Cuál es el tiempo medio de recogida para un taxi l\'hospitalet de llobregat?',
      a: 'Gracias a que nuestra base de operaciones se encuentra ubicada en Passatge de Milans (08907 L\'Hospitalet de Llobregat), el tiempo medio de recogida en barrios como Bellvitge, Collblanc, Santa Eulàlia o Plaça d\'Europa es de apenas 3 a 6 minutos tras confirmar por WhatsApp o llamada.',
    },
    {
      q: '¿Cuánto cuesta un taxi desde L\'Hospitalet al Aeropuerto de Barcelona?',
      a: 'El precio oscila habitualmente entre 22€ y 28€ según el barrio de recogida y la terminal de destino (T1 o T2). L\'Hospitalet es el municipio metropolitano mejor comunicado con el aeropuerto a través de la autovía C-31 directa.',
    },
    {
      q: '¿Ofrecéis servicio de taxi 24 horas en L\'Hospitalet durante fines de semana y festivos?',
      a: 'Sí, trabajamos de forma continua las 24 horas del día, los 365 días del año. Tenemos vehículos activos durante toda la noche para urgencias hospitalarias en Bellvitge, salidas de ocio o vuelos de madrugada.',
    },
    {
      q: '¿Cómo reservo un taxi para los eventos de Fira Barcelona Gran Via?',
      a: 'Puedes escribirnos con antelación por WhatsApp indicando el día, la hora y el hotel o pabellón de recogida. Ofrecemos servicio prioritario para congresistas de eventos de referencia como el Mobile World Congress, Smart City Expo o Alimentaria.',
    },
    {
      q: '¿Se puede pagar con tarjeta bancaria o Bizum en el taxi?',
      a: 'Todos los taxis de nuestra flota admiten pago seguro con tarjeta (Visa, Mastercard, contactless, Apple Pay y Google Pay), Bizum instantáneo y pago en efectivo.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Como segunda ciudad más poblada de Cataluña y motor económico indispensable del área metropolitana, L'Hospitalet demanda una red de movilidad eficiente, ágil y sin fisuras. Disponer de un <strong>taxi l'hospitalet de llobregat</strong> con disponibilidad inmediata las 24 horas del día garantiza a vecinos, trabajadores y visitantes desplazamientos cómodos, seguros y puntuales en cualquier momento de la semana.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> estamos orgullosos de tener nuestra sede central en el corazón del municipio, concretamente en Passatge de Milans. Esta cercanía nos permite ofrecer los tiempos de respuesta más veloces de toda el área urbana. Si planeas viajar próximamente, no dejes de consultar nuestras guías especializadas sobre el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeropuerto barcelona</a> y las ventajas del <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi barcelona precio fijo</a> sin taxímetro ni sorpresas.
        </p>
      </div>

      {/* H2 1: All Neighbourhoods Covered */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MapPin className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Cobertura integral en todos los barrios con tu taxi l'hospitalet de llobregat</span>
        </h2>
        <p>
          L'Hospitalet se caracteriza por una densa trama urbana y distritos con identidades muy diversas. Nuestro equipo de conductores locales conoce cada callejón, atajo y zona peatonal para llegar hasta tu puerta en tiempo récord:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {/* Bellvitge & Gornal */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-outfit font-bold text-white text-[#ffc247]">
                Bellvitge y Gornal
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#ffc247]/10 text-[#ffc247]">
                Recogida 3-5 min
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#d5c4ad]">
              Cubrimos de manera prioritaria el <strong>Hospital Universitari de Bellvitge</strong>, el <strong>Institut Català d'Oncologia (ICO)</strong> y el campus universitario biomédico. Atendemos altas médicas, consultas programadas y traslados de personal sanitario a cualquier hora del día y la noche. En Gornal, conectamos rápidamente con la estación de ferrocarriles y la Gran Via.
            </p>
          </div>

          {/* Collblanc & La Torrassa */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-outfit font-bold text-white text-[#ffc247]">
                Collblanc y La Torrassa
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#ffc247]/10 text-[#ffc247]">
                Recogida 4-6 min
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#d5c4ad]">
              Barrios limítrofes con Les Corts y Sants. Facilitamos recogidas en las inmediaciones del Camp Nou, Carrer de la Riera Blanca y Plaça del Mercat de Collblanc. Rutas rápidas hacia el centro de Barcelona evitando embotellamientos mediante carriles Bus-Taxi.
            </p>
          </div>

          {/* Santa Eulàlia & Plaça Europa */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-outfit font-bold text-white text-[#ffc247]">
                Santa Eulàlia y Granvia Sud
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#ffc247]/10 text-[#ffc247]">
                Recogida 3-5 min
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#d5c4ad]">
              El polo de mayor crecimiento empresarial y residencial de la ciudad. Cobertura completa en el centro comercial Gran Via 2, las torres corporativas de Plaça d'Europa, Ciutat de la Justícia y Carrer de Santa Eulàlia.
            </p>
          </div>

          {/* Centre, Sanfeliu, Can Serra y Florida */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-outfit font-bold text-white text-[#ffc247]">
                Centre, Pubilla Cases, Florida y Can Serra
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#ffc247]/10 text-[#ffc247]">
                Recogida 4-6 min
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#d5c4ad]">
              Atención directa en la Rambla Just Oliveras, Ajuntament de L'Hospitalet, centro comercial La Farga, Hospital General de L'Hospitalet (Cruz Roja) y Avinguda del Torrent Gornal.
            </p>
          </div>
        </div>
        <p className="text-xs text-[#d5c4ad]">
          También puedes consultar nuestra sección detallada sobre <a href="/taxi-lhospitalet-barcelona" onClick={(e) => handleLinkClick(e, 'barrio-detail', 'taxi-lhospitalet-barcelona')} className="text-[#ffc247] underline font-semibold">nuestra base de taxi en L'Hospitalet</a> en el directorio metropolitano de barrios.
        </p>
      </section>

      {/* H2 2: 24h Availability */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Disponibilidad 24 horas y rapidez de respuesta con taxi l'hospitalet de llobregat</span>
        </h2>
        <p>
          A diferencia del transporte público convencional, que sufre importantes reducciones de frecuencia en horario nocturno o interrupciones de servicio de metro y autobuses, un <strong>taxi l'hospitalet de llobregat</strong> permanece operativo sin descanso.
        </p>
        <p>
          Nuestro sistema de turnos rotativos garantiza que siempre haya vehículos disponibles en las arterias principales de L'Hospitalet: Granvia de L'Hospitalet, Avinguda del Carrilet, Carrer d'Enric Prat de la Riba y Travessia Industrial. Ya sea para llegar a tiempo al primer turno de trabajo matinal, acudir a una urgencia pediátrica o regresar con tranquilidad a tu hogar tras una cena tardía, un taxista oficial te atenderá en minutos.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-4 rounded-xl space-y-1">
            <span className="text-[#ffc247] font-bold text-sm block">Urgencias Hospitalarias</span>
            <p className="text-xs text-[#d5c4ad]">Servicio preferente y puerta a puerta en Bellvitge, ICO y Hospital General.</p>
          </div>
          <div className="bg-[#151619] border border-[#25262c] p-4 rounded-xl space-y-1">
            <span className="text-[#ffc247] font-bold text-sm block">Turnos de Madrugada</span>
            <p className="text-xs text-[#d5c4ad]">Recogidas puntuales de 03:00 a 07:00 h para empleados y viajeros con vuelos tempranos.</p>
          </div>
          <div className="bg-[#151619] border border-[#25262c] p-4 rounded-xl space-y-1">
            <span className="text-[#ffc247] font-bold text-sm block">Reserva Programada</span>
            <p className="text-xs text-[#d5c4ad]">Fija tu hora con antelación por WhatsApp y olvídate de buscar transporte a última hora.</p>
          </div>
        </div>
      </section>

      {/* H2 3: Fira Gran Via Transfers */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Building2 className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Traslados a Fira Gran Via y distrito empresarial en taxi l'hospitalet de llobregat</span>
        </h2>
        <p>
          L'Hospitalet alberga el recinto de congresos y convenciones más moderno y concurrido del sur de Europa: <strong>Fira de Barcelona Gran Via</strong>. Este macrocomplejo acoge acontecimientos mundiales como el Mobile World Congress (MWC), Alimentaria, Hostelco e infinidad de cumbres médicas y tecnológicas.
        </p>
        <p>
          El colapso de las líneas de metro y las largas colas de espera en los accesos feriales son habituales durante las grandes ferias. Contar con un <strong>taxi l'hospitalet de llobregat</strong> contratado previamente te permite acceder por carriles exclusivos y llegar directamente a los accesos oficiales de Carrer del Foc o Avinguda Joan Carles I.
        </p>
        <div className="bg-[#151619] border border-[#25262c] p-5 rounded-2xl space-y-2">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#ffc247]" />
            <span>Ventajas corporativas para empresas y ejecutivos:</span>
          </h4>
          <ul className="text-xs sm:text-sm text-[#d5c4ad] space-y-1.5 list-disc list-inside">
            <li>Facturación oficial mensual con CIF para contabilidad y deducción de IVA de empresa.</li>
            <li>Recogidas concertadas en hoteles de Plaça Europa: Hotel Porta Fira, Renaissance Barcelona Fira, AC Hotel Som y Eurohotel Gran Via.</li>
            <li>Monovolúmenes y berlinas de gran capacidad para grupos de trabajo y material audiovisual.</li>
          </ul>
        </div>
      </section>

      {/* H2 4: Airport Connection */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Plane className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Conexión exprés al aeropuerto El Prat con taxi l'hospitalet de llobregat en 10 minutos</span>
        </h2>
        <p>
          Una de las mayores ventajas de residir o trabajar en L'Hospitalet es su cercanía geográfica al Aeropuerto Josep Tarradellas Barcelona-El Prat. Mientras que un trayecto desde barrios del norte de Barcelona puede demorar más de 35 minutos, desde Bellvitge o Plaça Europa el trayecto en <strong>taxi l'hospitalet de llobregat</strong> requiere tan solo entre 10 y 14 minutos por la autovía C-31 directa.
        </p>
        <p>
          Olvídate de cargar con maletas por los andenes de la línea 9 de metro o hacer transbordos interminables. Tu taxista te recogerá en el portal de tu vivienda, acomodará tu equipaje en el maletero y te depositará exactamente en la puerta de la terminal que te corresponda:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm pt-1">
          <li className="p-3.5 rounded-xl bg-[#151619] border border-[#25262c]">
            <strong className="text-white block mb-1">Terminal T1 (Vuelos Nacionales e Intercontinentales)</strong>
            <span>Tiempo de viaje: 11 - 15 min. Acceso directo a salidas en Planta 3.</span>
          </li>
          <li className="p-3.5 rounded-xl bg-[#151619] border border-[#25262c]">
            <strong className="text-white block mb-1">Terminal T2 (Ryanair, EasyJet, Wizz Air)</strong>
            <span>Tiempo de viaje: 9 - 12 min. Llegada directa frente a las terminales T2A, T2B o T2C.</span>
          </li>
        </ul>
      </section>

      {/* H2 5: WhatsApp Booking */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-[#25D366] shrink-0" />
          <span>Cómo solicitar tu taxi l'hospitalet de llobregat de forma inmediata por WhatsApp</span>
        </h2>
        <p>
          La agilidad es esencial en nuestro servicio diario. Por eso hemos simplificado al máximo la contratación de tu <strong>taxi l'hospitalet de llobregat</strong>. Basta con un simple mensaje de WhatsApp al número <strong>+34 687 71 84 47</strong>:
        </p>
        <ol className="space-y-3 pt-1 text-xs sm:text-sm text-[#d5c4ad]">
          <li className="p-3.5 rounded-xl bg-[#151619] border border-[#25262c] flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[#ffc247] text-[#412d00] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
            <div>
              <strong className="text-white">Envía la calle y número o tu ubicación actual:</strong>
              <p>Indícanos dónde te encuentras en L'Hospitalet y el destino de tu viaje (aeropuerto, estación de tren, centro médico o trabajo).</p>
            </div>
          </li>
          <li className="p-3.5 rounded-xl bg-[#151619] border border-[#25262c] flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[#25D366] text-black font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
            <div>
              <strong className="text-white">Confirmación en 30 segundos:</strong>
              <p>Te indicamos el vehículo asignado, el tiempo de llegada y el importe cerrado orientativo si lo solicitas de antemano.</p>
            </div>
          </li>
          <li className="p-3.5 rounded-xl bg-[#151619] border border-[#25262c] flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[#ffc247] text-[#412d00] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
            <div>
              <strong className="text-white">Viaja seguro con conductor profesional:</strong>
              <p>Sube al taxi en tu portal y abona el trayecto como prefieras al finalizar (tarjeta, Bizum o efectivo).</p>
            </div>
          </li>
        </ol>
      </section>

      {/* Frequently Asked Questions */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h3 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-[#ffc247]" />
          <span>Preguntas frecuentes sobre el taxi en L'Hospitalet de Llobregat</span>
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/20 border border-[#ffc247]/40 text-[#ffc247] text-xs font-mono font-bold uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sede Central en Passatge de Milans</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-outfit font-black text-white">
            Pide tu Taxi en L'Hospitalet de Llobregat Ahora
          </h3>
          <p className="text-sm sm:text-base text-[#d5c4ad]">
            Vehículo asignado en 3 a 5 minutos en cualquier barrio. Escríbenos o llámanos directamente sin esperas telefónicas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            id="cta-blog2-whatsapp-btn"
            href="https://wa.me/34687718447?text=%C2%A1Hola!%20Necesito%20un%20taxi%20en%20L%27Hospitalet%20de%20Llobregat."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-black" />
            <span>Pedir Taxi por WhatsApp al +34 687 71 84 47</span>
          </a>
          <a
            id="cta-blog2-call-btn"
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
