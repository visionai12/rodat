import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Clock,
  Plane,
  Coins,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  TrendingDown,
  Sparkles,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTarifesTaxiProps {
  t: Translations;
}

export const ArticleTarifesTaxi: React.FC<ArticleTarifesTaxiProps> = ({ t }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const fareFaqs = [
    {
      q: 'Quant costa aproximadament un taxi de l’Aeroport del Prat al centre de Barcelona?',
      a: 'Un trajecte típic des de la T1 o T2 fins al centre (Plaça Catalunya, Passeig de Gràcia o Eixample) sol oscil·lar entre 32 € i 40 €, en funció de l’hora (diürna o nocturna), el trànsit i el punt exacte de destinació. Tots els trajectes des de l’aeroport tenen una tarifa mínima obligatòria de 21,00 € fixada per l’AMB.',
    },
    {
      q: 'Les maletes o l’equipatge tenen un cost addicional?',
      a: 'No! Segons la normativa oficial de l’Institut Metropolità del Taxi (IMT), el transport de maletes, cotxets de nadó, cadires de rodes i gossos guia és completament gratuït en el taxi oficial de Barcelona.',
    },
    {
      q: 'Puc pagar amb targeta de crèdit, dèbit o Bizum?',
      a: 'Sí. Tots els taxis associats a RodaTaxi disposen de terminal TPV per a pagament amb targeta (Visa, Mastercard, American Express, Apple Pay, Google Pay) i també admeten efectiu i Bizum prèvia confirmació en el moment de la reserva.',
    },
    {
      q: 'Quina diferència hi ha entre un taxi oficial i un VTC (Uber o Cabify) a l’aeroport?',
      a: 'El taxi oficial té accés als carrils exclusius de Bus-Taxi (estalviant fins a 25 minuts d’embussos a la C-31 i Gran Via) i mai aplica tarifes dinàmiques abusives amb multiplicadors de preu quan plou o durant grans esdeveniments com el Mobile World Congress.',
    },
    {
      q: 'Puc sol·licitar factura oficial per a la meva empresa o autònom?',
      a: 'Sí, per descomptat. Emetem factures vàlides per a deducció fiscal amb el NIF de la teva empresa i desglossament d’IVA. Pots demanar-la directament per WhatsApp al +34 687 71 84 47.',
    },
    {
      q: 'Què passa si el meu vol arriba amb retard?',
      a: 'Si en fer la reserva per WhatsApp ens facilites el teu número de vol, fem seguiment en temps real de l’aterratge a la T1 o T2 per coordinar la teva recollida puntual sense cap estrès.',
    },
  ];

  const fareTable = [
    {
      zone: 'L’Hospitalet de Llobregat (Plaça Europa / Bellvitge)',
      time: '12 – 15 minuts',
      price: '22 € – 28 €',
      distance: '10 – 12 km',
    },
    {
      zone: 'Sants Estació (Trens AVE / Llarga Distància)',
      time: '15 – 20 minuts',
      price: '28 € – 35 €',
      distance: '13 – 15 km',
    },
    {
      zone: 'Plaça Catalunya / Passeig de Gràcia (Eixample)',
      time: '20 – 25 minuts',
      price: '32 € – 39 €',
      distance: '16 – 18 km',
    },
    {
      zone: 'Sagrada Família / Camp Nou / Les Corts',
      time: '22 – 28 minuts',
      price: '35 € – 42 €',
      distance: '17 – 20 km',
    },
    {
      zone: 'Poblenou / Diagonal Mar / Fòrum',
      time: '25 – 35 minuts',
      price: '38 € – 46 €',
      distance: '21 – 24 km',
    },
    {
      zone: 'Fira Barcelona Gran Via (Congressos i MICE)',
      time: '10 – 15 minuts',
      price: '22 € – 27 €',
      distance: '10 – 13 km',
    },
    {
      zone: 'Badalona Centre / Santa Coloma',
      time: '30 – 40 minuts',
      price: '46 € – 55 €',
      distance: '25 – 28 km',
    },
    {
      zone: 'Sitges / Vilanova i la Geltrú',
      time: '25 – 30 minuts',
      price: '58 € – 68 €',
      distance: '32 – 36 km',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Article Lead Introduction */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Planificar el teu desplaçament a Barcelona sense sorpreses al taxímetre és possible si coneixes com funciona el sistema de tarifes oficial de l’Àrea Metropolitana de Barcelona (AMB). Tant si arribes a l’Aeroport Josep Tarradellas Barcelona-El Prat com si necessites un trasllat de negocis a L’Hospitalet o Sants Estació, saber què et costarà et donarà total tranquil·litat.
        </p>
        <p>
          En aquesta guia detallada, desglossem les <strong className="text-white">tarifes oficials 2026</strong>, els suplements permesos per llei, els avantatges del taxi oficial davant les plataformes VTC i com obtenir una estimació clara o preu tancat amb <strong className="text-[#ffc247]">RodaTaxi</strong> enviant un missatge per WhatsApp al <strong className="text-white">+34 687 71 84 47</strong>.
        </p>
      </div>

      {/* Section 1: Official AMB Tariffs explained */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Coins className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Com funcionen les tarifes de taxi a Barcelona?</span>
        </h2>
        <p>
          A Barcelona i els 36 municipis de la seva àrea metropolitana (com L’Hospitalet, Cornellà o El Prat), els preus del taxi no són lliures ni arbitraris: estan estrictament regulats i auditats per l’Institut Metropolità del Taxi (IMT).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#ffc247] uppercase bg-[#ffc247]/10 px-2.5 py-1 rounded-lg">
                Tarifa T-1 (Diürna)
              </span>
              <span className="text-xs text-[#d5c4ad]">Laborables</span>
            </div>
            <h3 className="font-outfit font-bold text-white text-base">
              Dilluns a Divendres (08:00h a 20:00h)
            </h3>
            <p className="text-xs text-[#d5c4ad]">
              És la tarifa estàndard diürna per a dies feiners. Compta amb una baixada de bandera inicial d’aproximadament 2,60 € i un preu per quilòmetre recorregut regulat d’uns 1,27 €/km.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#ffc247] uppercase bg-[#ffc247]/10 px-2.5 py-1 rounded-lg">
                Tarifa T-2 (Nocturna i Festius)
              </span>
              <span className="text-xs text-[#d5c4ad]">Nits & Caps de setmana</span>
            </div>
            <h3 className="font-outfit font-bold text-white text-base">
              Nits (20:00h a 08:00h) i caps de setmana
            </h3>
            <p className="text-xs text-[#d5c4ad]">
              S’aplica durant l’horari nocturn, dissabtes, diumenges i dies festius oficials. La baixada de bandera és de 2,60 € i el preu per quilòmetre és de 1,56 €/km.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#25D366] uppercase bg-[#25D366]/10 px-2.5 py-1 rounded-lg">
                Tarifa T-3 (Preu Tancat)
              </span>
              <span className="text-xs text-[#25D366]">Reserva Prèvia</span>
            </div>
            <h3 className="font-outfit font-bold text-white text-base">
              Tarifa tancada per reserva anticipada
            </h3>
            <p className="text-xs text-[#d5c4ad]">
              Permet conèixer l’import exacte abans de pujar al cotxe calculat pel traçat òptim. A RodaTaxi t’oferim aquesta opció directa si reserves per WhatsApp.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#ffc247] uppercase bg-[#ffc247]/10 px-2.5 py-1 rounded-lg">
                Tarifa T-4 (Fixa Port - Aeroport)
              </span>
              <span className="text-xs text-[#d5c4ad]">Tarifa plana</span>
            </div>
            <h3 className="font-outfit font-bold text-white text-base">
              Moll Adossat (Port Creuers) ⇄ Aeroport
            </h3>
            <p className="text-xs text-[#d5c4ad]">
              Tarifa plana regulada de 45,00 € fixos per trajecte directe entre el Port de Creuers de Barcelona i les terminals T1 o T2 de l’aeroport, sense sorpreses.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Official Supplements breakdown */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <AlertCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Suplements oficials: Què es cobra i què és gratuït?</span>
        </h2>
        <p>
          Per evitar qualsevol malentès, és molt important distingir els suplements que la normativa permet afegir legalment al taxímetre d’aquells que <strong className="text-white">mai no s’han de cobrar</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] space-y-3">
            <h3 className="font-outfit font-bold text-white text-base text-[#ffc247] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#ffc247]" />
              <span>Suplements legals permesos (AMB)</span>
            </h3>
            <ul className="space-y-2 text-xs text-[#d5c4ad]">
              <li className="flex items-start justify-between gap-2 border-b border-[#25262c] pb-1.5">
                <span>Origen o destinació Aeroport Josep Tarradellas</span>
                <strong className="text-white font-mono shrink-0">+4,50 €</strong>
              </li>
              <li className="flex items-start justify-between gap-2 border-b border-[#25262c] pb-1.5">
                <span>Origen Estació de Barcelona Sants</span>
                <strong className="text-white font-mono shrink-0">+2,50 €</strong>
              </li>
              <li className="flex items-start justify-between gap-2 border-b border-[#25262c] pb-1.5">
                <span>Origen o destinació Moll Adossat (Port de Creuers)</span>
                <strong className="text-white font-mono shrink-0">+4,50 €</strong>
              </li>
              <li className="flex items-start justify-between gap-2 border-b border-[#25262c] pb-1.5">
                <span>Vehicles de més de 4 places (a partir del 5è passatger)</span>
                <strong className="text-white font-mono shrink-0">+4,50 €</strong>
              </li>
              <li className="flex items-start justify-between gap-2">
                <span>Nits especials (Cap d’Any i revetlla de Sant Joan)</span>
                <strong className="text-white font-mono shrink-0">+3,50 €</strong>
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#1b1b1f] border border-[#25D366]/30 space-y-3">
            <h3 className="font-outfit font-bold text-white text-base text-[#25D366] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#25D366]" />
              <span>Serveis 100% GRATUÏTS (Sense suplements)</span>
            </h3>
            <ul className="space-y-2.5 text-xs text-[#d5c4ad]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span><strong>Equipatge i maletes:</strong> Sense cost addicional per maletes de mà o grans.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span><strong>Cadires de rodes i cotxets:</strong> Transport gratuït obligatori per llei.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span><strong>Gossos pigall o d’assistència:</strong> Sense suplement.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                <span><strong>Pagament amb targeta:</strong> Cap comissió addicional per pagar amb TPV.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#151619] border border-[#ffc247]/30 text-xs text-[#d5c4ad] flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
          <span>
            <strong className="text-white">Tarifa mínima de l’Aeroport:</strong> La normativa de l’AMB fixa que qualsevol trajecte que s’iniciï a les terminals T1 o T2 de l’aeroport té una tarifa mínima de <strong className="text-[#ffc247]">21,00 €</strong> (incloent-hi la baixada de bandera i el suplement d’aeroport).
          </span>
        </div>
      </section>

      {/* Section 3: Pricing Table by Area */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
            <Plane className="w-7 h-7 text-[#ffc247] shrink-0" />
            <span>Preus estimats i temps de viatge des de l’Aeroport del Prat</span>
          </h2>
          <p className="text-sm">
            Per facilitar la teva planificació, hem resumit els costos orientatius i temps habituals de trajecte des de les terminals T1 i T2 fins als principals punts de Barcelona i rodalies:
          </p>
        </div>

        {/* Responsive Table Container */}
        <div className="overflow-x-auto rounded-2xl border border-[#2a2b30] bg-[#151619]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#1b1b1f] border-b border-[#2a2b30] text-[#ffc247] font-outfit uppercase text-[11px] tracking-wider">
              <tr>
                <th className="p-3.5 sm:p-4">Destinació / Zona</th>
                <th className="p-3.5 sm:p-4">Temps aproximat</th>
                <th className="p-3.5 sm:p-4">Distància</th>
                <th className="p-3.5 sm:p-4 text-right">Preu estimat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#25262c]">
              {fareTable.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#1b1b1f]/60 transition-colors">
                  <td className="p-3.5 sm:p-4 font-semibold text-white">
                    {row.zone}
                  </td>
                  <td className="p-3.5 sm:p-4 text-[#d5c4ad] whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#ffc247]" />
                      <span>{row.time}</span>
                    </span>
                  </td>
                  <td className="p-3.5 sm:p-4 text-[#d5c4ad] whitespace-nowrap font-mono">
                    {row.distance}
                  </td>
                  <td className="p-3.5 sm:p-4 text-right font-bold text-[#ffc247] font-mono text-sm whitespace-nowrap">
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-[#d5c4ad]/70 italic">
          * Els imports són aproximats i poden variar lleugerament en funció de l’estat del trànsit, condicions meteorològiques o si el trajecte és en horari diürn o nocturn.
        </p>
      </section>

      {/* Section 4: Taxi vs VTC comparison */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <TrendingDown className="w-7 h-7 text-[#25D366] shrink-0" />
          <span>Taxi oficial vs VTC (Uber/Cabify) a Barcelona: Què val més la pena?</span>
        </h2>
        <p>
          Molts viatgers dubten entre demanar una aplicació de VTC o optar per un servei de taxi oficial. A Barcelona, el taxi compta amb avantatges decisius que sovint s’ignoren:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-5 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] space-y-2">
            <span className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#ffc247]" />
              <span>Carrils Bus-Taxi Exclusius</span>
            </span>
            <p className="text-xs text-[#d5c4ad]">
              A Barcelona, només els taxis oficials tenen dret a circular pels carrils reservats d’alta velocitat. Això et permet estalviar fins a <strong className="text-white">20-25 minuts</strong> d’embussos a la Gran Via i als accessos a l’aeroport.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] space-y-2">
            <span className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#25D366]" />
              <span>Sense Tarifes Dinàmiques</span>
            </span>
            <p className="text-xs text-[#d5c4ad]">
              Les plataformes VTC apliquen multiplicadors automàtics x2 o x3 quan plou, a la sortida de concerts o durant fires (com el MWC), arribant a costar més de 80 € pel mateix trajecte. El taxi té preus sempre regulats.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] space-y-2">
            <span className="text-base font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#ffc247]" />
              <span>Recollida Directa a Terminal</span>
            </span>
            <p className="text-xs text-[#d5c4ad]">
              A la T1 i T2 de l’aeroport, els taxis tenen parades i accessos prioritaris directament a la sortida d’arribades, sense haver de caminar fins a aparcaments remots com passa amb les VTC.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: How to book & ask for fare quote */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-[#25D366] shrink-0" />
          <span>Com demanar un pressupost transparent per WhatsApp?</span>
        </h2>
        <p>
          Amb <strong className="text-white">RodaTaxi</strong> no has d’esperar al taxímetre per saber quant et costarà. Pots contactar amb nosaltres abans de sortir i rebre un pressupost estimat immediat:
        </p>

        <div className="p-6 rounded-2xl bg-[#151619] border border-[#25262c] space-y-3">
          <h3 className="text-white font-outfit font-bold text-base">
            Només has d’enviar un missatge al <span className="text-[#ffc247]">+34 687 71 84 47</span> amb:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
              <span>Punt de recollida (carrer, hotel o terminal T1/T2)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
              <span>Destinació exacta</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
              <span>Data i hora desitjades</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
              <span>Nombre de passatgers i maletes grans</span>
            </div>
          </div>
          <p className="text-xs text-[#d5c4ad] pt-2">
            El nostre equip et respondrà en pocs minuts confirmant la disponibilitat del vehicle i el cost estimat del viatge.
          </p>
        </div>
      </section>

      {/* Section 6: FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre les tarifes de taxi a Barcelona</span>
        </h2>
        <div className="space-y-2 pt-2">
          {fareFaqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-outfit font-bold text-white text-sm sm:text-base hover:text-[#ffc247] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#ffc247] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#d5c4ad] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-[#d5c4ad] leading-relaxed border-t border-[#2a2b30]/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1b1b1f] via-[#151619] to-[#121316] border-2 border-[#ffc247]/50 p-6 sm:p-8 space-y-5">
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-outfit font-black text-white">
            Calcula o reserva el teu trasllat amb RodaTaxi
          </h3>
          <p className="text-sm sm:text-base text-[#d5c4ad]">
            Servei 24/7 a tot Barcelona, L’Hospitalet de Llobregat i l’Aeroport del Prat. Atenció personalitzada, conductors professionals i resposta ràpida.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola,%20voldria%20consultar%20el%20preu%20i%20disponibilitat%20d%27un%20taxi%20a%20Barcelona"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-black" />
            <span>Preguntar preu per WhatsApp</span>
          </a>
          <a
            href="tel:+34687718447"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#ffc247] hover:bg-[#ffd680] text-[#412d00] font-manrope font-bold text-sm tracking-wide shadow-lg shadow-[#ffc247]/20 transition-all cursor-pointer"
          >
            <Phone className="w-5 h-5 fill-[#412d00]" />
            <span>Trucar al +34 687 71 84 47</span>
          </a>
        </div>
      </div>
    </div>
  );
};
