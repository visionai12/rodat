import React, { useState } from 'react';
import { Translations, FaqItem } from '../types';
import { ChevronDown } from 'lucide-react';

interface FaqSectionProps {
  t: Translations;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ t }) => {
  const { faqSection } = t;
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#121316] relative scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 space-y-3">
          <span className="inline-block bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            {faqSection.tag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit">
            {faqSection.title}
          </h2>
          <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
            {faqSection.subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqSection.items.map((item: FaqItem, index: number) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                id={`faq-item-${index}`}
                className="rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] shadow-xl transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="font-bold text-white font-outfit text-base sm:text-lg">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-[#ffc247] border-[#ffc247] text-[#412d00]'
                        : 'bg-[#25262c] border-[#34353d] text-[#ffc247]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-5 sm:px-6 pb-6 pt-1 text-sm font-manrope text-[#d5c4ad] leading-relaxed border-t border-[#25262c] animate-in fade-in duration-200"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
