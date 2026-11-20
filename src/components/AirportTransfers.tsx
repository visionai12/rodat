import React from 'react';
import { Translations } from '../types';
import { Plane, Radio, MapPin, Luggage, Phone, MessageCircle, ArrowRight } from 'lucide-react';

interface AirportTransfersProps {
  t: Translations;
  onNavigate?: (page: string) => void;
}

export const AirportTransfers: React.FC<AirportTransfersProps> = ({ t, onNavigate }) => {
  const { airportSection, actions } = t;

  return (
    <section id="airport" className="py-20 bg-[#151619] border-y border-[#202025] relative overflow-hidden scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Airport Showcase Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#2a2b30] bg-[#1b1b1f] shadow-2xl group">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#121316]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA78IhWMofrWRIHMCLU3i4AQ-fObL8HlutiHXgshw2HRv2fL2cBMcvTLPPtbZcRjQELMHS4d0WD0zfc5xfLN8T4G-0VITrA4nc1lQQIgxpy7_GXX94JjmnBqhGXKVMfJXB7aOfpQe96D7AKV7CE9kU68hTRhbwxdhx4Ka3qb-1-jygXhjZlgETlsfLJiHcp86TDWhJJM_fKAY1GcHqQMSaq3kwZ3eWfAiH4tUNiF2QfONHBcbcWdTOlIA"
                  alt={airportSection.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/80 via-transparent to-transparent" />
              </div>

              {/* Floating Terminal Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#1b1b1f]/95 backdrop-blur-md border border-[#2a2b30] flex items-center gap-3 shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-[#25262c] border border-[#ffc247]/30 flex items-center justify-center shrink-0">
                  <Plane className="w-5 h-5 text-[#ffc247]" />
                </div>
                <div>
                  <div className="text-sm font-outfit font-bold text-white">
                    {airportSection.badgeTitle}
                  </div>
                  <div className="text-xs font-manrope text-[#ffc247] font-bold">
                    {airportSection.badgeSub}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Features & Direct Booking */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {airportSection.tag}
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit">
              {airportSection.title}
            </h2>

            <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
              {airportSection.description}
            </p>

            {/* Feature Bullets */}
            <div className="space-y-3.5 pt-2">
              <div className="p-4 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-[#25262c] border border-[#34353d] text-[#ffc247] shrink-0 shadow-sm mt-0.5">
                  <Radio className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-outfit font-bold text-white mb-0.5">
                    {airportSection.f1Title}
                  </h3>
                  <p className="text-xs font-manrope text-[#d5c4ad] leading-relaxed">
                    {airportSection.f1Desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-[#25262c] border border-[#34353d] text-[#ffc247] shrink-0 shadow-sm mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-outfit font-bold text-white mb-0.5">
                    {airportSection.f2Title}
                  </h3>
                  <p className="text-xs font-manrope text-[#d5c4ad] leading-relaxed">
                    {airportSection.f2Desc}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-[#25262c] border border-[#34353d] text-[#ffc247] shrink-0 shadow-sm mt-0.5">
                  <Luggage className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-outfit font-bold text-white mb-0.5">
                    {airportSection.f3Title}
                  </h3>
                  <p className="text-xs font-manrope text-[#d5c4ad] leading-relaxed">
                    {airportSection.f3Desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              <a
                id="airport-whatsapp-cta"
                href={`https://wa.me/34687718447?text=${encodeURIComponent(
                  airportSection.transferMsg ||
                    "Hola RodaTaxi, necessito un trasllat a l'Aeroport El Prat"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-extrabold text-sm transition-all shadow-md shadow-[#25D366]/20 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-black text-black" />
                <span>{actions.requestOnWhatsApp}</span>
              </a>

              <a
                id="airport-call-cta"
                href="tel:+34687718447"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#ffc247] hover:bg-[#e5a500] text-[#412d00] font-outfit font-extrabold text-sm transition-all shadow-md shadow-[#ffc247]/20 active:scale-95"
              >
                <Phone className="w-4 h-4 fill-[#412d00]" />
                <span>{actions.callForTransfer}</span>
              </a>
            </div>

            {/* Link to Dedicated SEO Page */}
            {onNavigate && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('aeropuerto')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#ffc247] hover:underline font-bold font-outfit cursor-pointer group text-left"
                >
                  <span>
                    {airportSection.specialPageLink ||
                      'Pàgina especial: Taxi Aeroport Barcelona T1 T2 (Seguiment en temps real & Tarifes AMB)'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
