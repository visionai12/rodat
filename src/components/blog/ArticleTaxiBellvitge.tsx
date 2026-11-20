import React, { useState } from 'react';
import {
  HeartPulse,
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
  Building2,
  Activity,
  Sparkles,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiBellvitgeProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiBellvitge: React.FC<ArticleTaxiBellvitgeProps> = ({ onNavigate }) => {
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
      q: 'On es troba la parada oficial de taxi a l’Hospital Universitari de Bellvitge?',
      a: 'L’Hospital de Bellvitge disposa de dues parades oficials principals: una davant de l’entrada principal de Consultes Externes i Hospitalització (Carrer Feixa Llarga), i una altra just davant de la porta del Servei d’Urgències. Ambdues compten amb accés directe per a vehicles adaptats.',
    },
    {
      q: 'Quant triga un taxi de RodaTaxi en arribar a Bellvitge o a l’ICO?',
      a: 'Com que tenim la nostra base operativa al Passatge de Milans (a menys d’1 km del complex sanitari), el temps mitjà de recollida a l’Hospital de Bellvitge i a l’Institut Català d’Oncologia (ICO Duran i Reynals) és de només 3 a 5 minuts des de la trucada o confirmació per WhatsApp.',
    },
    {
      q: 'Es pot programar la recollida d’un pacient que rep l’alta hospitalària?',
      a: 'I tant. Pots reservar amb antelació indicant l’hora prevista de l’alta mèdica i el pavelló. Si el pacient necessita vehicle adaptat o un maleter ampli per a cadira de rodes plegable, n’hi ha prou amb indicar-ho.',
    },
    {
      q: 'Quant costa aproximadament un taxi des de Bellvitge a l’Aeroport del Prat o al centre de Barcelona?',
      a: 'Fins a l’Aeroport Josep Tarradellas Barcelona-El Prat (T1 o T2), el trajecte directe per l’autovia C-31 dura només 8-10 minuts i sol costar entre 18€ i 24€ (suplement d’aeroport inclòs). Fins al centre de Barcelona (Plaça Catalunya / Eixample), el cost aproximat és de 16€ a 22€.',
    },
    {
      q: 'Es pot pagar amb targeta sanitària de mútua o s’emet factura per reemborsament?',
      a: 'Els taxis oficials emeten factura oficial amb IVA i dades fiscals completes, que és el document vàlid que exigeixen les mútues d’assegurances mèdiques i serveis socials per sol·licitar el reemborsament de desplaçaments sanitaris.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          L'<strong>Hospital Universitari de Bellvitge</strong> i l'<strong>Institut Català d'Oncologia (ICO Duran i Reynals)</strong> formen un dels complexos hospitalaris de referència més avançats de Catalunya. Quan es tracta de visites mèdiques, tractaments periòdics, altes clíniques o urgències nocturnes, disposar d'un <strong>taxi a l'hospital de bellvitge</strong> ràpid i empàtic és vital per a pacients i familiars.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a>, gràcies a la nostra base central a Passatge de Milans (L'Hospitalet), oferim la resposta més immediata de la zona: recollida garantida en <strong>3-5 minuts</strong> a qualsevol porta del complex. Consulta també la nostra informació sobre el <a href="/blog/taxi-lhospitalet-de-llobregat" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-lhospitalet-de-llobregat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi a L'Hospitalet 24h</a> o el servei de <a href="/blog/taxi-nocturn-barcelona-caps-de-setmana" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-nocturn-barcelona-caps-de-setmana')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi nocturn d'urgències</a>.
        </p>
      </div>

      {/* H2: Punts de recollida a Bellvitge */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MapPin className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Portes d’accés i parades oficials al recinte sanitari de Bellvitge</span>
        </h2>
        <p>
          El campus de Ciències de la Salut de Bellvitge compta amb diversos pavellons i accessos diferents. Conèixer la porta exacta facilita que el taxista t'esperi a peu pla:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Porta d’Urgències · Carrer Feixa Llarga
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Servei d’Urgències Mèdiques (24h)</h3>
            <p className="text-sm text-[#d5c4ad]">
              Accés prioritari per a altes nocturnes o emergències imprevistes. La parada es troba immediatament al costat del control d’ambulàncies i la sala d’espera d’urgències.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Temps de resposta RodaTaxi: 3 - 5 minuts garantits</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Conductors amb suport per a mobilitat reduïda</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              ICO Duran i Reynals · Granvia de l’Hospitalet
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Institut Català d’Oncologia</h3>
            <p className="text-sm text-[#d5c4ad]">
              Situat davant de la Granvia, a tocar de l’hotel Hesperia Tower. Recollides programades per a pacients de tractament oncològic, quimioteràpia o radioteràpia.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Vehicles nets, climatitzats i conducció suau i prudent</span>
              </li>
              <li className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Factura detallada per a tramitació amb mútues sanitàries</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Temps de viatge i tarifes */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Activity className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Trajectes freqüents des de l’Hospital de Bellvitge i preus orientatius</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Tarifes AMB des de Bellvitge / ICO</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Destinació</th>
                  <th className="pb-3 pr-4">Temps aproximat</th>
                  <th className="pb-3 pr-4">Via d’accés</th>
                  <th className="pb-3">Cost Estimat (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeroport El Prat (T1 / T2)</td>
                  <td className="py-3 pr-4">8 - 12 min</td>
                  <td className="py-3 pr-4">C-31 directa</td>
                  <td className="py-3 text-[#ffc247] font-bold">18€ - 24€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Estació de Sants (AVE)</td>
                  <td className="py-3 pr-4">10 - 15 min</td>
                  <td className="py-3 pr-4">Granvia / Riera Blanca</td>
                  <td className="py-3 text-[#ffc247] font-bold">14€ - 18€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Hospital de Sant Joan de Déu</td>
                  <td className="py-3 pr-4">7 - 10 min</td>
                  <td className="py-3 pr-4">Ronda de Dalt (B-20)</td>
                  <td className="py-3 text-[#ffc247] font-bold">12€ - 16€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Plaça Catalunya / Eixample</td>
                  <td className="py-3 pr-4">12 - 18 min</td>
                  <td className="py-3 pr-4">Gran Via de les Corts Catalanes</td>
                  <td className="py-3 text-[#ffc247] font-bold">16€ - 22€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Cornellà / Esplugues / Sant Boi</td>
                  <td className="py-3 pr-4">6 - 10 min</td>
                  <td className="py-3 pr-4">C-245 / Autovia</td>
                  <td className="py-3 text-[#ffc247] font-bold">10€ - 15€</td>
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
          <span>Preguntes freqüents sobre el taxi a l’Hospital de Bellvitge</span>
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
          Ets a l'Hospital de Bellvitge o a l'ICO i necessites un taxi ara?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Tenim la base a 3 minuts. Truca o escriu-nos per WhatsApp i tindràs el taxi esperant-te a la porta d'urgències o consultes.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20un%20taxi%20a%20l'Hospital%20de%20Bellvitge"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Demanar per WhatsApp al +34 687 71 84 47</span>
          </a>
          <a
            href="tel:+34687718447"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] font-bold text-xs sm:text-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Trucar ara (3-5 min)</span>
          </a>
        </div>
      </div>
    </div>
  );
};
