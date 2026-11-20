import React, { useState } from 'react';
import {
  Briefcase,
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
  GraduationCap,
  Sparkles,
  ArrowRight,
  Plane,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiSantCugatProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiSantCugat: React.FC<ArticleTaxiSantCugatProps> = ({ onNavigate }) => {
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
      q: 'Quant costa un taxi de Sant Cugat del Vallès a Barcelona ciutat?',
      a: 'Per la via ràpida dels Túnels de Vallvidrera (C-16), el trajecte des de Sant Cugat fins a la Plaça Catalunya, Sarrià o l’Eixample sol costar entre 28€ i 35€ segons l’horari i el trànsit, arribant en menys de 20 minuts al centre de Barcelona.',
    },
    {
      q: 'Quant costa un taxi des de Sant Cugat o Cerdanyola a l’Aeroport Josep Tarradellas El Prat?',
      a: 'El trajecte interurbà fins a les terminals T1 o T2 de l’aeroport dura aproximadament 25 a 35 minuts (per la Ronda de Dalt o B-30/C-32) amb un cost orientatiu d’entre 45€ i 55€ (suplement d’aeroport inclòs).',
    },
    {
      q: 'Feu recollides d’estudiants i professors al Campus de la UAB a Bellaterra (Cerdanyola)?',
      a: 'I tant. Donem cobertura contínua a totes les facultats, la Vila Universitària i el Parc de Recerca de la Universitat Autònoma de Barcelona (UAB) a Bellaterra, així com al Sincrotró ALBA de Cerdanyola del Vallès.',
    },
    {
      q: 'Teniu servei de facturació per a empreses del Sant Cugat Trade Center i Can Sant Joan?',
      a: 'Sí. Comptem amb convenis corporatius per a companyies ubicades al Parc Empresarial Can Sant Joan, Trade Center i polígons del Vallès, amb facturació mensual unificada i pagament per transferència bancària.',
    },
    {
      q: 'El peatge dels Túnels de Vallvidrera està inclòs en el preu del taxi?',
      a: 'Segons la normativa del taxi, el cost del peatge dels Túnels de Vallvidrera (C-16) s’aplica de forma transparent sobre el taxímetre, o bé s’integra en el pressupost tancat si el client sol·licita tarifa de preu fix per WhatsApp.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          <strong>Sant Cugat del Vallès</strong> i <strong>Cerdanyola del Vallès</strong> representen un dels pols tecnològics, universitaris i residencials més prestigiosos de Catalunya. Amb seus corporatives multinacionals a <em>Can Sant Joan</em>, el <em>Parc de la Sinia</em>, el <em>Sincrotró ALBA</em> i el campus principal de la <em>Universitat Autònoma de Barcelona (UAB) a Bellaterra</em>, disposar d'un servei fiable de <strong>taxi Sant Cugat</strong>, <strong>taxi Sant Cugat Barcelona</strong> i <strong>taxi Cerdanyola del Vallès</strong> és clau per moure's sense retards.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> cobrim trasllats d'alta freqüència entre el Vallès, Barcelona i l'aeroport les 24 hores. Si el teu trasllat és cap a la terminal aèria, consulta la nostra guia de <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeroport Barcelona T1 T2</a> o coneix els avantatges del <a href="/blog/taxi-empreses-facturacio-amb-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-empreses-facturacio-amb-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi per a empreses i compte corporatiu</a>.
        </p>
      </div>

      {/* H2: Connexió Túnels de Vallvidrera */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Briefcase className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Connexió ràpida per Túnels de Vallvidrera: Sant Cugat a Barcelona en 18 minuts</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Sant Cugat · Parcs Empresarials
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Can Sant Joan, Trade Center i Mirasol</h3>
            <p className="text-sm text-[#d5c4ad]">
              Recollida puntual a seus d'empreses tecnològiques, farmacèutiques i financeres. Conductors amb vehicle híbrid/eco, climatització i discreció per a viatges corporatius.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Temps a Sarrià / Diagonal: 15 - 20 minuts directes</span>
              </li>
              <li className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Factura oficial detallada per a despeses d'empresa</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Cerdanyola · UAB Bellaterra
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Universitat Autònoma i Sincrotró ALBA</h3>
            <p className="text-sm text-[#d5c4ad]">
              Desplaçaments per a investigadors, professors visitants i estudiants cap a congressos, estacions d'AVE a Sants o vols a l'Aeroport Josep Tarradellas.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Accés directe a la Vila Universitària i facultats</span>
              </li>
              <li className="flex items-center gap-2">
                <Plane className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>Enllaç sense transbordaments a l'Aeroport en 30 minuts</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Taula de Rutes i Tarifes */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Taula de temps i tarifes des de Sant Cugat i Cerdanyola</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Trajectes Freqüents Vallès Occidental → Barcelona / Aeroport</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Trajecte</th>
                  <th className="pb-3 pr-4">Temps aproximat</th>
                  <th className="pb-3 pr-4">Via d'accés</th>
                  <th className="pb-3">Preu Estimat (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Sant Cugat → Barcelona (Plaça Catalunya)</td>
                  <td className="py-3 pr-4">18 - 25 min</td>
                  <td className="py-3 pr-4">C-16 (Túnels de Vallvidrera)</td>
                  <td className="py-3 text-[#ffc247] font-bold">28€ - 35€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Sant Cugat → Aeroport El Prat T1</td>
                  <td className="py-3 pr-4">25 - 32 min</td>
                  <td className="py-3 pr-4">B-20 / C-32B</td>
                  <td className="py-3 text-[#ffc247] font-bold">46€ - 56€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Cerdanyola (UAB) → Estació de Sants (AVE)</td>
                  <td className="py-3 pr-4">22 - 30 min</td>
                  <td className="py-3 pr-4">B-30 / Ronda de Dalt</td>
                  <td className="py-3 text-[#ffc247] font-bold">32€ - 40€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Sant Cugat → Fira Gran Via (L’Hospitalet)</td>
                  <td className="py-3 pr-4">20 - 28 min</td>
                  <td className="py-3 pr-4">Ronda de Dalt (B-20)</td>
                  <td className="py-3 text-[#ffc247] font-bold">32€ - 38€</td>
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
          <span>Preguntes freqüents sobre el taxi a Sant Cugat i Cerdanyola</span>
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
          Ets a Sant Cugat o Cerdanyola i necessites un taxi?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva prèvia o immediata per WhatsApp al +34 687 71 84 47. Viatges ràpids a Barcelona i aeroport amb tarifa oficial de l’AMB.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20un%20taxi%20a%20Sant%20Cugat%20/%20Cerdanyola"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Reservar per WhatsApp</span>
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
