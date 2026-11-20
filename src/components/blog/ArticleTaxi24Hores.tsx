import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Plane,
  Train,
  Building2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Clock,
  Car,
  HelpCircle,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxi24HoresProps {
  t: Translations;
}

export const ArticleTaxi24Hores: React.FC<ArticleTaxi24HoresProps> = ({ t }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const blogFaqs = [
    {
      q: 'Puc reservar un taxi per WhatsApp?',
      a: 'Sí. Pots contactar amb RodaTaxi directament per WhatsApp al +34 687 71 84 47. Indica el punt de recollida, la destinació, l’hora i el nombre de passatgers.',
    },
    {
      q: 'Feu trasllats a T1 i T2 de l’Aeroport del Prat?',
      a: 'Sí. Oferim trasllats entre Barcelona, L’Hospitalet, l’àrea metropolitana i les terminals T1 i T2 de l’Aeroport Josep Tarradellas Barcelona-El Prat.',
    },
    {
      q: 'Puc reservar un taxi amb diversos dies d’antelació?',
      a: 'Sí. Pots sol·licitar una reserva anticipada indicant la data i hora de recollida.',
    },
    {
      q: 'Quins mètodes de pagament accepteu?',
      a: 'Pots consultar la disponibilitat de targeta, Bizum i efectiu en el moment de confirmar el servei.',
    },
    {
      q: 'Feu viatges de llarga distància fora de Barcelona?',
      a: 'Sí. Realitzem trasllats interurbans a Sitges, Girona, Tarragona, Costa Brava i altres destinacions.',
    },
    {
      q: 'Hi ha disponibilitat de matinada?',
      a: 'Sí. El servei de taxi funciona 24 hores al dia per cobrir vols a primera hora, tornades nocturnes i emergències.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Article Lead Introduction */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Moure’s per Barcelona i la seva àrea metropolitana exigeix un transport ràpid, segur i disponible les 24 hores del dia. Tant si necessites un trasllat urgent a l’Aeroport Josep Tarradellas Barcelona-El Prat, com si arribes a l’estació de Sants o busques un taxi de confiança a L’Hospitalet de Llobregat, comptar amb un servei professional marca la diferència.
        </p>
        <p>
          A <strong className="text-white">RodaTaxi</strong> oferim servei de taxi privat a Barcelona i connexions metropolitanes amb atenció directa per WhatsApp al <strong className="text-[#ffc247]">+34 687 71 84 47</strong>.
        </p>
      </div>

      {/* Section 1 */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Taxi Barcelona 24 hores amb disponibilitat immediata</span>
        </h2>
        <p>
          Barcelona és una ciutat que mai no s’atura: vols a primera hora del matí, trens nocturns, congressos com el Mobile World Congress, reunions d’empresa i oci nocturn. Per això, el nostre servei de taxi està disponible les 24 hores del dia, els 7 dies de la setmana.
        </p>
        <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl">
          <h3 className="font-outfit font-bold text-white text-base mb-3 text-[#ffc247]">
            Pots sol·licitar el teu taxi a Barcelona per a:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
            {[
              'Trasllats a l’Aeroport del Prat (T1 i T2)',
              'Viatges des de l’estació de Barcelona Sants',
              'Connexions amb l’Estació del Nord i estacions d’autobusos',
              'Trajectes urbans a qualsevol barri de Barcelona',
              'Desplaçaments a L’Hospitalet de Llobregat',
              'Mobilitat per a congressos a Fira de Barcelona (Gran Via i Montjuïc)',
              'Trasllats a hotels, apartaments turístics i centres de negocis',
              'Viatges nocturns amb total seguretat',
              'Trajectes d’urgència les 24 hores',
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Plane className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Taxi a l’Aeroport de Barcelona-El Prat: T1 i T2</span>
        </h2>
        <p>
          L’Aeroport Josep Tarradellas Barcelona-El Prat és un dels centres de connexió més concorreguts d’Europa. Arribar a temps per facturar l’equipatge o tenir un vehicle esperant-te en aterrar és essencial per evitar cues i retards.
        </p>
        <div className="bg-[#1b1b1f] border border-[#ffc247]/30 p-6 rounded-2xl space-y-4">
          <h3 className="font-outfit font-bold text-white text-lg">
            Per què reservar un taxi a l’Aeroport del Prat?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              'Servei directe porta a porta sense transbords',
              'Connexió directa tant amb la Terminal 1 (T1) com amb la Terminal 2 (T2)',
              'Estalvi de temps respecte al transport públic',
              'Cap preocupació per aparcaments cars o horaris restringits',
              'Espai per a maletes de totes les mides',
              'Conductors amb experiència i rutes òptimes',
              'Servei disponible les 24 hores, ideal per a vols de matinada',
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white">
          Taxi des de l’Aeroport del Prat fins a Barcelona
        </h2>
        <p>
          Si acabes d’aterrar a l’Aeroport del Prat, pots demanar el teu taxi per traslladar-te directament al centre de Barcelona o a qualsevol altre punt:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
          {[
            'Eixample',
            'Gràcia',
            'Poblenou',
            'Sarrià-Sant Gervasi',
            'Les Corts',
            'Ciutat Vella',
            'Sants-Montjuïc',
            'Sant Martí',
            'Horta-Guinardó',
            'L’Hospitalet de Llobregat',
            'Cornellà de Llobregat',
            'El Prat de Llobregat',
            'Sant Boi de Llobregat',
          ].map((zone, idx) => (
            <div key={idx} className="p-2.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-center text-[#d5c4ad]">
              {zone}
            </div>
          ))}
        </div>
      </section>

      {/* Section 4 */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MapPin className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Taxi a L’Hospitalet de Llobregat</span>
        </h2>
        <p>
          L’Hospitalet de Llobregat és la segona ciutat més poblada de Catalunya i un nus clau de comunicació i negocis. A RodaTaxi cobrim tots els seus barris i zones d’activitat:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {[
            'Bellvitge',
            'Collblanc',
            'La Torrassa',
            'Santa Eulàlia',
            'Centre de L’Hospitalet',
            'Can Serra i Pubilla Cases',
            'Granvia L’H i Districte Econòmic',
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 p-3 rounded-xl bg-[#151619] border border-[#25262c]">
              <MapPin className="w-4 h-4 text-[#ffc247] shrink-0" />
              <span className="font-semibold text-white">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-sm">
          A més, oferim servei prioritari per a congressistes i visitants de <strong className="text-white">Fira Barcelona Gran Via</strong>, facilitant trasllats ràpids a l’aeroport, hotels i el centre de Barcelona.
        </p>
      </section>

      {/* Section 5: Stations */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Train className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Trasllats a Barcelona Sants i estacions de tren</span>
        </h2>
        <p>
          L’estació de Barcelona Sants és el principal punt d’arribada i sortida de trens d’alta velocitat (AVE, Avlo, Ouigo, Iryo) i Rodalies. Si viatges per negocis o vacances, t’oferim un servei de taxi puntual per connectar Sants amb:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="p-4 rounded-xl bg-[#1b1b1f] border border-[#2a2b30]">
            <strong className="text-white block mb-1">Aeroport del Prat</strong>
            <span className="text-xs text-[#d5c4ad]">Trajecte ràpid sense necessitat de transbordaments.</span>
          </div>
          <div className="p-4 rounded-xl bg-[#1b1b1f] border border-[#2a2b30]">
            <strong className="text-white block mb-1">Hotels de Barcelona</strong>
            <span className="text-xs text-[#d5c4ad]">Directe a la recepció del teu hotel o apartament.</span>
          </div>
          <div className="p-4 rounded-xl bg-[#1b1b1f] border border-[#2a2b30]">
            <strong className="text-white block mb-1">Port de Creuers</strong>
            <span className="text-xs text-[#d5c4ad]">Connexió directa amb les terminals del Port de Barcelona.</span>
          </div>
        </div>
      </section>

      {/* Section 6: Hotels & Meet & Greet */}
      <section className="space-y-6 border-t border-[#2a2b30] pt-8">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
            <Building2 className="w-7 h-7 text-[#ffc247] shrink-0" />
            <span>Taxi per a hotels de Barcelona</span>
          </h2>
          <p>
            Oferim recollides i trasllats per a hostes d’hotels a Barcelona, L’Hospitalet i rodalies per a turistes, viatgers de negocis, famílies, delegacions corporatives i grups.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#151619] border border-[#25262c] space-y-3">
          <h3 className="text-xl font-outfit font-bold text-white flex items-center gap-2 text-[#ffc247]">
            <ShieldCheck className="w-5 h-5 text-[#ffc247]" />
            <span>Servei Meet & Greet a l’Aeroport de Barcelona</span>
          </h3>
          <p className="text-sm">
            Per a una experiència més còmoda, oferim el servei Meet & Greet: el conductor t’espera a la zona d’arribades amb un cartell personalitzat, t’ajuda amb les maletes i t’acompanya directament al vehicle.
          </p>
        </div>
      </section>

      {/* Section 7: Interurbans */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Car className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Viatges interurbans des de Barcelona</span>
        </h2>
        <p>
          A més dels trajectes urbans i metropolitans, realitzem rutes de llarga distància amb sortida o destinació Barcelona:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {[
            'Sitges i Vilanova',
            'Castelldefels i Gavà',
            'Girona i Costa Brava',
            'Tarragona i PortAventura',
            'Montserrat',
            'Vic i Manresa',
            'Mataró i el Maresme',
            'Sabadell i Terrassa',
          ].map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-center font-semibold text-white">
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: 6 Principles */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white">
          Taxi premium a Barcelona: comoditat i atenció personal
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {[
            { title: '1. Puntualitat garantida', desc: 'Arribem a l’hora pactada perquè no perdis cap vol, tren o reunió.' },
            { title: '2. Conductors professionals', desc: 'Xofers amb experiència, atenció discreta i tracte proper.' },
            { title: '3. Comunicació directa', desc: 'Sense contestadors ni esperes llargues: resposta ràpida per WhatsApp.' },
            { title: '4. Vehicles confortables', desc: 'Flota neta, climatitzada i amb manteniment periòdic.' },
            { title: '5. Coneixement de Barcelona', desc: 'Rutes eficients per evitar retards i congestions de trànsit.' },
            { title: '6. Pagament flexible', desc: 'Consulta les opcions de pagament disponibles (targeta, Bizum, efectiu).' },
          ].map((principle, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] space-y-1.5">
              <h3 className="font-outfit font-bold text-[#ffc247] text-base">{principle.title}</h3>
              <p className="text-xs text-[#d5c4ad] leading-relaxed">{principle.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 9: How to Book on WhatsApp */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <MessageCircle className="w-7 h-7 text-[#25D366] shrink-0" />
          <span>Com reservar un taxi a Barcelona per WhatsApp?</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <span className="text-xs font-mono font-bold text-[#ffc247] uppercase">Pas 1</span>
            <h3 className="font-outfit font-bold text-white text-base">Envia un missatge</h3>
            <p className="text-xs text-[#d5c4ad]">
              Escriu al <strong className="text-white">+34 687 71 84 47</strong> o clica al botó de WhatsApp.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <span className="text-xs font-mono font-bold text-[#ffc247] uppercase">Pas 2</span>
            <h3 className="font-outfit font-bold text-white text-base">Indica les dades</h3>
            <p className="text-xs text-[#d5c4ad]">
              Origen, destinació, data, hora, número de passatgers i maletes o número de vol.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#151619] border border-[#25262c] space-y-2">
            <span className="text-xs font-mono font-bold text-[#ffc247] uppercase">Pas 3</span>
            <h3 className="font-outfit font-bold text-white text-base">Confirmació immediata</h3>
            <p className="text-xs text-[#d5c4ad]">
              Rebràs la confirmació del teu servei sense complicacions.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntes freqüents sobre el servei de taxi a Barcelona</span>
        </h2>
        <div className="space-y-2 pt-2">
          {blogFaqs.map((faq, index) => {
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
            Reserva el teu taxi a Barcelona avui
          </h3>
          <p className="text-sm sm:text-base text-[#d5c4ad]">
            Tant si viatges demà al matí a l’Aeroport del Prat com si necessites un vehicle ara mateix, estem a la teva disposició les 24 hores.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href="https://wa.me/34687718447"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-black" />
            <span>Contactar per WhatsApp</span>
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
