import React, { useState } from 'react';
import {
  Ticket,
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
  Users,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiPortAventuraProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiPortAventura: React.FC<ArticleTaxiPortAventuraProps> = ({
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
      q: 'Quant costa un taxi des de l’Aeroport de Barcelona (El Prat) a PortAventura World / Salou?',
      a: 'El preu habitual per a un trasllat directe des de l’Aeroport Josep Tarradellas Barcelona-El Prat (T1 o T2) fins als hotels de PortAventura World o Salou sol rondar entre els 145€ i 175€ en vehicle estàndard (fins a 4 places). Per a furgonetes monovolum de 7 o 8 places, el preu orientatiu se situa entre 185€ i 220€.',
    },
    {
      q: 'Quant dura el trajecte en taxi fins a PortAventura World?',
      a: 'Per l’autopista AP-7 i l’autovia C-31/C-32, el trajecte directe des de l’aeroport dura aproximadament 55 a 65 minuts (uns 95 km de distància). Des del centre de Barcelona, el temps mitjà és d’1 hora i 15 minuts.',
    },
    {
      q: 'Puc demanar cadiretes infantils per a nens en el viatge a PortAventura?',
      a: 'Sens dubte. En ser un destí familiar per excel·lència, a RodaTaxi facilitem cadiretes homologades (Grup 0, 1, 2 o alçadors) sense cost addicional si s’indica en el moment de fer la reserva prèvia per WhatsApp.',
    },
    {
      q: 'Els taxis deixen exactament a la recepció de l’hotel del parc?',
      a: 'Sí. El conductor et deixa a la mateixa porta d’entrada del teu hotel temàtic (Hotel PortAventura, Hotel Gold River, Hotel Colorado Creek, Hotel El Paso, Hotel Caribe o Mansión de Lucy) per fer el check-in sense carregar maletes.',
    },
    {
      q: 'Com puc reservar la tornada des de PortAventura o Salou cap a Barcelona?',
      a: 'Pots contractar el servei d’anada i tornada conjuntament. El dia de tornada, el taxista t’esperarà a l’hora convinguda a la recepció de l’hotel per portar-te de retorn a l’aeroport o al teu domicili.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          <strong>PortAventura World</strong> (amb els seus parcs <em>PortAventura Park</em>, <em>Ferrari Land</em> i <em>Caribe Aquatic Park</em>) i les platges daurades de Salou i Cambrils són la destinació d'oci familiar més important d'Espanya. Després d'aterrar amb nens i maletes a l'Aeroport del Prat, enfrontar-se a trens de mitjana distància amb transbordaments pot esgotar l'energia abans de començar les vacances. El servei de <strong>taxi aeroport barcelona a portaventura salou</strong> garanteix arribar a la porta del teu hotel temàtic en només una hora.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> disposem de vehicles familiars i <a href="/blog/taxi-gran-capacitat-barcelona-7-8-places" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-gran-capacitat-barcelona-7-8-places')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">monovolums de 7 i 8 places</a> amb cadiretes infantils gratuïtes. Consulta també la nostra informació sobre el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi a l'Aeroport del Prat</a> i com sol·licitar un <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">preu tancat per WhatsApp</a>.
        </p>
      </div>

      {/* H2: Comparativa de Transport a PortAventura */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Ticket className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Com anar de Barcelona / Aeroport a PortAventura: Taxi vs Tren i Bus</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#25D366]/10 text-[#25D366] text-xs font-mono font-bold">
              Opció Famílies · Taxi Privat RodaTaxi
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Directe a la Recepció en 55 Minuts</h3>
            <p className="text-sm text-[#d5c4ad]">
              El conductor t'espera a la sortida de la terminal T1 o T2 amb el nom del titular. Carreguem les maletes, instal·lem les cadiretes dels nens i viatgeu còmodament per l'autopista AP-7 sense parades.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Zero estrès amb nens petits o carrets de nadó</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Horari flexible al 100%, 24 hores al dia</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Transport Públic · Rodalies R-17 / Autobús
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Transbordaments i Horaris Limitats</h3>
            <p className="text-sm text-[#d5c4ad]">
              Des de l'aeroport cal agafar primer el tren a Sants o un autobús a Plaça Espanya, i després el tren regional R-17 que té poquíssimes freqüències al dia.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-400 shrink-0" />
                <span>Temps total de viatge: més de 2 hores i 15 minuts</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                <span>L'estació de PortAventura queda allunyada de la majoria d'hotels</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Tarifes i Hotels de PortAventura */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <CreditCard className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Tarifes estimades des de Barcelona i l’Aeroport El Prat</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Rutes a PortAventura World, Salou i Cambrils</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Destinació</th>
                  <th className="pb-3 pr-4">Temps aproximat</th>
                  <th className="pb-3 pr-4">Distància</th>
                  <th className="pb-3">Preu Turisme (1-4 pax)</th>
                  <th className="pb-3">Preu Monovolum (5-8 pax)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeroport El Prat → Hotels PortAventura</td>
                  <td className="py-3 pr-4">55 - 60 min</td>
                  <td className="py-3 pr-4">95 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">145€ - 165€</td>
                  <td className="py-3 text-[#25D366] font-bold">185€ - 210€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeroport El Prat → Salou Platja</td>
                  <td className="py-3 pr-4">58 - 65 min</td>
                  <td className="py-3 pr-4">98 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">150€ - 170€</td>
                  <td className="py-3 text-[#25D366] font-bold">190€ - 215€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeroport El Prat → Cambrils Port</td>
                  <td className="py-3 pr-4">1h 05 min</td>
                  <td className="py-3 pr-4">105 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">160€ - 180€</td>
                  <td className="py-3 text-[#25D366] font-bold">200€ - 225€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Barcelona Centre → PortAventura</td>
                  <td className="py-3 pr-4">1h 15 min</td>
                  <td className="py-3 pr-4">108 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">165€ - 185€</td>
                  <td className="py-3 text-[#25D366] font-bold">210€ - 235€</td>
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
          <span>Preguntes freqüents sobre el taxi a PortAventura i Salou</span>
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
          Aquest any aneu a PortAventura en família?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Comença les vacances sense cues ni maldecaps de tren. Reserva el teu taxi per WhatsApp amb cadiretes incloses i arribada directa a l'hotel.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20vull%20reservar%20un%20taxi%20a%20PortAventura%20/%20Salou"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Consultar tarifa per WhatsApp</span>
          </a>
          <a
            href="tel:+34687718447"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] font-bold text-xs sm:text-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Trucar ara 24h</span>
          </a>
        </div>
      </div>
    </div>
  );
};
