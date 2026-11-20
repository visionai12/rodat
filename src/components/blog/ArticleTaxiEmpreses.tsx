import React, { useState } from 'react';
import {
  FileText,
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
  Briefcase,
  Sparkles,
  ArrowRight,
  Receipt,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiEmpresesProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiEmpreses: React.FC<ArticleTaxiEmpresesProps> = ({ onNavigate }) => {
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
      q: 'Es pot desgravar el 100% de l’IVA dels tiquets i factures de taxi a Barcelona?',
      a: 'Sí. A diferència d’un simple tiquet de caixa simplificat, una factura completa emesa pel taxi amb el NIF de l’empresa, la raó social, el domicili fiscal i el desglossament de la base imposable i el 10% d’IVA és 100% deduïble davant de l’Agència Tributària (AEAT) per a despeses de representació, viatges corporatius i visites a clients.',
    },
    {
      q: 'Com funciona el servei de compte corporatiu per a empreses a RodaTaxi?',
      a: 'Oferim un servei de compte d’empresa personalitzat: el teu equip de treball o directius pot reservar trasllats per WhatsApp sense necessitat d’avançar diners en efectiu. A final de mes remetem un informe detallat de tots els trajectes juntament amb una factura electrònica unificada en format PDF per transferència bancària.',
    },
    {
      q: 'Quins avantatges té per als assistents a congressos a Fira Gran Via o Fira Montjuïc?',
      a: 'Garanteix puntualitat estricta, recollides programades als hotels dels ponents i visitants internacionals, seguiment de vols a l’Aeroport del Prat i recepció amb cartell identificatiu sense haver de fer cues de 40 minuts a les parades massives.',
    },
    {
      q: 'Feu servei de missatgeria urgent o lliurament de documents confidencials en taxi?',
      a: 'Sí. Molts despatxos d’advocats, notaries, laboratoris biomèdics i agències de publicitat utilitzen RodaTaxi per al transport immediat porta a porta de contractes, mostres biològiques o maquinària sensible amb custòdia exclusiva directa del conductor.',
    },
    {
      q: 'Com pot una empresa obrir un compte o demanar factures mensuals amb RodaTaxi?',
      a: 'Només cal enviar les dades fiscals de la teva companyia (Raó Social, CIF, Adreça i correu de facturació) al nostre WhatsApp d’atenció corporativa al +34 687 71 84 47. L’alta és immediata i sense quotes fixes de manteniment.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          En el món empresarial actual, el temps és el recurs més preuat. Coordinar la mobilitat del teu equip de vendes, rebre directius internacionals a l'Aeroport del Prat o gestionar desenes de tiquets solts en notes de despeses pot ser un autèntic maldecap per al departament d'administració. El servei de <strong>taxi per a empreses a Barcelona i L'Hospitalet</strong> de RodaTaxi ofereix una solució professional: facturació unificada amb IVA deduïble, puntualitat garantida i atenció prioritària 24/7.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> donem cobertura corporativa a Fira Gran Via, polígons industrials del Baix Llobregat, oficines de la Diagonal i el 22@. Si el teu negoci rep assistents a fires, revisa la nostra guia de <a href="/blog/taxi-fira-barcelona-gran-via" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-fira-barcelona-gran-via')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi a Fira de Barcelona</a> o consulta el servei de <a href="/blog/taxi-barcelona-estacion-sants" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-estacion-sants')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi a l'Estació de Sants AVE</a>.
        </p>
      </div>

      {/* H2: Avantatges Fiscals i Administratius */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Receipt className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Com desgravar el 100% de l’IVA dels taxis i simplificar la teva comptabilitat</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Factura Oficial Completa</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Substituïm els tiquets tèrmics il·legibles que es perden a les butxaques per factures electròniques oficials amb CIF i desglossament fiscal del 10% d'IVA.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Factura Mensual Unificada</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Tots els desplaçaments del mes agrupats en un sol document comptable, amb detall de dia, hora, passatger i trajecte per a un control financer precís.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Sense Avançar Diners</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Els teus treballadors no han de pagar de la seva butxaca ni generar feixugues notes de despeses: el servei es carrega directament al compte d'empresa.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Serveis Corporatius Especials */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Briefcase className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Serveis especials per a companyies, pimes i autònoms</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl p-5 sm:p-6 space-y-4">
          <ul className="text-xs sm:text-sm text-[#d5c4ad] space-y-3">
            <li className="flex items-start gap-3 border-b border-[#25262c] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Trasllats VIP de Clients i Directius:</strong> Recepció a les terminals T1 o T2 amb rètol corporatiu personalitzat, vehicles híbrids nets i conductors amb màxima discreció.
              </div>
            </li>
            <li className="flex items-start gap-3 border-b border-[#25262c] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Mobilitat per a Esdeveniments i Fires:</strong> Coordinació de flotes per a traslladar equips sencers entre hotels, seus corporatives i els pavellons de Fira Gran Via.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Missatgeria Exprés i Documentació Confidencial:</strong> Lliurament urgent en mà de licitacions, escriptures notarials o paqueteria crítica en menys d'una hora per tota l'àrea metropolitana.
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre el servei de taxi per a empreses</span>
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
          Vols optimitzar la mobilitat de la teva empresa o deduir l'IVA?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Obre el teu compte corporatiu en 5 minuts per WhatsApp o sol·licita factura oficial amb les teves dades d'empresa.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20vull%20informació%20per%20obrir%20un%20compte%20de%20taxi%20per%20a%20empreses"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Contacte Empreses per WhatsApp</span>
          </a>
          <a
            href="tel:+34687718447"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] font-bold text-xs sm:text-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Atenció telefònica 24h</span>
          </a>
        </div>
      </div>
    </div>
  );
};
