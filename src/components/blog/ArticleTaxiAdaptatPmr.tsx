import React, { useState } from 'react';
import {
  Accessibility,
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
  Heart,
  Sparkles,
  ArrowRight,
  Plane,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiAdaptatPmrProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiAdaptatPmr: React.FC<ArticleTaxiAdaptatPmrProps> = ({ onNavigate }) => {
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
      q: 'Té algun cost addicional sol·licitar un taxi adaptat per a cadira de rodes (Eurotaxi)?',
      a: 'No. Per llei i normativa estricta de l’Àrea Metropolitana de Barcelona (AMB), els taxis adaptats per a Persones amb Mobilitat Reduïda (PMR) apliquen exactament les mateixes tarifes oficials que qualsevol taxi convencional. Està absolutament prohibit aplicar cap suplement pel desplegament de la rampa o l’ancoratge de la cadira.',
    },
    {
      q: 'El viatger pot viatjar assegut a la seva pròpia cadira de rodes durant el trajecte?',
      a: 'Sí. Els vehicles Eurotaxi estan homologats amb rampa posterior d’accés suau i sistemes de subjecció de 4 punts amb cinturó de seguretat especial per al passatger, complint amb la norma de seguretat europea UNE 26494.',
    },
    {
      q: 'Quants acompanyants poden viatjar al mateix vehicle?',
      a: 'Segons el model del vehicle adaptat, poden viatjar entre 3 i 5 acompanyants a més del viatger en cadira de rodes, a més d’espai addicional per a equipatge.',
    },
    {
      q: 'Amb quanta antelació cal reservar un taxi adaptat a Barcelona o L’Hospitalet?',
      a: 'Tot i que disposem de vehicles en rotació diària, el nombre de llicències d’Eurotaxi és limitat. Per a trasllats a l’Aeroport del Prat, visites mèdiques a Bellvitge o cites programades, recomanem reservar amb un mínim de 4 a 12 hores d’antelació per WhatsApp.',
    },
    {
      q: 'Feu trasllats adaptats per a esdeveniments, casaments o turisme accessible?',
      a: 'Sí. Donem servei a ciutadans i turistes que visiten Barcelona per conèixer monuments accessibles (Sagrada Família, Park Güell, Passeig de Gràcia) o assistir a congressos a Fira Gran Via amb total comoditat.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Garantir l'accessibilitat universal és un compromís cívic i professional irrenunciable. Per a usuaris de cadira de rodes elèctrica o manual, persones grans o ciutadans en recuperació postoperatòria, el servei d'<strong>Eurotaxi o taxi adaptat PMR a Barcelona i L'Hospitalet</strong> representa la llibertat de moure's amb dignitat, confort i màxima seguretat reglamentària.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> comptem amb vehicles adaptats amb rampa d'accés posterior suau i ancoratges homologats. Si necessites un trasllat sanitari a centres hospitalaris, revisa la nostra guia de <a href="/blog/taxi-hospital-bellvitge-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-hospital-bellvitge-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi a l'Hospital de Bellvitge</a> o consulta la informació d'enllaços a l'<a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">Aeroport del Prat</a>.
        </p>
      </div>

      {/* H2: Característiques de l'Eurotaxi */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Accessibility className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Com és un taxi adaptat homologat per l’Institut Metropolità del Taxi?</span>
        </h2>
        <p>
          A diferència d'un vehicle particular adaptat, un Eurotaxi de la flota pública metropolitana compleix exigents normatives europees de seguretat i espai interior:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Rampa Posterior Integrada</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Rampa abatible lleugera amb pendent suau que permet l'ingrés directe de la cadira de rodes des del nivell del carrer o vorera sense esforços ni trasllats traumàtics de seient.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Ancoratges de 4 Punts</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Sistemes de fixació d'alta resistència al xassís del vehicle més cinturó de seguretat de 3 punts homologat que subjecta fermament el passatger durant tot el viatge.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Tarifa Oficial sense Recàrrecs</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              La legislació espanyola i metropolitana prohibeix qualsevol discriminació de preu: pagaràs exactament el mateix que en un taxi estàndard.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Serveis habituals de PMR */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Serveis adaptats més habituals a Barcelona i L'Hospitalet</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl p-5 sm:p-6 space-y-4">
          <ul className="text-xs sm:text-sm text-[#d5c4ad] space-y-3">
            <li className="flex items-start gap-3 border-b border-[#25262c] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Trasllats Mèdics i Rehabilitació:</strong> Desplaçaments puntuals o diaris a hospitals (Bellvitge, Clínic, Vall d’Hebron, Sant Pau, Guttmann) amb ajuda del conductor per a l'embarcament.
              </div>
            </li>
            <li className="flex items-start gap-3 border-b border-[#25262c] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Enllaç Aeroport Josep Tarradellas (T1 / T2):</strong> Recollida i entrega directament al punt d’atenció de mobilitat reduïda “Sin Barreras” d’AENA.
              </div>
            </li>
            <li className="flex items-start gap-3 border-b border-[#25262c] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Estació de Sants (Servei Renfe Atendo):</strong> Connexió porta a porta amb el servei d'assistència a viatgers amb discapacitat d’Adif / Renfe.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Turisme Accessible i Famílies:</strong> Rutes adaptades per a visitar museus, monuments i restaurants de la ciutat en companyia dels teus familiars en un sol vehicle.
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre l’Eurotaxi i transport adaptat</span>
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
          Necessites reservar un taxi adaptat PMR a Barcelona o L'Hospitalet?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Escriu-nos per WhatsApp al +34 687 71 84 47 amb el teu horari i adreça. Rebràs confirmació immediata del servei adaptat al mateix preu oficial.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20reservar%20un%20Eurotaxi%20/%20taxi%20adaptat%20PMR"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Reserva Eurotaxi per WhatsApp</span>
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
