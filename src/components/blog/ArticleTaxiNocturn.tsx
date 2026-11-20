import React, { useState } from 'react';
import {
  Moon,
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
  Activity,
  HeartPulse,
  Sparkles,
  ArrowRight,
  Car,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiNocturnProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiNocturn: React.FC<ArticleTaxiNocturnProps> = ({ onNavigate }) => {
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
      q: 'Quins són els horaris de la tarifa nocturna de taxi a Barcelona?',
      a: 'La Tarifa T-2 (nocturna i caps de setmana) s’aplica de dilluns a divendres de 20:00 h a 08:00 h de l’endemà, i durant les 24 hores dels dissabtes, diumenges i dies festius oficials aprovats per l’Institut Metropolità del Taxi (IMET).',
    },
    {
      q: 'Puc demanar un taxi de matinada per a una urgència a l’Hospital Universitari de Bellvitge?',
      a: 'Sí, és un dels nostres serveis prioritaris. Tenim la nostra base a Passatge de Milans a L’Hospitalet de Llobregat, a menys de 3-5 minuts de l’Hospital de Bellvitge i l’Hospital Duran i Reynals (ICO). Trucant al +34 687 71 84 47 tindràs un vehicle al portal en temps rècord.',
    },
    {
      q: 'És segur tornar en taxi oficial de festa de matinada?',
      a: 'Sens dubte. Els taxis oficials de l’Àrea Metropolitana de Barcelona (groc i negre) disposen de llicència pública reglada, conductor degudament acreditat, identificació visible al quadre de comandament i sistemes de geolocalització. Pots compartir el seguiment del trajecte en temps real amb familiars o amics.',
    },
    {
      q: 'Quant costa aproximadament un taxi nocturn de tornada des del centre de Barcelona fins a L’Hospitalet?',
      a: 'Un trajecte nocturn (Tarifa T-2) des de zones d’oci com Plaça Catalunya, Eixample o Poble Espanyol fins als barris de L’Hospitalet (Bellvitge, Santa Eulàlia, Collblanc) sol costar entre 16€ i 22€ segons el trànsit i el punt exacte de destí.',
    },
    {
      q: 'Puc pagar amb targeta o Bizum encara que siguin les 4 de la matinada?',
      a: 'Sí. Tots els nostres taxis estan obligats per llei i equipats amb TPV operatiu 24/7 per cobrar amb targeta de crèdit o dèbit sense import mínim, i acceptem Bizum prèvia indicació.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Moure's per la ciutat a altes hores de la nit o de matinada requereix una garantia absoluta de seguretat, puntualitat i disponibilitat immediata. Ja sigui per tornar còmodament a casa després d'un concert, una vetllada d'oci nocturn, cobrir un torn de treball hospitalari o acudir d'urgència a un centre sanitari, el servei de <strong>taxi nocturn a Barcelona i L'Hospitalet</strong> és l'opció més ràpida i fiable les 24 hores del dia.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> mantenim conductors actius cada nit i cap de setmana amb cobertura a tots els districtes. Si viatges a primera hora del matí cap a l'aeroport, revisa la nostra guia de <a href="/blog/taxi-barcelona-24-hores" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-24-hores')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi Barcelona 24 hores</a> o consulta els preus a la secció de <a href="/blog/tarifes-taxi-barcelona-aeroport-el-prat" onClick={(e) => handleLinkClick(e, 'blog', 'tarifes-taxi-barcelona-aeroport-el-prat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">tarifes de taxi de l'AMB</a>.
        </p>
      </div>

      {/* H2: Tarifa Nocturna T-2 Explicada */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Moon className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Com funciona la Tarifa Nocturna T-2 oficial de l'AMB?</span>
        </h2>
        <p>
          A l'Àrea Metropolitana de Barcelona, les tarifes del taxi estan estrictament regulades per l'Institut Metropolità del Taxi (IMET), garantint transparència i eliminant qualsevol encariment abusiu o tarifes dinàmiques que apliquen algunes aplicacions de VTC en nits de pluja o gran demanda:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Tarifa T-2 Dies Laborables */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Tarifa T-2 · De Dilluns a Divendres Nit
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Horari Nocturn Laborable (20:00h a 08:00h)</h3>
            <p className="text-sm text-[#d5c4ad]">
              S'activa automàticament al taxímetre a partir de les 20:00 hores del vespre fins a les 08:00 hores del matí següent.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center justify-between">
                <span>Baixada de bandera:</span>
                <span className="text-white font-bold">2,75€</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Preu per quilòmetre recorregut:</span>
                <span className="text-[#ffc247] font-bold">1,62€ / km</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Hora d'espera / retencions:</span>
                <span className="text-white font-bold">27,00€ / h</span>
              </li>
            </ul>
          </div>

          {/* Tarifa T-2 Caps de Setmana */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Tarifa T-2 · Caps de Setmana i Festius
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Dissabtes, Diumenges i Dies Festius (24h)</h3>
            <p className="text-sm text-[#d5c4ad]">
              Vigent des de les 06:00 h de dissabte fins a les 06:00 h de dilluns de forma ininterrompuda, així com els festius del calendari oficial.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center justify-between">
                <span>Seguretat de preu regulat:</span>
                <span className="text-[#25D366] font-bold">Sense multiplicadors 3x ni 4x</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Trajecte mínim des d'Aeroport:</span>
                <span className="text-white font-bold">21,00€ regulat</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Suplement nits especials (Cap d'Any, Sant Joan):</span>
                <span className="text-[#ffc247] font-bold">3,50€ regulat</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Seguretat en Tornades de Festa */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Tornar de festa sense riscos: per què el taxi oficial és la garantia de seguretat</span>
        </h2>
        <p>
          Quan tanquen les discoteques i locals d'oci a la Vila Olímpica, Marina, Eixample, Poble Espanyol o zones universitàries, el transport públic és escàs o inexistent. Agafar un taxi oficial homologat et garanteix:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Porta a Porta Garantit</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              El conductor t'espera fins que entres amb seguretat al portal del teu edifici, evitant caminades nocturnes en carrers solitaris o estacions de metro tancades.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Seguiment per WhatsApp</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Pots compartir per WhatsApp la matrícula i el vehicle amb la teva família o amics en temps real per a una total tranquil·litat de tothom.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Sense Sorpreses al Compte</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Mentre que altres plataformes disparen els preus quan surt tothom de cop, el taxi oficial manté el preu taxat per l'AMB sense sorpreses a la targeta.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Urgències Hospital de Bellvitge i Sant Joan de Déu */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HeartPulse className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Atenció prioritària per a urgències mèdiques a l'Hospital Universitari de Bellvitge</span>
        </h2>
        <p>
          En situacions d'urgència de salut a la matinada (altes mèdiques imprevistes, visites d'urgències o canvis de torn del personal d'infermeria i metges), cada minut compta. La nostra proximitat física amb els centres hospitalaris de L'Hospitalet és immillorable:
        </p>

        <div className="bg-[#151619] border border-[#25262c] rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-3 text-white font-bold font-outfit text-base">
            <Activity className="w-5 h-5 text-[#25D366]" />
            <span>Temps de resposta en serveis mèdics urgents a L'Hospitalet</span>
          </div>
          <ul className="text-xs sm:text-sm text-[#d5c4ad] space-y-2">
            <li className="flex items-center justify-between border-b border-[#25262c] pb-2">
              <span>Hospital Universitari de Bellvitge (Porta d'Urgències):</span>
              <span className="text-[#25D366] font-bold">Arribada en 3 - 5 minuts</span>
            </li>
            <li className="flex items-center justify-between border-b border-[#25262c] pb-2">
              <span>Institut Català d'Oncologia (ICO Duran i Reynals):</span>
              <span className="text-[#25D366] font-bold">Arribada en 3 - 5 minuts</span>
            </li>
            <li className="flex items-center justify-between border-b border-[#25262c] pb-2">
              <span>Hospital Sant Joan de Déu (Esplugues de Llobregat):</span>
              <span className="text-white font-bold">Arribada en 6 - 9 minuts</span>
            </li>
            <li className="flex items-center justify-between pt-1">
              <span>Hospital General de l'Hospitalet (Creu Roja):</span>
              <span className="text-white font-bold">Arribada en 4 - 6 minuts</span>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre el taxi nocturn a Barcelona</span>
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
          Necessites un taxi de matinada o cap de setmana?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          El nostre equip està disponible les 24 hores per garantir el teu retorn segur a casa o el teu trasllat mèdic urgent.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20un%20taxi%20ara%20mateix%20(servei%20nocturn)"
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
