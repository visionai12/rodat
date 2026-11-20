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
  Building2,
  Sparkles,
  ArrowRight,
  Truck,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiElPratProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiElPrat: React.FC<ArticleTaxiElPratProps> = ({ onNavigate }) => {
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
      q: 'Quant costa un taxi des del nucli urbà del Prat de Llobregat a l’Aeroport (T1 o T2)?',
      a: 'Com que el terme municipal del Prat acull físicament les pistes de l’aeroport, el desplaçament des del nucli urbà o Mas Blau dura menys de 7 a 10 minuts. El cost habitual se situa entre 15€ i 21€ (suplement d’aeroport inclòs).',
    },
    {
      q: 'Feu servei de taxi per a empreses i treballadors del Parc de Negocis Mas Blau i Polígon Pratense?',
      a: 'Sí. Cobrim diàriament els desplaçaments del personal d’empreses logístiques, magatzems duaners i hotels de negocis del Mas Blau (Centre d’Activitats Econòmiques del Prat), facilitant factura oficial desglossada amb IVA.',
    },
    {
      q: 'Quant triga un taxi del Prat de Llobregat a L’Hospitalet de Llobregat?',
      a: 'El Prat i L’Hospitalet són municipis fronterers separats només pel riu Llobregat i la Granvia. Per l’autovia C-31, el trajecte dura entre 6 i 10 minuts amb un cost aproximat de 12€ a 16€.',
    },
    {
      q: 'Es pot reservar un taxi de matinada al Prat per anar a treballar als hangars d’aviació o càrrega aèria?',
      a: 'Sens dubte. Mantenim disponibilitat ininterrompuda 24 hores al Prat de Llobregat per atendre els torns nocturns i matinals del personal d’handling, tripulacions aèries i transport de càrrega aèria.',
    },
    {
      q: 'Puc pagar amb targeta, Bizum o efectiu al taxi al Prat?',
      a: 'Tots els nostres taxis oficials disposen de terminal de targetes contactless per a Visa, Mastercard, dispositius mòbils i efectiu, a més d’opció de Bizum.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          El municipi del <strong>Prat de Llobregat</strong> acull l'epicentre aeroportuari i logístic de Catalunya. A més de les terminals T1 i T2 de l'Aeroport Josep Tarradellas, El Prat compta amb un nucli urbà dinàmic, el <em>Parc de Negocis Mas Blau</em>, la <em>ZAL (Zona d'Activitats Logístiques)</em> i el <em>Polígon Industrial Pratense</em>. La seva connexió directa amb <strong>L'Hospitalet de Llobregat</strong> i Barcelona ciutat converteix el servei de <strong>taxi El Prat</strong>, <strong>taxi El Prat Barcelona</strong> i <strong>taxi L'Hospitalet Barcelona</strong> en el vincle de mobilitat més àgil i puntual.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> donem cobertura immediata les 24 hores entre El Prat, L'Hospitalet i tot el Baix Llobregat. Si has de volar des de les terminals, revisa la nostra guia sobre el <a href="/blog/taxi-aeropuerto-barcelona" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-aeropuerto-barcelona')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi a l'Aeroport del Prat T1 T2</a> o consulta la nostra informació sobre el <a href="/blog/taxi-lhospitalet-de-llobregat" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-lhospitalet-de-llobregat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi a L'Hospitalet de Llobregat 24h</a>.
        </p>
      </div>

      {/* H2: Cobertura El Prat i L'Hospitalet */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Building2 className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Mobilitat local i logística: El Prat de Llobregat i L'Hospitalet 24h</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              El Prat · Nucli Urbà
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi El Prat de Llobregat</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Recollida ràpida a Sant Cosme, Sant Jordi, Estruch, Centre i la Platja del Prat. Connexió en pocs minuts amb l'estació de Renfe i l'aeroport.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Mas Blau · CAE i Logística
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Parc de Negocis Mas Blau</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Trasllats corporatius per a seus d'empreses, centres de distribució, hotels de trànsit aeroportuari i l'àrea de Càrrega Aèria de l'aeroport.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Connexió · Frontera Llobregat
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Taxi L'Hospitalet Barcelona</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Enllaç en 6 minuts amb Bellvitge, Fira Gran Via i Plaça d'Europa per l'autovia C-31 sense retencions de semàfors.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Taula de Rutes i Tarifes */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Taula de temps i tarifes des del Prat de Llobregat</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Trajectes Freqüents El Prat → Aeroport, L'Hospitalet i Barcelona</h3>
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
                  <td className="py-3 pr-4 font-semibold text-white">El Prat Centre → Aeroport El Prat T1</td>
                  <td className="py-3 pr-4">7 - 10 min</td>
                  <td className="py-3 pr-4">B-22 / C-31</td>
                  <td className="py-3 text-[#ffc247] font-bold">16€ - 21€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">El Prat (Mas Blau) → Aeroport El Prat T2</td>
                  <td className="py-3 pr-4">5 - 8 min</td>
                  <td className="py-3 pr-4">Carretera de l'Aeroport</td>
                  <td className="py-3 text-[#ffc247] font-bold">14€ - 18€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">El Prat → L'Hospitalet (Bellvitge / Fira)</td>
                  <td className="py-3 pr-4">6 - 10 min</td>
                  <td className="py-3 pr-4">Autovia C-31</td>
                  <td className="py-3 text-[#ffc247] font-bold">12€ - 16€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">El Prat → Barcelona (Plaça d'Espanya)</td>
                  <td className="py-3 pr-4">12 - 18 min</td>
                  <td className="py-3 pr-4">Gran Via de les Corts Catalanes</td>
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
          <span>Preguntes freqüents sobre el taxi al Prat de Llobregat</span>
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
          Ets al Prat de Llobregat, Mas Blau o a L’Hospitalet?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva ràpida per WhatsApp al +34 687 71 84 47. Te'l posem a la porta en menys de 5 minuts amb tarifa oficial de l’AMB.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20un%20taxi%20al%20Prat%20de%20Llobregat"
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
            <span>Trucar ara 24h</span>
          </a>
        </div>
      </div>
    </div>
  );
};
