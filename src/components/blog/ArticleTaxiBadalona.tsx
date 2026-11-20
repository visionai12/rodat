import React, { useState } from 'react';
import {
  Building2,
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
  Hospital,
  Sparkles,
  ArrowRight,
  Plane,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiBadalonaProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiBadalona: React.FC<ArticleTaxiBadalonaProps> = ({ onNavigate }) => {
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
      q: 'Quant costa un taxi de Badalona a l’Aeroport Josep Tarradellas Barcelona-El Prat?',
      a: 'El trajecte en taxi des de Badalona o Sant Adrià de Besòs fins a l’Aeroport El Prat (T1 o T2) sol costar entre 42€ i 52€ segons el trànsit a la Ronda Litoral (B-10) o Ronda de Dalt (B-20), amb el suplement obligatori d’aeroport inclòs.',
    },
    {
      q: 'Quant triga un taxi a arribar a l’Hospital Germans Trias i Pujol (Can Ruti)?',
      a: 'Com que Can Ruti està situat a la muntanya de Badalona, el transport públic és lent. Un taxi de RodaTaxi arriba al punt de recollida a Badalona en 5-10 minuts i et puja directament a la porta d’Urgències o Consultes Externes en menys de 12 minuts.',
    },
    {
      q: 'Hi ha disponibilitat de taxi a Sant Adrià de Besòs i Santa Coloma de Gramenet de matinada?',
      a: 'Sí. A RodaTaxi cobrim tot el Barcelonès Nord (Badalona, Sant Adrià de Besòs i Santa Coloma de Gramenet) les 24 hores del dia, especialment per a sortides d’oci nocturn, torns de feina i trasllats a primera hora a l’aeroport.',
    },
    {
      q: 'Es pot sol·licitar un taxi de gran capacitat (7 o 8 places) a Badalona?',
      a: 'I tant. Disposem de monovolums de 7 i 8 places sota reserva prèvia per WhatsApp, ideals per a trasllats familiars a l’aeroport o al Port de Creuers de Barcelona.',
    },
    {
      q: 'Puc pagar amb targeta de crèdit o Bizum a Badalona i Sant Adrià?',
      a: 'Sí, el 100% de la flota disposa de datàfon TPV per a cobrament amb targeta contactless, Apple Pay, Google Pay i efectiu, a més de Bizum sota petició.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          El <strong>Barcelonès Nord</strong>, format per <strong>Badalona</strong>, <strong>Sant Adrià de Besòs</strong> i <strong>Santa Coloma de Gramenet</strong>, concentra més de 400.000 habitants amb una activitat econòmica i social vibrant. Quan necessites desplaçar-te ràpidament entre aquestes ciutats, arribar a l'hospital de referència de Can Ruti o agafar un vol a l'Aeroport del Prat sense carregar maletes al metro, disposar d'un servei professional de <strong>taxi Badalona</strong> i <strong>taxi Badalona Barcelona</strong> és la garantia de viatjar puntual i còmode.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> donem cobertura metropolitana ininterrompuda les 24 hores. Si el teu destí és l'aeroport, revisa la nostra guia de <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi aeroport Barcelona T1 T2</a> o coneix com estalviar en viatges de grup amb el <a href="/blog/taxi-gran-capacitat-barcelona-7-8-places" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-gran-capacitat-barcelona-7-8-places')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi de 7 i 8 places</a>.
        </p>
      </div>

      {/* H2: Cobertura Barcelones Nord */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Building2 className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Servei de Taxi a Badalona, Sant Adrià de Besòs i Santa Coloma</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Badalona · Mar i Muntanya
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Badalona 24h</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Recollida ràpida a Dalt de la Vila, Gorg, Llefià, La Morera, Montigalà i Pomar. Connexió directa per la C-31 i B-20 amb Barcelona i trasllats al Pont del Petroli.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Sant Adrià · Eix Besòs
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Sant Adrià de Besòs</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Cobertura al Port Fòrum, La Catalana, Besòs Mar i zona industrial. Enllaç immediat amb la Ronda Litoral en menys de 3 minuts per anar a Barcelona o al Port.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Santa Coloma · Gramenet
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi Santa Coloma de Gramenet</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Serveis a Singuerlín, Fondo, Can Mariner i centre urbà. Accés ràpid a la B-20 per viatjar cap a Sants Estació, Les Corts i l'Hospital de la Vall d'Hebron.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Temps i Tarifes Orientatives */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Taula de temps i tarifes des de Badalona i Sant Adrià</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Trajectes Habituals de Taxi al Barcelonès Nord</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Ruta</th>
                  <th className="pb-3 pr-4">Temps aproximat</th>
                  <th className="pb-3 pr-4">Via principal</th>
                  <th className="pb-3">Preu Estimat (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Badalona Centre → Aeroport El Prat T1</td>
                  <td className="py-3 pr-4">25 - 35 min</td>
                  <td className="py-3 pr-4">Ronda Litoral (B-10)</td>
                  <td className="py-3 text-[#ffc247] font-bold">44€ - 52€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Sant Adrià de Besòs → Plaça Catalunya</td>
                  <td className="py-3 pr-4">12 - 18 min</td>
                  <td className="py-3 pr-4">Gran Via / Aragó</td>
                  <td className="py-3 text-[#ffc247] font-bold">16€ - 22€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Badalona → Hospital Can Ruti</td>
                  <td className="py-3 pr-4">10 - 14 min</td>
                  <td className="py-3 pr-4">Ctra. de Can Ruti</td>
                  <td className="py-3 text-[#ffc247] font-bold">12€ - 16€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Santa Coloma → Estació de Sants (AVE)</td>
                  <td className="py-3 pr-4">20 - 25 min</td>
                  <td className="py-3 pr-4">Ronda de Dalt (B-20)</td>
                  <td className="py-3 text-[#ffc247] font-bold">22€ - 28€</td>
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
          <span>Preguntes freqüents sobre el taxi a Badalona i Sant Adrià</span>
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
          Necessites un taxi a Badalona, Sant Adrià o Santa Coloma?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva immediata o programada per WhatsApp al +34 687 71 84 47. Arribada ràpida amb tarifa oficial de l’AMB.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20un%20taxi%20a%20Badalona%20/%20Sant%20Adrià"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Demanar per WhatsApp</span>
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
