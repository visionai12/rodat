import React, { useState } from 'react';
import {
  Trophy,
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
  Sparkles,
  ArrowRight,
  Flame,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiCampNouProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiCampNou: React.FC<ArticleTaxiCampNouProps> = ({ onNavigate }) => {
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
      q: '¿Dónde te deja el taxi al ir a un partido en el Spotify Camp Nou o en el Estadi Olímpic de Montjuïc?',
      a: 'Para el Camp Nou (Les Corts), los accesos más cómodos en taxi son por Avinguda de Joan XXIII, Carrer d’Arístides Maillol o Travessera de les Corts. Para el Estadi Olímpic Lluís Companys (Montjuïc), el tráfico privado está restringido en días de partido o concierto, pero el taxi oficial tiene autorización especial de la Guàrdia Urbana para acceder hasta la Avinguda de l’Estadi y Carrer del Foc.',
    },
    {
      q: '¿Cómo salir en taxi después de un partido multitudinario o un macroconcierto?',
      a: 'Al finalizar un evento con 50.000 a 80.000 asistentes, las salidas del estadio sufren colapso peatonal. Recomendamos descender a pie unos 5-8 minutos hacia Plaça d’Espanya o Plaça d’Europa (L’Hospitalet) o hacia Carles III / Collblanc, donde tu taxi reservado te recogerá en un punto despejado acordado previamente por WhatsApp.',
    },
    {
      q: '¿Cuánto cuesta un taxi desde el centro de Barcelona o el Aeropuerto al estadio?',
      a: 'Desde Plaça Catalunya o Passeig de Gràcia al Camp Nou o Montjuïc, el coste suele oscilar entre 12€ y 18€. Desde el Aeropuerto El Prat directo al Camp Nou o Montjuïc, la tarifa media ronda los 24€ - 30€ (suplemento de aeropuerto incluido).',
    },
    {
      q: '¿Puedo reservar taxi con antelación para la salida nocturna de un concierto?',
      a: 'Sí. Puedes facilitar la hora estimada de finalización del concierto o partido a RodaTaxi. Nuestro conductor monitorizará la hora real de cierre y se coordinará contigo por mensajería para encontrarte sin agobios.',
    },
    {
      q: '¿Los taxis disponen de sillas o espacio para banderas y material de animación?',
      a: 'Sí, disponemos de maleteros amplios e incluso furgonetas monovolumen para peñas barcelonistas y grupos que lleven pancartas, bombos o material de animación homologado.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Asistir a un gran evento deportivo del FC Barcelona o vibrar en macroconciertos internacionales en el <strong>Spotify Camp Nou</strong> o en el <strong>Estadi Olímpic Lluís Companys (Montjuïc)</strong> es una de las experiencias más electrizantes de Barcelona. Sin embargo, la movilidad antes y después del pitido final o del último bis puede convertirse en una pesadilla de aglomeraciones en el metro. Contar con un <strong>taxi camp nou barcelona</strong> organizado es la clave para disfrutar de principio a fin.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> somos especialistas en la zona limítrofe entre Les Corts, Montjuïc y L'Hospitalet. Si necesitas enlazar tras el partido con la estación de tren, revisa la información de <a href="/blog/taxi-barcelona-estacion-sants" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-estacion-sants')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi en Estación de Sants</a> o consulta el traslado en <a href="/blog/taxi-gran-capacitat-barcelona-7-8-places" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-gran-capacitat-barcelona-7-8-places')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi monovolumen para grupos</a>.
        </p>
      </div>

      {/* H2: Camp Nou vs Estadi Olimpic */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Trophy className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Llegar y salir en taxi: Spotify Camp Nou vs Estadi Olímpic Montjuïc</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Les Corts · Avinguda Joan XXIII
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Spotify Camp Nou (Templo Blaugrana)</h3>
            <p className="text-sm text-[#d5c4ad]">
              Rodeado de amplias avenidas (Travessera de les Corts, Carles III, Arístides Maillol). Cuenta con paradas de taxi en las inmediaciones y rápida salida hacia L'Hospitalet y Ronda de Dalt.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Punto de bajada recomendado: Joan XXIII con Menéndez Pelayo</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Tiempo al Aeropuerto El Prat: 15 - 20 minutos directos</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Montjuïc · Passeig Olímpic
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Estadi Olímpic Lluís Companys & Palau Sant Jordi</h3>
            <p className="text-sm text-[#d5c4ad]">
              Ubicado en lo alto de la montaña de Montjuïc. El tráfico de vehículos particulares se corta horas antes, pero los taxis oficiales tienen autorización de paso prioritario.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Acceso exclusivo autorizado para taxis oficiales hasta Avinguda de l'Estadi</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Evita la dura subida a pie o las colas masivas del funicular</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Consejos para no quedarse atrapado */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Flame className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Estrategia de recogida post-partido o concierto sin colapso</span>
        </h2>
        <p>
          La regla de oro para una salida impecable: coordinar un punto de encuentro situado a 300-500 metros del epicentro de las masas:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h4 className="text-white font-bold text-sm">1. Contacto por WhatsApp</h4>
            <p className="text-xs text-[#d5c4ad]">
              Al terminar el evento, envíanos un mensaje con tu ubicación en tiempo real para que el taxista se acerque al punto más despejado.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h4 className="text-white font-bold text-sm">2. Puntos Despejados</h4>
            <p className="text-xs text-[#d5c4ad]">
              En Montjuïc, baja hacia Carrer del Foc o Plaça d'Espanya; en Camp Nou, camina hacia Gran Via Carles III o Riera Blanca.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h4 className="text-white font-bold text-sm">3. Regreso Seguro</h4>
            <p className="text-xs text-[#d5c4ad]">
              Viaja directo a casa o al hotel sin depender de metros saturados o autobuses lanzadera donde no cabe un alfiler.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntas frecuentes sobre el taxi en Camp Nou y Montjuïc</span>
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
          ¿Tienes entradas para el Barça o un macroconcierto en Barcelona?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Asegura tu taxi de ida y vuelta con RodaTaxi. Sin colas en el metro y con recogida coordinada a la salida del recinto.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20para%20el%20estadio%20(Camp%20Nou%20/%20Montjuïc)"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Reservar taxi por WhatsApp</span>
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
