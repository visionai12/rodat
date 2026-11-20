import React, { useState } from 'react';
import {
  Palmtree,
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
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiGironaCostaBravaProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiGironaCostaBrava: React.FC<ArticleTaxiGironaCostaBravaProps> = ({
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
      q: 'Quant costa un taxi de Barcelona a Girona ciutat o a l’Aeroport de Girona-Costa Brava (GRO)?',
      a: 'El preu aproximat d’un taxi interurbà des de Barcelona o L’Hospitalet fins a Girona ciutat o a l’Aeroport de Girona-Costa Brava se situa habitualment entre els 160€ i 195€ segons l’horari (diürn o nocturn/festiu). El trajecte dura aproximadament 1 hora i 15 minuts per l’autopista AP-7.',
    },
    {
      q: 'Quant costa un taxi des de l’Aeroport de Barcelona (El Prat) a destinacions de la Costa Brava?',
      a: 'Fins a Lloret de Mar o Blanes, el cost sol rondar els 140€ - 165€ (temps mitjà: 1h 10m). Fins a Tossa de Mar o Platja d’Aro, el preu orientatiu és de 170€ - 210€; i fins a zones del nord com Begur, Roses o Cadaqués, entre 230€ i 280€.',
    },
    {
      q: 'Els peatges de l’autopista estan inclosos en el pressupost?',
      a: 'Actualment, el tram de l’autopista AP-7 i la C-32 nord fins a Blanes són gratuïts (antics peatges alliberats). Si s’escull un tram amb peatge específic (com els Túnels de Vallvidrera per a la sortida nord), s’informa amb total claredat abans de començar.',
    },
    {
      q: 'Puc demanar un taxi de 7 o 8 places per anar amb amics o família a la Costa Brava?',
      a: 'Sí, és una de les opcions més demandades a l’estiu. Un sol monovolum de 7 o 8 places transporta tot el grup i les maletes per un import molt inferior al de contractar dos vehicles per separat.',
    },
    {
      q: 'Com es reserva un viatge de llarga distància amb RodaTaxi?',
      a: 'N’hi ha prou amb enviar un missatge per WhatsApp al +34 687 71 84 47 indicant el dia, hora de recollida, adreça d’origen i destí exacte a Girona o Costa Brava. Rebràs un pressupost tancat i la confirmació immediata del conductor assignat.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          La <strong>Costa Brava</strong> i la històrica ciutat de <strong>Girona</strong> són dues de les destinacions més cobejades de Catalunya. Des de les cales cristal·lines de Lloret de Mar, Tossa de Mar, Platja d'Aro o Begur fins al barri vell i el call jueu de Girona, recórrer aquesta distància amb transport públic sovint implica enllaços complexos de tren i autobús carregats de maletes. El servei de <strong>taxi barcelona girona costa brava</strong> ofereix la comoditat d'un viatge directe porta a porta sense transbordaments ni esperes.
        </p>
        <p>
          A <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> cobrim viatges interurbans les 24 hores des de qualsevol punt de Barcelona, L'Hospitalet o l'Aeroport Josep Tarradellas El Prat. Si necessites vehicle per a un grup nombrós, descobreix els nostres <a href="/blog/taxi-gran-capacitat-barcelona-7-8-places" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-gran-capacitat-barcelona-7-8-places')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxis de gran capacitat de 7 i 8 places</a> o consulta la guia de <a href="/blog/taxi-barcelona-precio-fijo" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-barcelona-precio-fijo')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi amb preu tancat</a>.
        </p>
      </div>

      {/* H2: Destinacions Principals a Costa Brava */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Palmtree className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Principals rutes des de Barcelona i l’Aeroport El Prat a Girona i Costa Brava</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-[#25262c] bg-[#1b1b1f]">
            <h3 className="text-base font-outfit font-bold text-white">Taula de Tarifes i Temps a Costa Brava i Girona</h3>
          </div>
          <div className="p-4 sm:p-6 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#25262c] text-[#ffc247] font-mono">
                  <th className="pb-3 pr-4">Destinació</th>
                  <th className="pb-3 pr-4">Temps mitjà</th>
                  <th className="pb-3 pr-4">Distància aprox.</th>
                  <th className="pb-3">Preu Estimat de Viatge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#25262c] text-[#d5c4ad]">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Blanes (Portal de la Costa Brava)</td>
                  <td className="py-3 pr-4">55 - 65 min</td>
                  <td className="py-3 pr-4">72 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">130€ - 150€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Lloret de Mar (Hotels i Platges)</td>
                  <td className="py-3 pr-4">1h 05 min</td>
                  <td className="py-3 pr-4">78 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">145€ - 165€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Tossa de Mar (Vila Vella)</td>
                  <td className="py-3 pr-4">1h 15 min</td>
                  <td className="py-3 pr-4">88 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">160€ - 185€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Girona Ciutat / Barri Vell / AVE</td>
                  <td className="py-3 pr-4">1h 15 min</td>
                  <td className="py-3 pr-4">102 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">170€ - 195€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Platja d’Aro / S’Agaró</td>
                  <td className="py-3 pr-4">1h 20 min</td>
                  <td className="py-3 pr-4">106 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">185€ - 215€</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-white">Cadaqués / Roses / Cap de Creus</td>
                  <td className="py-3 pr-4">2h 00 min</td>
                  <td className="py-3 pr-4">170 km</td>
                  <td className="py-3 text-[#ffc247] font-bold">250€ - 290€</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* H2: Avantatges del Taxi de Llarga Distància */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Per què triar el taxi privat davant del tren o l’autobús de línia?</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CheckCircle2 className="w-6 h-6 text-[#25D366]" />
            <h4 className="text-white font-bold text-sm">Directe al teu Hotel o Vil·la</h4>
            <p className="text-xs text-[#d5c4ad]">
              A la Costa Brava molts allotjaments estan allunyats de les estacions. El taxi et deixa exactament a la porta de la teva recepció.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <Clock className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Flexibilitat Horària Total</h4>
            <p className="text-xs text-[#d5c4ad]">
              Sense horaris rígids d'autobús ni pèrdues de connexió si el teu vol arriba amb retard a l'Aeroport del Prat.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <CreditCard className="w-6 h-6 text-[#ffc247]" />
            <h4 className="text-white font-bold text-sm">Preu Tancat sense Sorpreses</h4>
            <p className="text-xs text-[#d5c4ad]">
              Coneix l'import complet abans de començar el trajecte sol·licitant pressupost directe per WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre el taxi a Girona i Costa Brava</span>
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
          Viatges a Girona o a la Costa Brava?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Demana pressupost per WhatsApp amb recollida a l'aeroport o domicili i viatja amb total comoditat.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20demano%20pressupost%20per%20a%20un%20taxi%20a%20la%20Costa%20Brava%20/%20Girona"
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
