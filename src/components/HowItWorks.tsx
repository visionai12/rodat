import React from 'react';
import { Translations, StepItem, Language } from '../types';
import { Phone, MessageCircle } from 'lucide-react';
import { ServiceAreaMap } from './ServiceAreaMap';

interface HowItWorksProps {
  t: Translations;
  currentLang?: Language;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ t, currentLang = 'ca' }) => {
  const { howSection, actions } = t;

  return (
    <section id="how-it-works" className="py-20 bg-[#121316] relative scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-block bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            {howSection.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit">
            {howSection.title}
          </h2>
          <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
            {howSection.subtitle}
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {howSection.steps.map((item: StepItem, index: number) => (
            <div
              key={item.step}
              id={`step-card-${item.step}`}
              className="p-8 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/50 relative flex flex-col justify-between transition-all duration-300 group shadow-xl"
            >
              <div>
                {/* Step badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#25262c] border border-[#ffc247]/30 flex items-center justify-center font-outfit font-black text-lg text-[#ffc247]">
                    0{item.step}
                  </div>
                  <span className="text-[11px] font-manrope font-bold text-[#d5c4ad] px-3 py-1 rounded-full bg-[#25262c] border border-[#34353d]">
                    {item.extra}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-white font-outfit mb-3 group-hover:text-[#ffc247] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#d5c4ad] leading-relaxed font-manrope">
                  {item.description}
                </p>
              </div>

              {/* Specific interactive actions for Step 1 */}
              {index === 0 && (
                <div className="pt-6 mt-6 border-t border-[#25262c] flex items-center gap-2.5">
                  <a
                    href="tel:+34687718447"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#25262c] hover:bg-[#ffc247] hover:text-[#412d00] text-white text-xs font-manrope font-bold transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{actions.callShort}</span>
                  </a>
                  <a
                    href="https://wa.me/34687718447"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black text-xs font-manrope font-bold transition-all shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-black text-black" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Real-time Google Maps Service Area & Proximity Visualization */}
        <ServiceAreaMap currentLang={currentLang} />
      </div>
    </section>
  );
};
