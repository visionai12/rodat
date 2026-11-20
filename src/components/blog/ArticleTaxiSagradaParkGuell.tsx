import React, { useState } from 'react';
import {
  Landmark,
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
  Camera,
  Sparkles,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiSagradaParkGuellProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiSagradaParkGuell: React.FC<ArticleTaxiSagradaParkGuellProps> = ({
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
      q: '¿Cuánto cuesta un taxi desde la Sagrada Família al Park Güell?',
      a: 'El trayecto en taxi oficial entre la Sagrada Família y el Park Güell suele costar entre 11€ y 15€ según la densidad del tráfico y el punto de acceso al parque. Es un recorrido de aproximadamente 3,5 km que se realiza en unos 12 a 15 minutos.',
    },
    {
      q: '¿Por qué no es recomendable ir en metro de la Sagrada Família al Park Güell?',
      a: 'No existe conexión directa de metro entre ambos monumentos (obliga a transbordar entre L2/L5 y L3). Además, las paradas de metro más cercanas (Lesseps o Vallcarca) obligan a subir una pendiente muy pronunciada de casi 20 minutos a pie bajo el sol, mientras que el taxi te deja exactamente en la entrada superior (Carretera del Carmel) a nivel llano.',
    },
    {
      q: '¿Dónde están las paradas oficiales de taxi en la Sagrada Família?',
      a: 'En las inmediaciones de la Basílica de la Sagrada Família hay paradas oficiales en Carrer de Mallorca con Carrer de la Marina (frente a la Fachada del Nacimiento) y en Carrer de Sardenya.',
    },
    {
      q: '¿Cuál es la mejor puerta de acceso para que el taxi te deje en el Park Güell?',
      a: 'La mejor entrada para acceder en taxi es el acceso de Carretera del Carmel (aparcamiento de autocares y taxis). Entrando por este punto, el acceso a la Zona Monumental y a la famosa plaza de los bancos ondulados de Gaudí es prácticamente plano o en suave bajada, evitando las agotadoras escaleras de la calle Larrard.',
    },
    {
      q: '¿Se puede solicitar un taxi para hacer una ruta por varios monumentos de Gaudí?',
      a: 'Sí, puedes reservar traslados encadenados con RodaTaxi para conectar la Sagrada Família, Park Güell, Casa Batlló, La Pedrera (Casa Milà) e incluso el Mirador de Montjuïc con total comodidad y flexibilidad de horarios.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          La <strong>Basílica de la Sagrada Família</strong> y el <strong>Park Güell</strong> son las dos obras maestras más visitadas de Antoni Gaudí en Barcelona. Al organizar una jornada de turismo, la inmensa mayoría de viajeros combina ambos monumentos el mismo día. Sin embargo, desplazarse entre ellos en transporte público resulta lento y físicamente agotador debido a las empinadas cuestas del distrito de Gràcia. El <strong>taxi de Sagrada Família a Park Güell</strong> es la forma más rápida, barata y cómoda de conectar ambas joyas modernistas en solo 12 minutos.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> te llevamos directo a la puerta llana de Carretera del Carmel para que no subas escaleras con niños o personas mayores. Descubre también nuestras opciones de <a href="/blog/taxi-gran-capacitat-barcelona-7-8-places" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-gran-capacitat-barcelona-7-8-places')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi 7 y 8 plazas para grupos turísticos</a> o consulta cómo moverte hacia el <a href="/blog/taxi-puerto-barcelona-cruceros" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-puerto-barcelona-cruceros')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">puerto de cruceros</a>.
        </p>
      </div>

      {/* H2: El Secreto del Acceso Llano al Park Güell */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Landmark className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>El secreto del acceso en taxi: Carretera del Carmel vs Entrada Principal</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/10 text-[#25D366] text-xs font-mono font-bold">
              Recomendación RodaTaxi · Carretera del Carmel
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Entrada Superior (Acceso Llano Sin Cuestas)</h3>
            <p className="text-sm text-[#d5c4ad]">
              El taxi te deja en la misma parada superior de Carretera del Carmel. Desde allí entras a la Zona Monumental en cota alta y caminas en suave pendiente descendente.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Ideal para personas mayores, familias con carritos de bebé y personas con movilidad reducida</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Llegada directa sin sudor ni cansancio previo a la visita</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-mono font-bold">
              Entrada Inferior · Carrer d'Olot / Larrard
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">La Trampa de la Subida a Pie desde el Metro</h3>
            <p className="text-sm text-[#d5c4ad]">
              Quienes optan por el metro en Lesseps o Vallcarca deben afrontar casi 1 km de empinada cuesta con desniveles superiores al 15% que dejan sin aliento antes de entrar al parque.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-400 shrink-0" />
                <span>Caminata de 20 minutos cuesta arriba con calor en verano</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Ahorra tiempo y energía eligiendo el taxi por solo 12€</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Ruta Modernista Encadenada */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Camera className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Ruta Gaudí en taxi: tiempos y costes entre monumentos</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Trayectos Habituales entre Joyas de Barcelona</h3>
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
                  <td className="py-3 pr-4 font-semibold text-white">Sagrada Família → Park Güell (Ctra. Carmel)</td>
                  <td className="py-3 pr-4">12 - 15 min</td>
                  <td className="py-3 pr-4">3,5 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">11€ - 15€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Park Güell → Casa Batlló / Passeig de Gràcia</td>
                  <td className="py-3 pr-4">15 - 18 min</td>
                  <td className="py-3 pr-4">4,2 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">13€ - 17€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Casa Batlló → Sagrada Família</td>
                  <td className="py-3 pr-4">8 - 12 min</td>
                  <td className="py-3 pr-4">2,3 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">9€ - 12€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Sagrada Família → Mirador de Montjuïc</td>
                  <td className="py-3 pr-4">18 - 25 min</td>
                  <td className="py-3 pr-4">7,8 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">18€ - 24€</td>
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
          <span>Preguntas frecuentes sobre el taxi en la Sagrada Família y Park Güell</span>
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
          ¿Terminando tu visita en la Sagrada Família y vas hacia el Park Güell?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Pide tu taxi en un minuto por WhatsApp y sube directamente a la entrada llana sin cansancio.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20de%20Sagrada%20Família%20al%20Park%20Güell"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Pedir taxi por WhatsApp</span>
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
