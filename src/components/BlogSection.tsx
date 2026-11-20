import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  Phone,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  CheckCircle2,
  Plane,
  Train,
  Building2,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
  Share2,
  Check,
} from 'lucide-react';
import { Translations } from '../types';

interface BlogSectionProps {
  t: Translations;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ t }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href.split('#')[0] + '#blog');
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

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
      q: 'Feu trajectes fora de Barcelona?',
      a: 'Sí. Realitzem diversos trajectes interurbans i de llarg recorregut. Consulta\'ns la destinació i et confirmarem la disponibilitat i les condicions.',
    },
    {
      q: 'Què passa si el meu vol arriba amb retard?',
      a: 'Per als serveis aeroportuaris en què s’ha acordat el seguiment del vol, podem adaptar la recollida als canvis de l’horari d’arribada. Consulta les condicions en fer la reserva.',
    },
  ];

  return (
    <section
      id="blog"
      aria-label="Blog RodaTaxi Barcelona"
      className="py-16 md:py-24 bg-[#121316] relative overflow-hidden scroll-mt-24 md:scroll-mt-28"
    >
      {/* Background Decorative Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#ffc247]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#25D366]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] text-xs font-mono font-bold tracking-widest uppercase mb-3 shadow-inner">
            <BookOpen className="w-3.5 h-3.5 text-[#ffc247]" />
            <span>Guia Oficial & Blog</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-outfit font-black tracking-tight text-white mb-4">
            Blog & Guies de Mobilitat a Barcelona
          </h2>
          <p className="text-base sm:text-lg font-manrope text-[#d5c4ad]">
            Consells experts, rutes recomanades, trasllats a l'aeroport El Prat i tota la informació per moure't sense esperes per l'Àrea Metropolitana.
          </p>
        </div>

        {/* Featured Article Card */}
        <article
          id="featured-blog-post"
          className="bg-[#1b1b1f] border border-[#2a2b30] rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden"
        >
          {/* Article Header & Meta */}
          <div className="border-b border-[#2a2b30] pb-6 mb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-manrope font-semibold text-[#d5c4ad] mb-4">
              <span className="px-2.5 py-1 rounded-md bg-[#ffc247]/10 text-[#ffc247] border border-[#ffc247]/30 font-bold uppercase tracking-wider text-[11px]">
                Article Destacat
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#ffc247]" />
                8 min de lectura
              </span>
              <span className="hidden sm:inline text-neutral-600">•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#ffc247]" />
                Actualitzat 2026
              </span>
              <span className="hidden sm:inline text-neutral-600">•</span>
              <span className="text-[#ffc247] font-bold">RodaTaxi Barcelona 24/7</span>
            </div>

            {/* Exact Post Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-outfit font-black text-white leading-tight mb-4">
              Taxi a Barcelona 24 hores: trasllats a l’Aeroport del Prat, estacions i tota l’Àrea Metropolitana
            </h1>

            {/* Article Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <a
                  href="https://wa.me/34687718447?text=Hola%2C%20vull%20demanar%20un%20taxi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs transition-all active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-black" />
                  <span>Demanar per WhatsApp</span>
                </a>
                <a
                  href="tel:+34687718447"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#ffc247] hover:bg-[#e0a838] text-[#412d00] font-bold text-xs transition-all active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5 fill-[#412d00]" />
                  <span>Trucar (+34 687 71 84 47)</span>
                </a>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25262c] hover:bg-[#2e2f38] text-[#d5c4ad] hover:text-white text-xs font-semibold transition-all"
                  title="Compartir enllaç"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#25D366]" />
                      <span className="text-[#25D366]">Copiat!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Compartir</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25262c] hover:bg-[#2e2f38] text-[#ffc247] text-xs font-bold transition-all"
                >
                  {isExpanded ? (
                    <>
                      <span>Plegar article</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <span>Llegir article complet</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Article Body Content */}
          <div className="space-y-6 font-manrope text-[#d5c4ad] text-base leading-relaxed">
            {/* Introductory Paragraphs */}
            <p className="text-lg sm:text-xl font-medium text-white/95 leading-relaxed">
              Quan necessites un taxi a Barcelona, la rapidesa, la puntualitat i la confiança són essencials. Tant si has d’anar a l’Aeroport Josep Tarradellas Barcelona-El Prat, arribar a temps a l’Estació de Barcelona Sants, desplaçar-te per L’Hospitalet o fer un trajecte interurbà, disposar d’un servei professional i disponible les 24 hores marca la diferència.
            </p>

            <p>
              A RodaTaxi Barcelona oferim un servei de taxi premium amb disponibilitat 24/7, cobertura a Barcelona i tota l’àrea metropolitana, i contacte directe amb el xofer mitjançant trucada o WhatsApp.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#ffc247]/10 border border-[#ffc247]/30 text-white font-medium my-4">
              No necessites instal·lar cap aplicació ni omplir formularis llargs. Indica'ns on ets, on vols anar i a quina hora, i coordinarem el teu trajecte de manera ràpida i senzilla.
            </div>

            {/* Quick Overview Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
              <div className="p-3.5 rounded-xl bg-[#25262c] border border-[#2a2b30] text-center">
                <Plane className="w-5 h-5 text-[#ffc247] mx-auto mb-1.5" />
                <div className="text-xs font-bold text-white">Aeroport T1 & T2</div>
                <div className="text-[11px] text-[#d5c4ad]">Seguiment de vol</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#25262c] border border-[#2a2b30] text-center">
                <Train className="w-5 h-5 text-[#ffc247] mx-auto mb-1.5" />
                <div className="text-xs font-bold text-white">Estació Sants</div>
                <div className="text-[11px] text-[#d5c4ad]">Connexió AVE / Llarga</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#25262c] border border-[#2a2b30] text-center">
                <Building2 className="w-5 h-5 text-[#ffc247] mx-auto mb-1.5" />
                <div className="text-xs font-bold text-white">Seu a L'Hospitalet</div>
                <div className="text-[11px] text-[#d5c4ad]">Fira Gran Via & BCN</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#25262c] border border-[#2a2b30] text-center">
                <ShieldCheck className="w-5 h-5 text-[#25D366] mx-auto mb-1.5" />
                <div className="text-xs font-bold text-white">Servei 24 Hores</div>
                <div className="text-[11px] text-[#d5c4ad]">Sense esperes ni apps</div>
              </div>
            </div>

            {/* Collapsible / Expandable Full Reading Section */}
            {isExpanded && (
              <div className="space-y-8 pt-4 border-t border-[#2a2b30] animate-in fade-in duration-300">
                {/* Section 1 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Taxi Barcelona 24 hores amb disponibilitat immediata
                  </h2>
                  <p>
                    Barcelona és una ciutat activa durant tot el dia. Els vols poden sortir de matinada, els trens tenen horaris molt diversos i les reunions de feina no sempre coincideixen amb l’horari convencional.
                  </p>
                  <p>
                    Per això, comptar amb un taxi 24 hores a Barcelona et permet tenir una opció de transport fiable quan més ho necessites.
                  </p>
                  <div className="bg-[#25262c]/70 border border-[#2a2b30] rounded-2xl p-5">
                    <h3 className="text-sm font-outfit font-bold text-[#ffc247] uppercase tracking-wider mb-3">
                      A RodaTaxi Barcelona pots sol·licitar:
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                      {[
                        'Taxi immediat a Barcelona i L’Hospitalet.',
                        'Reserves amb hores o dies d’antelació.',
                        'Trasllats a l’Aeroport del Prat T1 i T2.',
                        'Recollides a hotels i apartaments.',
                        'Trasllats a Barcelona Sants i altres estacions.',
                        'Serveis corporatius i per a congressos.',
                        'Viatges interurbans i de llarg recorregut.',
                        'Servei Meet & Greet a l’aeroport.',
                        'Trasllats porta a porta.',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-white/90">
                          <CheckCircle2 className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p>
                    La comunicació és directa i sense intermediaris. Pots contactar amb nosaltres per WhatsApp o trucada per confirmar la disponibilitat i les condicions del trajecte.
                  </p>
                </div>

                {/* Section 2 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Taxi a l’Aeroport de Barcelona-El Prat: T1 i T2
                  </h2>
                  <p>
                    Un dels serveis més sol·licitats és el trasllat en taxi a l’Aeroport Barcelona-El Prat.
                  </p>
                  <p>
                    Sortir de casa amb temps suficient és important, però també ho és comptar amb un conductor que conegui les rutes i els accessos a les terminals. Per això oferim trasllats des de Barcelona, L’Hospitalet i diferents punts de l’àrea metropolitana fins a les terminals T1 i T2 de l’Aeroport del Prat.
                  </p>

                  <h3 className="text-lg font-outfit font-bold text-[#ffc247] mt-4">
                    Per què reservar un taxi a l’Aeroport del Prat?
                  </h3>
                  <p>
                    Un trasllat privat et permet evitar canvis de transport, arrossegar l’equipatge per estacions i dependre de diferents connexions.
                  </p>

                  <div className="bg-[#25262c]/70 border border-[#2a2b30] rounded-2xl p-5">
                    <h4 className="text-sm font-outfit font-bold text-white mb-3">
                      El servei de RodaTaxi inclou:
                    </h4>
                    <ul className="space-y-2 text-sm">
                      {[
                        'Recollida al punt acordat.',
                        'Trasllat directe fins a T1 o T2.',
                        'Espai per a passatgers i equipatge.',
                        'Possibilitat de reservar amb antelació.',
                        'Atenció directa per WhatsApp.',
                        'Seguiment de l’horari del vol quan correspon al servei de recollida.',
                        'Servei disponible les 24 hores.',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-white/90">
                          <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p>
                    Si aterres a Barcelona, també podem coordinar una recollida a l’Aeroport del Prat i portar-te directament al teu hotel, domicili, oficina o qualsevol altra destinació.
                  </p>
                </div>

                {/* Section 3 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Taxi des de l’Aeroport del Prat fins a Barcelona
                  </h2>
                  <p>
                    Després d’un vol llarg, l’últim que vols és perdre temps buscant transport.
                  </p>
                  <p>
                    Amb un taxi de l’Aeroport de Barcelona a Barcelona, pots anar directament des de la terminal fins al teu destí sense canvis.
                  </p>
                  <p className="font-semibold text-white">
                    Oferim trasllats cap a diferents zones de Barcelona, incloent-hi:
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm bg-[#25262c]/50 p-4 rounded-xl border border-[#2a2b30]">
                    {[
                      'Eixample.',
                      'Ciutat Vella.',
                      'Gràcia.',
                      'Les Corts.',
                      'Sants-Montjuïc.',
                      'Sarrià-Sant Gervasi.',
                      'Sant Martí.',
                      'Poblenou.',
                      'Horta-Guinardó.',
                    ].map((barri, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-white/90">
                        <MapPin className="w-3.5 h-3.5 text-[#ffc247]" />
                        <span>{barri}</span>
                      </div>
                    ))}
                  </div>
                  <p>
                    També realitzem trasllats cap a L’Hospitalet de Llobregat, Cornellà, Esplugues, Sant Boi, Sant Joan Despí, Gavà, Castelldefels, Sant Cugat, Badalona i altres municipis de l’àrea metropolitana.
                  </p>
                </div>

                {/* Section 4 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Taxi a L’Hospitalet de Llobregat
                  </h2>
                  <p>
                    RodaTaxi té la seva seu a L’Hospitalet de Llobregat, una ubicació estratègica per donar servei ràpid tant a Barcelona ciutat com al Baix Llobregat i altres zones metropolitanes.
                  </p>
                  <p>
                    Si necessites un taxi a L’Hospitalet, podem gestionar tant serveis immediats com reserves anticipades.
                  </p>
                  <p className="font-semibold text-white">Donem cobertura a zones com:</p>
                  <div className="flex flex-wrap gap-2 text-sm">
                    {[
                      'Centre.',
                      'Bellvitge.',
                      'Santa Eulàlia.',
                      'Collblanc.',
                      'La Florida.',
                      'Fira Gran Via.',
                      'Districte Econòmic.',
                    ].map((zone, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-[#25262c] border border-[#2a2b30] text-[#ffc247] font-semibold text-xs"
                      >
                        {zone}
                      </span>
                    ))}
                  </div>
                  <p>
                    La proximitat a Barcelona i a l’Aeroport del Prat permet coordinar nombrosos trajectes urbans, aeroportuaris i corporatius.
                  </p>
                </div>

                {/* Section 5 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Trasllats a Barcelona Sants i estacions de tren
                  </h2>
                  <p>
                    Barcelona Sants és un dels principals punts de connexió ferroviària de la ciutat, especialment per als passatgers de l’AVE i altres serveis de llarga distància.
                  </p>
                  <p>
                    Si tens un tren a primera hora, arribes amb equipatge o simplement vols evitar complicacions, pots reservar un taxi fins a Barcelona Sants.
                  </p>
                  <p>
                    També oferim trasllats relacionats amb altres estacions de Barcelona, coordinant la recollida segons l’horari previst del teu tren.
                  </p>
                  <p className="font-medium text-white italic">
                    El nostre objectiu és senzill: que arribis al teu punt de sortida amb temps suficient i sense haver de preocupar-te pel transport.
                  </p>
                </div>

                {/* Section 6 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Taxi per a hotels de Barcelona
                  </h2>
                  <p>
                    Els visitants que arriben a Barcelona sovint necessiten un transport directe entre l’aeroport, l’estació i l’hotel.
                  </p>
                  <p>
                    RodaTaxi ofereix trasllats a hotels de Barcelona i l’àrea metropolitana, amb servei porta a porta.
                  </p>
                  <div className="bg-[#25262c]/70 border border-[#2a2b30] rounded-2xl p-5">
                    <h3 className="text-sm font-outfit font-bold text-white mb-3">
                      És una opció especialment pràctica per a:
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                      {[
                        'Turistes amb equipatge.',
                        'Famílies.',
                        'Viatgers de negocis.',
                        'Clients internacionals.',
                        'Hostes d’hotels.',
                        'Persones que arriben de matinada.',
                        'Grups que necessiten un trasllat coordinat.',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-white/90">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ffc247]"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p>
                    Si coneixes l’hora d’arribada, pots reservar el servei amb antelació perquè el trajecte estigui planificat abans del teu viatge.
                  </p>
                </div>

                {/* Section 7 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Servei Meet & Greet a l’Aeroport de Barcelona
                  </h2>
                  <p>
                    Per a clients que busquen una experiència més personalitzada, oferim servei Meet & Greet a l’Aeroport Barcelona-El Prat.
                  </p>
                  <p>
                    El conductor pot esperar-te al punt acordat de la terminal amb identificació personalitzada, ajudar-te amb l’equipatge i acompanyar-te fins al vehicle.
                  </p>
                  <div className="bg-[#25262c]/70 border border-[#2a2b30] rounded-2xl p-5">
                    <h3 className="text-sm font-outfit font-bold text-white mb-3">
                      Aquest servei és especialment útil per a:
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                      {[
                        'Executius i directius.',
                        'Clients internacionals.',
                        'Empreses.',
                        'Participants en congressos.',
                        'Famílies que viatgen amb nens.',
                        'Persones que visiten Barcelona per primera vegada.',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-white/90">
                          <CheckCircle2 className="w-4 h-4 text-[#ffc247] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="font-semibold text-white">
                    La idea és que, quan arribis, tinguis el transport resolt.
                  </p>
                </div>

                {/* Section 8 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Taxi corporatiu i transport per a empreses
                  </h2>
                  <p>
                    Barcelona acull congressos, fires, reunions i esdeveniments empresarials durant tot l’any.
                  </p>
                  <p>
                    Per a empreses i organitzadors d’esdeveniments, la mobilitat dels participants pot ser una part important de l’experiència.
                  </p>
                  <p>
                    RodaTaxi ofereix transport corporatiu i serveis MICE per facilitar els desplaçaments entre aeroports, hotels, oficines, restaurants, recintes firals i altres punts de la ciutat.
                  </p>
                  <p>
                    Donem servei especialment a zones com Fira Barcelona Gran Via i Montjuïc, així com a diferents àrees empresarials de Barcelona i L’Hospitalet.
                  </p>
                  <p>
                    Per a serveis recurrents, també és possible coordinar la logística dels trajectes i establir una comunicació directa per agilitzar les reserves.
                  </p>
                </div>

                {/* Section 9 */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Viatges interurbans des de Barcelona
                  </h2>
                  <p>
                    No tots els trajectes acaben dins de Barcelona.
                  </p>
                  <p>
                    Si necessites un taxi de Barcelona a Girona, Tarragona, Sitges, Costa Brava, PortAventura o Andorra, podem estudiar el trajecte i acordar les condicions abans de la sortida.
                  </p>
                  <p>
                    Els viatges de llarg recorregut són una alternativa còmoda quan vols evitar transbordaments i arribar directament al teu destí.
                  </p>
                  <div className="bg-[#25262c]/70 border border-[#2a2b30] rounded-2xl p-5">
                    <h3 className="text-sm font-outfit font-bold text-white mb-3">
                      Algunes destinacions habituals inclouen:
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2 text-sm">
                      {[
                        'Barcelona – Sitges.',
                        'Barcelona – Girona.',
                        'Barcelona – Tarragona.',
                        'Barcelona – Costa Brava.',
                        'Barcelona – PortAventura.',
                        'Barcelona – Andorra.',
                        'L’Hospitalet – Aeroport del Prat.',
                        'Aeroport del Prat – altres municipis de Catalunya.',
                      ].map((route, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-white/90">
                          <ArrowRight className="w-4 h-4 text-[#ffc247] shrink-0" />
                          <span>{route}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#d5c4ad]">
                    Per als trajectes interurbans, consulta la tarifa i les condicions abans de confirmar la reserva.
                  </p>
                </div>

                {/* Section 10: 6 Principles */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Taxi premium a Barcelona: comoditat i atenció personal
                  </h2>
                  <p>
                    Un taxi premium no significa només un vehicle confortable. També significa tenir una comunicació clara, puntualitat i una experiència de transport cuidada.
                  </p>
                  <p className="font-semibold text-white">
                    A RodaTaxi treballem amb una filosofia basada en sis principis:
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-[#ffc247] font-bold text-base mb-1">1. Puntualitat</div>
                      <p className="text-sm text-[#d5c4ad]">
                        Quan reserves un taxi per arribar a l’aeroport, una reunió o una estació, l’horari és important. Planifiquem cada servei per complir l’hora acordada.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-[#ffc247] font-bold text-base mb-1">2. Conductors professionals</div>
                      <p className="text-sm text-[#d5c4ad]">
                        El servei és gestionat per conductors professionals i acreditats, amb experiència en trajectes urbans, aeroportuaris i interurbans.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-[#ffc247] font-bold text-base mb-1">3. Comunicació directa</div>
                      <p className="text-sm text-[#d5c4ad]">
                        Pots contactar directament amb nosaltres per WhatsApp o telèfon. Evitem processos innecessaris i facilitem una comunicació ràpida.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-[#ffc247] font-bold text-base mb-1">4. Vehicles confortables</div>
                      <p className="text-sm text-[#d5c4ad]">
                        Els vehicles es mantenen nets i preparats per oferir un trajecte còmode tant per a desplaçaments curts com per a viatges de llarg recorregut.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-[#ffc247] font-bold text-base mb-1">5. Coneixement de Barcelona</div>
                      <p className="text-sm text-[#d5c4ad]">
                        Conèixer Barcelona, L’Hospitalet i les principals vies de l’àrea metropolitana permet planificar millor els desplaçaments segons les condicions del trajecte.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-[#ffc247] font-bold text-base mb-1">6. Pagament flexible</div>
                      <p className="text-sm text-[#d5c4ad]">
                        Pots pagar el servei mitjançant targeta, Bizum o efectiu, segons les condicions aplicables al trajecte.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Section 11: How to book via WhatsApp */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Com reservar un taxi a Barcelona per WhatsApp?
                  </h2>
                  <p>Reservar el teu taxi és molt senzill.</p>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-mono font-bold text-[#ffc247] uppercase">Pas 1</div>
                        <div className="text-base font-bold text-white">Contacta amb nosaltres</div>
                        <p className="text-sm text-[#d5c4ad]">Truca al +34 687 71 84 47 o envia un WhatsApp.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href="tel:+34687718447"
                          className="px-3 py-1.5 rounded-xl bg-[#ffc247] text-[#412d00] text-xs font-bold"
                        >
                          Trucar
                        </a>
                        <a
                          href="https://wa.me/34687718447"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-[#25D366] text-black text-xs font-bold"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-xs font-mono font-bold text-[#ffc247] uppercase">Pas 2</div>
                      <div className="text-base font-bold text-white mb-2">Indica les dades del trajecte</div>
                      <p className="text-sm text-[#d5c4ad] mb-3">Necessitem saber:</p>
                      <ul className="grid sm:grid-cols-2 gap-2 text-sm text-white/90">
                        {[
                          'Punt de recollida.',
                          'Destinació.',
                          'Dia i hora.',
                          'Nombre de passatgers.',
                          'Quantitat aproximada d’equipatge.',
                          'Si necessites un servei immediat o una reserva futura.',
                        ].map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ffc247]"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <div className="text-xs font-mono font-bold text-[#ffc247] uppercase">Pas 3</div>
                      <div className="text-base font-bold text-white">Rep la confirmació</div>
                      <p className="text-sm text-[#d5c4ad]">
                        Et confirmarem la disponibilitat i coordinarem la recollida.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-white text-sm font-medium">
                    Sense formularis llargs, sense processos complicats i sense necessitat de descarregar una aplicació.
                  </div>
                </div>

                {/* Section 12: Zones */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Zones on oferim servei de taxi
                  </h2>
                  <p>
                    La nostra cobertura inclou Barcelona ciutat i una àmplia part de l’àrea metropolitana.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <h3 className="font-bold text-white text-base mb-1">Barcelona ciutat</h3>
                      <p className="text-sm text-[#d5c4ad]">
                        Eixample, Ciutat Vella, Gràcia, Les Corts, Sarrià-Sant Gervasi, Sants-Montjuïc, Sant Martí, Poblenou i Horta-Guinardó.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <h3 className="font-bold text-white text-base mb-1">L’Hospitalet de Llobregat</h3>
                      <p className="text-sm text-[#d5c4ad]">
                        Centre, Bellvitge, Santa Eulàlia, Collblanc, La Florida, Fira Gran Via i Districte Econòmic.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <h3 className="font-bold text-white text-base mb-1">Baix Llobregat</h3>
                      <p className="text-sm text-[#d5c4ad]">
                        Cornellà de Llobregat, Esplugues, Sant Boi, El Prat de Llobregat, Sant Joan Despí, Gavà i Castelldefels.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#25262c] border border-[#2a2b30]">
                      <h3 className="font-bold text-white text-base mb-1">Àrea Metropolitana i Vallès</h3>
                      <p className="text-sm text-[#d5c4ad]">
                        Badalona, Santa Coloma de Gramenet, Sant Cugat del Vallès, Cerdanyola, Sabadell, Terrassa i altres municipis dels voltants.
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#d5c4ad]">
                    Si no veus la teva zona a la llista, contacta amb nosaltres. Podem comprovar la disponibilitat per al teu trajecte concret.
                  </p>
                </div>

                {/* Section 13: Advance Bookings */}
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#ffc247] rounded-full inline-block"></span>
                    Quan és millor reservar el taxi amb antelació?
                  </h2>
                  <p>
                    Tot i que oferim disponibilitat immediata, per a determinats trajectes és recomanable reservar amb antelació.
                  </p>
                  <p className="font-semibold text-white">Especialment si:</p>
                  <div className="bg-[#25262c]/70 border border-[#2a2b30] rounded-2xl p-5">
                    <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                      {[
                        'Tens un vol a primera hora.',
                        'Has d\'arribar a una estació a una hora concreta.',
                        'Tens una reunió o esdeveniment important.',
                        'Viatges amb diverses persones.',
                        'Necessites un servei Meet & Greet.',
                        'Has de fer un trajecte interurbà.',
                        'Necessites coordinar diversos trasllats corporatius.',
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-white/90">
                          <CheckCircle2 className="w-4 h-4 text-[#ffc247] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-sm text-[#d5c4ad]">
                    La reserva anticipada permet planificar millor la recollida i reduir l’estrès el dia del viatge.
                  </p>
                </div>

                {/* Section 14: FAQs with Exact Wording */}
                <div className="space-y-4 pt-2">
                  <h2 className="text-xl sm:text-2xl font-outfit font-bold text-white flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#ffc247]" />
                    Preguntes freqüents sobre el servei de taxi a Barcelona
                  </h2>

                  <div className="space-y-3">
                    {blogFaqs.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={idx}
                          className="rounded-2xl bg-[#25262c] border border-[#2a2b30] overflow-hidden transition-all"
                        >
                          <button
                            onClick={() => toggleFaq(idx)}
                            className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-outfit font-bold text-white text-sm sm:text-base hover:text-[#ffc247] transition-colors"
                          >
                            <span>{faq.q}</span>
                            <ChevronDown
                              className={`w-4 h-4 text-[#ffc247] transition-transform duration-200 shrink-0 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-sm text-[#d5c4ad] font-manrope leading-relaxed border-t border-[#2a2b30]/50 mt-1">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Final Post CTA Banner */}
                <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#1b1b1f] via-[#25262c] to-[#1b1b1f] border-2 border-[#ffc247]/30 shadow-xl space-y-4">
                  <h2 className="text-xl sm:text-2xl font-outfit font-black text-white">
                    Reserva el teu taxi a Barcelona avui
                  </h2>
                  <p className="text-white/90">
                    Necessites un taxi a Barcelona 24 hores, un trasllat a l’Aeroport del Prat o un vehicle per anar des de L’Hospitalet fins a qualsevol punt de l’àrea metropolitana?
                  </p>
                  <p className="text-white/90">
                    A RodaTaxi t’oferim una manera senzilla de reservar: contacte directe per WhatsApp o telèfon, sense formularis innecessaris.
                  </p>
                  <p className="text-sm font-semibold text-[#ffc247]">
                    Tant si necessites un taxi ara mateix com si vols programar una recollida per demà, aquesta és la informació que necessitem:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-medium text-white/95 bg-[#121316]/60 p-4 rounded-2xl border border-[#2a2b30]">
                    <div>📍 Punt de recollida</div>
                    <div>📍 Destinació</div>
                    <div>🕐 Dia i hora</div>
                    <div>👥 Nombre de passatgers</div>
                    <div className="sm:col-span-2">🧳 Equipatge, si escau</div>
                  </div>

                  <div className="pt-3 border-t border-[#2a2b30]/80 space-y-1 text-sm">
                    <div className="font-outfit font-bold text-white text-base">RodaTaxi Barcelona</div>
                    <div className="text-xs text-[#ffc247]">
                      Servei de taxi 24/7 a Barcelona i L’Hospitalet de Llobregat
                    </div>
                    <div className="flex flex-wrap gap-4 pt-2 text-sm text-[#d5c4ad]">
                      <a href="tel:+34687718447" className="text-white hover:text-[#ffc247] font-bold">
                        📞 +34 687 71 84 47
                      </a>
                      <a
                        href="https://wa.me/34687718447"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#25D366] hover:underline font-bold"
                      >
                        💬 WhatsApp: +34 687 71 84 47
                      </a>
                      <span className="text-[#d5c4ad]">📍 L’Hospitalet de Llobregat, Barcelona</span>
                    </div>
                    <div className="text-xs text-[#d5c4ad] pt-2 font-mono">
                      Taxi Barcelona · Taxi Aeroport El Prat · Taxi L’Hospitalet · Trasllats corporatius · Meet & Greet · Viatges interurbans
                    </div>
                  </div>

                  <div className="pt-2 text-sm font-medium text-white">
                    Contacta amb RodaTaxi i planifica el teu pròxim trajecte amb un servei professional, còmode i disponible quan el necessitis.
                  </div>

                  {/* Immediate Action Buttons */}
                  <div className="pt-4 flex flex-col sm:flex-row gap-3">
                    <a
                      id="blog-cta-whatsapp"
                      href="https://wa.me/34687718447?text=Hola%2C%20vull%20demanar%20un%20taxi%20a%20Barcelona"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-sm shadow-lg shadow-[#25D366]/20 transition-all active:scale-95"
                    >
                      <MessageCircle className="w-4 h-4 fill-black" />
                      <span>Demanar per WhatsApp (+34 687 71 84 47)</span>
                    </a>
                    <a
                      id="blog-cta-phone"
                      href="tel:+34687718447"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#ffc247] hover:bg-[#e0a838] text-[#412d00] font-manrope font-bold text-sm shadow-lg shadow-[#ffc247]/20 transition-all active:scale-95"
                    >
                      <Phone className="w-4 h-4 fill-[#412d00]" />
                      <span>Trucar Ara Directament</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
};
