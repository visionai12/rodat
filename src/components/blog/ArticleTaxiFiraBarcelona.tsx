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
  Briefcase,
  Sparkles,
  ArrowRight,
  Plane,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiFiraBarcelonaProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiFiraBarcelona: React.FC<ArticleTaxiFiraBarcelonaProps> = ({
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
      q: 'On es troben les parades oficials de taxi a Fira Gran Via (L’Hospitalet)?',
      a: 'Fira Gran Via disposa de diverses parades oficials de taxi segons l’esdeveniment: la parada principal de l’Accés Sud (Carrer del Foc / Carrer de la Botànica), l’Accés Nord (Carrer Salvador Espriu / Plaça d’Europa) i l’accés central del Hall 1-2. Totes estan senyalitzades i compten amb coordinació de seguretat de l’AMB durant grans fires.',
    },
    {
      q: 'Quant es triga en taxi des de Fira Gran Via a l’Aeroport del Prat?',
      a: 'Gràcies a la connexió directa per l’autovia C-31 i la Granvia de L’Hospitalet, el trajecte habitual en taxi dura només entre 8 i 12 minuts fins a la T1 o T2, amb un cost aproximat d’entre 20€ i 26€ (incloent el suplement oficial d’aeroport).',
    },
    {
      q: 'Com puc reservar un servei de taxi corporatiu per a la meva empresa durant el MWC o Alimentaria?',
      a: 'Pots contactar prèviament amb RodaTaxi per WhatsApp al +34 687 71 84 47 amb la llista de trasllats, horaris de recollida als hotels i noms dels passatgers. Oferim seguiment personalitzat, puntualitat estricta i facturació mensual unificada amb IVA.',
    },
    {
      q: 'Quina diferència hi ha entre els recintes de Fira Gran Via i Fira Montjuïc?',
      a: 'Fira Gran Via està situada a L’Hospitalet de Llobregat (Av. Joan Carles I / Plaça d’Europa) i és el recinte modern que acull els congressos més multitudinaris (MWC, Smart City, ISE). Fira Montjuïc se situa a la Plaça d’Espanya de Barcelona (palaus històrics). La distància entre tots dos recintes en taxi és de només 7 a 10 minuts.',
    },
    {
      q: 'Els taxis accepten pagament amb targeta corporativa i emeten factura oficial?',
      a: 'Sí, el 100% de la nostra flota disposa de TPV per a targetes Visa, Mastercard, American Express i dispositius mòbils, i emet tiquet fiscal imprès al moment o factura electrònica en format PDF amb les dades de la teva societat.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          <strong>Fira de Barcelona</strong> és un dels motors econòmics més potents del sud d'Europa. Amb els seus dos grans recintes (el complex d'avantguarda de <strong>Fira Gran Via a L'Hospitalet de Llobregat</strong> i el recinte històric de <strong>Montjuïc a Plaça d'Espanya</strong>), la ciutat acull cada any fires de renom mundial com el <em>Mobile World Congress (MWC)</em>, <em>Integrated Systems Europe (ISE)</em>, <em>Alimentaria</em> o l'<em>Smart City Expo World Congress</em>. Assegurar un servei àgil i professional de <strong>taxi fira barcelona</strong> és la clau per complir amb les teves reunions de feina sense demores.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a>, amb base estratègica al Passatge de Milans de L'Hospitalet, som especialistes en mobilitat corporativa i trasllats d'alta freqüència a Fira Gran Via. Consulta també la nostra guia sobre el <a href="/blog/taxi-lhospitalet-de-llobregat" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-lhospitalet-de-llobregat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi l'hospitalet de llobregat</a> i la guia de <a href="/blog/tarifes-taxi-barcelona-aeroport-el-prat" onClick={(e) => handleLinkClick(e, 'blog', 'tarifes-taxi-barcelona-aeroport-el-prat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">tarifes de taxi a Barcelona</a>.
        </p>
      </div>

      {/* H2: Els dos recintes firals */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Building2 className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Fira Gran Via vs Fira Montjuïc: com arribar i coordinar el teu taxi</span>
        </h2>
        <p>
          Durant les setmanes de congrés, la demanda de transport a l'àrea de Gran Via i Plaça d'Espanya es multiplica exponencialment. Conèixer la ubicació exacta del teu accés estalvia temps vital:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Fira Gran Via */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              L’Hospitalet de Llobregat · Av. Joan Carles I
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Recinte Fira Gran Via (Plaça d’Europa)</h3>
            <p className="text-sm text-[#d5c4ad]">
              Obra de l'arquitecte Toyo Ito, compta amb 240.000 m² repartits en 8 pavellons connectats per una passarel·la coberta. És la seu del MWC, Alimentaria i grans congressos mèdics internacionals.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Accés Nord (Plaça d’Europa) i Accés Sud (Carrer Botànica / Foc)</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Temps a l’Aeroport del Prat: 8 - 12 minuts directes per C-31</span>
              </li>
            </ul>
          </div>

          {/* Fira Montjuïc */}
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 text-[#ffc247] text-xs font-mono font-bold">
              Barcelona Ciutat · Plaça d’Espanya
            </div>
            <h3 className="text-lg font-outfit font-bold text-white">Recinte Fira Montjuïc (Av. Reina Maria Cristina)</h3>
            <p className="text-sm text-[#d5c4ad]">
              Construït per a l'Exposició Internacional de 1929 al peu de la muntanya de Montjuïc. Acull salons especialitzats, fires editorials, gastronòmiques i fòrums culturals.
            </p>
            <ul className="text-xs text-[#d5c4ad] space-y-1.5 pt-2 border-t border-[#25262c]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Parada oficial davant de les Torres Venecianes i Carrer Lleida</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#ffc247] shrink-0" />
                <span>Enllaç amb Estació de Sants en només 5 minuts</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* H2: Connexió Fira - Hotels - Aeroport */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Briefcase className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Rutes corporatives clau des de Fira Gran Via i tarifes estimades</span>
        </h2>
        <p>
          Els congressistes i expositors disposen de poc temps entre conferències i vols de tornada. La posició privilegiada de Fira Gran Via a L'Hospitalet connecta de manera immediata amb les artèries principals:
        </p>

        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Temps i Preus Estimats des de Fira Gran Via</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Destinació</th>
                  <th className="pb-3 pr-4">Temps mitjà en Taxi</th>
                  <th className="pb-3 pr-4">Via principal</th>
                  <th className="pb-3">Preu Estimat (AMB)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeroport El Prat T1</td>
                  <td className="py-3 pr-4">10 - 14 min</td>
                  <td className="py-3 pr-4">C-31 directa</td>
                  <td className="py-3 text-[#ffc247] font-bold">22€ - 28€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Aeroport El Prat T2</td>
                  <td className="py-3 pr-4">8 - 11 min</td>
                  <td className="py-3 pr-4">Autovia Gran Via / B-22</td>
                  <td className="py-3 text-[#ffc247] font-bold">19€ - 24€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Estació de Sants (AVE)</td>
                  <td className="py-3 pr-4">9 - 14 min</td>
                  <td className="py-3 pr-4">Riera Blanca / Numància</td>
                  <td className="py-3 text-[#ffc247] font-bold">15€ - 19€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Passeig de Gràcia / Eixample</td>
                  <td className="py-3 pr-4">15 - 20 min</td>
                  <td className="py-3 pr-4">Gran Via de les Corts Catalanes</td>
                  <td className="py-3 text-[#ffc247] font-bold">18€ - 24€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Diagonal / Zona Universitària</td>
                  <td className="py-3 pr-4">10 - 15 min</td>
                  <td className="py-3 pr-4">Ronda de Dalt (B-20)</td>
                  <td className="py-3 text-[#ffc247] font-bold">16€ - 21€</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* H2: Avantatges per a Empreses */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Serveis especials per a congressistes i corporacions</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#25D366]" />
            <h4 className="text-white font-bold text-sm">Reserves Anticipades</h4>
            <p className="text-xs text-[#d5c4ad]">
              Programa recollides matinals al teu hotel de Barcelona per arribar a Fira abans de l'obertura de portes, sense patir per trobar vehicle lliure.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CreditCard className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Facturació Unificada</h4>
            <p className="text-xs text-[#d5c4ad]">
              Centralitza totes les despeses de mobilitat del teu equip en una sola factura amb IVA deduïble vàlida per a la comptabilitat de la teva companyia.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <Sparkles className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Flota Eco i Confort</h4>
            <p className="text-xs text-[#d5c4ad]">
              Vehicles híbrids i elèctrics d'alta gamma amb climatització, connexió USB per recarregar dispositius i màxima neteja interior.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre el taxi a Fira de Barcelona</span>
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
          Tens un congrés a Fira Gran Via o Montjuïc?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Reserva el teu taxi oficial per WhatsApp amb recollida garantida o programa els trasllats de la teva delegació d'empresa.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necessito%20un%20taxi%20a%20Fira%20de%20Barcelona"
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
