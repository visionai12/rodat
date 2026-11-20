import React, { useState } from 'react';
import {
  Users,
  Luggage,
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
  Baby,
  Plane,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiGranCapacitatProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiGranCapacitat: React.FC<ArticleTaxiGranCapacitatProps> = ({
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
      q: 'Quantes places homologades tenen els taxis de gran capacitat a Barcelona?',
      a: 'A la flota de l’Àrea Metropolitana de Barcelona (AMB), els vehicles monovolum i furgonetes homologades ofereixen fins a 6, 7 o 8 places de passatgers (a més del conductor). Són models com Mercedes-Benz Classe V / Vito, Volkswagen Caravelle o Toyota Proace Verso.',
    },
    {
      q: 'Hi ha algun suplement per viatjar més de 4 persones?',
      a: 'Segons la normativa oficial de tarifes de l’AMB, quan viatgen més de 4 passatgers (5 a 8 places ocupades), s’aplica un suplement regulat de 4,50€ sobre l’import del servei. Això resulta immensament més econòmic que contractar dos taxis independents de 4 places.',
    },
    {
      q: 'Cabran totes les nostres maletes grans per anar a l’Aeroport o al Port de Creuers?',
      a: 'Sí. Aquests vehicles estan concebuts específicament per a grups amb equipatge nombrós: poden transportar còmodament entre 6 i 10 maletes grans sense envair l’espai dels seients dels passatgers.',
    },
    {
      q: 'Puc demanar cadireta infantil per a nens o nadons?',
      a: 'Sí, a RodaTaxi disposem de sistemes de retenció infantil (Grup 0+, 1, 2 i 3 / alçadors). Només has d’especificar l’edat i pes aproximat dels infants en fer la reserva prèvia per WhatsApp per portar-la degudament instal·lada.',
    },
    {
      q: 'Amb quant de temps d’antelació he de reservar un taxi de 7 o 8 places?',
      a: 'Atès que el nombre de furgonetes de 7 i 8 places a la flota és més reduït que els turismes estàndard, recomanem reservar amb un mínim de 12 a 24 hores d’antelació, especialment en caps de setmana i temporada alta de creuers.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Planificar un viatge familiar o un desplaçament en grup per Barcelona o l’àrea metropolitana sol plantejar el mateix dilema: haver de coordinar dos vehicles diferents, pagar el doble de trajectes o patir per encabir l’equipatge al maleter. La solució ideal és reservar un <strong>taxi de gran capacitat a Barcelona de 7 o 8 places</strong>: espaiós, homologat i amb la màxima seguretat reglamentària.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> posem a la teva disposició una flota de monovolums d'última generació. Si viatges a l'aeroport, consulta la nostra secció de <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeroport de Barcelona</a> o descobreix les tarifes oficials a la guia de <a href="/blog/tarifes-taxi-barcelona-aeroport-el-prat" onClick={(e) => handleLinkClick(e, 'blog', 'tarifes-taxi-barcelona-aeroport-el-prat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">tarifes de taxi 2026</a>.
        </p>
      </div>

      {/* H2: Avantatges per a famílies i grups */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Users className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Per què escollir un monovolum o furgoneta taxi en lloc de dos taxis convencionals?</span>
        </h2>
        <p>
          L'elecció d'un vehicle de gran capacitat no només aporta una comoditat superior, sinó que suposa un estalvi econòmic directe i una logística molt més senzilla:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Estalvi del 40% al 50%</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              En lloc de pagar dues baixades de bandera, dos recorreguts sencers i dos suplements d'aeroport o estació, només pagues un viatge amb el mòdic suplement de places extres de l'AMB (4,50€).
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Tots Junts, Mateix Trajecte</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Cap membre del grup es perd pel camí ni arriba a deshora. Sortiu i arribeu al mateix instant a la terminal d'embarcament de l'Aeroport o al moll de creuers.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <Luggage className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Maleter XL Sense Límits</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Capacitat per a 6-10 maletes de viatge, cotxets de nadó plegats, bosses de golf, taules de surf o cadires de rodes plegables amb total folgança.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Comparativa de costos */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <CreditCard className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Comparativa econòmica: 1 Taxi de 7-8 places vs 2 Taxis estàndard</span>
        </h2>
        <p>
          Observa l'estalvi real per a un trajecte típic des del centre de Barcelona o L'Hospitalet cap a la Terminal 1 de l'Aeroport del Prat per a un grup de 6 persones:
        </p>

        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Trajecte Plaça Catalunya → Aeroport T1 (6 passatgers)</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Opció de Transport</th>
                  <th className="pb-3 pr-4">Vehicles</th>
                  <th className="pb-3 pr-4">Suplements AMB</th>
                  <th className="pb-3">Cost Total Aproximat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr className="bg-[#ffc247]/5">
                  <td className="py-3.5 pr-4 font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                    <span>1 Taxi 7-8 Places RodaTaxi</span>
                  </td>
                  <td className="py-3.5 pr-4 text-white">1 Furgoneta XL</td>
                  <td className="py-3.5 pr-4">Aeroport (4,60€) + Places extres (4,50€)</td>
                  <td className="py-3.5 text-[#25D366] font-extrabold text-sm sm:text-base">
                    38€ - 44€ total
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-white">2 Taxis convencionals (3 pax cadascun)</td>
                  <td className="py-3.5 pr-4">2 Turismes</td>
                  <td className="py-3.5 pr-4">2x Aeroport (9,20€)</td>
                  <td className="py-3.5 text-red-400 font-bold">
                    66€ - 76€ total (33€-38€ per taxi)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-[#1b1b1f] border-t border-[#25262c] text-xs text-[#d5c4ad] flex items-center justify-between">
            <span>Estalvi directe per a la teva família o grup:</span>
            <span className="text-[#ffc247] font-bold text-sm">Fins a 32€ d'estalvi net!</span>
          </div>
        </div>
      </section>

      {/* H2: Opcions Especials: Nens i Mobilitat */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Baby className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Equipament familiar: cadiretes de nadó i alçadors homologats</span>
        </h2>
        <p>
          La seguretat dels més petits és la nostra màxima prioritat. Tot i que a l'entorn estrictament urbà la llei eximeix el taxi de portar cadiretes infantils, per a trajectes d'autovia o rondes cap a l'Aeroport o platges del Baix Llobregat recomanem sempre viatjar amb sistema de retenció homologat:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h4 className="text-white font-bold text-sm">Grup 0 / 1 (Fins a 18 kg)</h4>
            <p className="text-xs text-[#d5c4ad]">
              Cadires en sentit contrari a la marxa o en sentit de la marxa amb arnés de 5 punts per a nadons i nens petits.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <h4 className="text-white font-bold text-sm">Grup 2 / 3 (De 15 a 36 kg)</h4>
            <p className="text-xs text-[#d5c4ad]">
              Alçadors amb guia de cinturó de seguretat per a nens de més de 4 anys fins a 135 cm d'alçada.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre els taxis de gran capacitat</span>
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
          Sou més de 4 persones o porteu molt d'equipatge?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva amb antelació el teu taxi monovolum de 7 o 8 places a Barcelona o L'Hospitalet i viatja amb total tranquil·litat.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20un%20taxi%20de%20gran%20capacitat%20(7-8%20places)"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Reserva per WhatsApp al +34 687 71 84 47</span>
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
