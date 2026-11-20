import React from 'react';
import { Translations, PillarItem } from '../types';

interface WhyRodaTaxiProps {
  t: Translations;
}

export const WhyRodaTaxi: React.FC<WhyRodaTaxiProps> = ({ t }) => {
  const { whySection } = t;

  return (
    <section id="why-us" className="py-20 bg-[#151619] border-y border-[#202025] relative scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="inline-block bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            {whySection.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit">
            {whySection.title}
          </h2>
          <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
            {whySection.subtitle}
          </p>
        </div>

        {/* 6 Numbered Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whySection.pillars.map((pillar: PillarItem) => (
            <div
              key={pillar.number}
              id={`pillar-${pillar.number}`}
              className="p-8 rounded-3xl bg-[#1b1b1f] hover:bg-[#202024] border border-[#2a2b30] hover:border-[#ffc247]/50 transition-all duration-300 group shadow-xl"
            >
              <div className="font-outfit font-black text-4xl text-[#ffc247]/40 group-hover:text-[#ffc247] transition-colors mb-4">
                {pillar.number}
              </div>

              <h3 className="font-bold text-lg text-white font-outfit mb-2 group-hover:text-[#ffc247] transition-colors">
                {pillar.title}
              </h3>

              <p className="text-sm text-[#d5c4ad] leading-relaxed font-manrope">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
