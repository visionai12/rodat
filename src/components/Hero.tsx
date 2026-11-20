import React, { useEffect, useRef } from 'react';
import { Translations } from '../types';
import { Phone, Clock, ShieldCheck, CalendarCheck, CreditCard, Sparkles } from 'lucide-react';
import { BookingWidget } from './BookingWidget';

interface HeroProps {
  t: Translations;
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  const callCtaRef = useRef<HTMLAnchorElement>(null);

  // Safeguard against duplicate phone numbers injected by external scripts (e.g., Search Atlas OTTO / DNI)
  useEffect(() => {
    const btn = callCtaRef.current;
    if (!btn) return;

    const phonePattern = /\(?\+?34[\s.-]*6[\d\s.-]{7,12}\)?/g;

    const deduplicatePhone = () => {
      const fullText = btn.textContent || '';
      const matches = fullText.match(phonePattern);

      if (matches && matches.length > 1) {
        const span = btn.querySelector('span');
        if (span) {
          const spanText = span.textContent || '';
          const spanMatches = spanText.match(phonePattern);

          if (spanMatches && spanMatches.length > 1) {
            let count = 0;
            span.textContent = spanText
              .replace(phonePattern, (match) => {
                count++;
                return count === 1 ? match : '';
              })
              .replace(/\s+/g, ' ')
              .trim();
          } else if (!spanMatches || spanMatches.length === 0) {
            span.textContent = t.actions.callNowFull;
          }
        }

        // Remove any duplicate text nodes or extra spans injected outside the primary span
        Array.from(btn.childNodes).forEach((child: ChildNode) => {
          if (child !== span && child.nodeName.toLowerCase() !== 'svg') {
            const childText = child.textContent || '';
            if (phonePattern.test(childText)) {
              if (child.parentNode) {
                child.parentNode.removeChild(child);
              }
            }
          }
        });
      }
    };

    deduplicatePhone();
    const t1 = setTimeout(deduplicatePhone, 300);
    const t2 = setTimeout(deduplicatePhone, 1000);
    const t3 = setTimeout(deduplicatePhone, 2500);

    const observer = new MutationObserver(() => {
      deduplicatePhone();
    });

    observer.observe(btn, { childList: true, subtree: true, characterData: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      observer.disconnect();
    };
  }, [t.actions.callNowFull]);
  return (
    <section
      id="top"
      className="relative pt-20 pb-12 sm:pt-24 lg:pt-28 lg:pb-16 overflow-hidden bg-[#121316]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Primary Booking Engine & Core Value Proposition */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-4 sm:space-y-5 text-left">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ffc247] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ffc247]"></span>
              </span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-4xl xl:text-5xl font-extrabold text-white leading-[1.15] tracking-tight font-outfit">
              {t.hero.titleStart}{' '}
              <span className="text-[#ffc247] underline decoration-[#ffc247]/50 decoration-4">
                {t.hero.titleHighlight}
              </span>{' '}
              {t.hero.titleEnd}
            </h1>

            {/* Subtitle / Description */}
            <p className="text-sm sm:text-base text-[#d5c4ad] leading-relaxed max-w-xl font-manrope">
              {t.hero.description}
            </p>

            {/* THE BOOKING WIDGET - COMES FIRST ON WEB & MOBILE */}
            <div className="pt-1">
              <BookingWidget t={t} />
            </div>
          </div>

          {/* Right Column: Visual Showcase Card & Trust / Direct Contact */}
          <div className="lg:col-span-5 xl:col-span-5 space-y-5">
            {/* Visual Showcase Card */}
            <div className="relative rounded-3xl overflow-hidden border border-[#2a2b30] bg-[#1b1b1f] shadow-2xl group">
              {/* Mercedes Taxi Image */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#151619] relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmyQVfPOvozVYqSE9VqKAdIDpAbT3sqN8yD_2YJU2VFuBRZ2ZOBKb0hSBP6VvqxYbzoYnpmc9zX1h1YdoqAlQSIsAT37DwxCRG2U1DxpD9-kKqJJ23jyaK5VMzYPR7J6v1oPAQC0vHEFAd4GmNYE2czWCRoYZ02nMdRcnZ_ZSiEjJGuCtYQV5xHBU6I0H7z0-VAew6q27LTxfZqqYrdpBvFJDCiyiEwtnOIm51UddOcLcMW5yX-WKjMA"
                  alt="RodaTaxi Mercedes sedan nocturn a Barcelona"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/80 via-transparent to-transparent" />
              </div>

              {/* Floating Badge Bottom: Official Headquarters & Service */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#1b1b1f]/95 backdrop-blur-md border border-[#2a2b30] flex items-center justify-between gap-2 shadow-lg">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#25262c] border border-[#ffc247]/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#ffc247]" />
                  </div>
                  <div>
                    <div className="text-xs font-outfit font-bold text-white leading-tight">
                      RodaTaxi Barcelona
                    </div>
                    <div className="text-[10px] font-manrope text-[#d5c4ad] font-medium">
                      {t.hero.badgeSub}
                    </div>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-[#ffc247] text-[#412d00] font-outfit font-bold text-[10px] tracking-wider uppercase shrink-0">
                  {t.hero.badgeOfficial}
                </span>
              </div>

              {/* Response Time Pill */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#1b1b1f]/95 backdrop-blur-md border border-[#2a2b30] flex items-center gap-1.5 shadow-md">
                <span className="w-2 h-2 rounded-full bg-[#25D366] inline-block animate-pulse" />
                <span className="text-[11px] font-manrope font-bold text-white">
                  {t.hero.responseTime}
                </span>
              </div>
            </div>

            {/* Direct Phone Call Alternative */}
            <div className="bg-[#1b1b1f] border border-[#2a2b30] p-5 rounded-2xl space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d5c4ad] font-manrope">
                  {t.hero.phoneSupport}
                </span>
                <span className="text-xs text-[#25D366] font-bold">{t.hero.available247}</span>
              </div>
              <a
                ref={callCtaRef}
                id="hero-call-cta"
                href="tel:+34687718447"
                className="w-full inline-flex items-center justify-center gap-3 bg-[#ffc247] hover:bg-[#e5a500] text-[#412d00] py-3.5 px-6 rounded-xl font-outfit font-extrabold text-base shadow-lg shadow-[#ffc247]/20 transition-transform active:scale-95"
              >
                <Phone className="w-5 h-5 fill-[#412d00] text-[#412d00]" />
                <span>{t.actions.callNowFull}</span>
              </a>

              {/* Micro Trust Chips */}
              <div className="pt-3 grid grid-cols-2 gap-2.5 border-t border-[#2a2b30]">
                <div className="flex items-center gap-2 text-xs font-manrope font-semibold text-[#d5c4ad]">
                  <Clock className="w-4 h-4 text-[#ffc247] shrink-0" />
                  <span>{t.hero.trust1}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-manrope font-semibold text-[#d5c4ad]">
                  <ShieldCheck className="w-4 h-4 text-[#ffc247] shrink-0" />
                  <span>{t.hero.trust2}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-manrope font-semibold text-[#d5c4ad]">
                  <CalendarCheck className="w-4 h-4 text-[#ffc247] shrink-0" />
                  <span>{t.hero.trust3}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-manrope font-semibold text-[#d5c4ad]">
                  <CreditCard className="w-4 h-4 text-[#ffc247] shrink-0" />
                  <span>{t.hero.trust4}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
