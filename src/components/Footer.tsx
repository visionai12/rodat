import React from 'react';
import { Logo } from './Logo';
import { Language, Translations, Theme } from '../types';
import {
  Phone,
  MessageCircle,
  MapPin,
  Sun,
  Moon,
  Globe,
  Check,
  BookOpen,
  ExternalLink,
  Facebook,
} from 'lucide-react';
import { languages } from '../data/languages';
import {
  RODA_TAXI_MAPS_URL,
  RODA_TAXI_ADDRESS,
  RODA_TAXI_FACEBOOK_URL,
} from './CoverageAreas';

interface FooterProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenLegal: (type: 'notice' | 'privacy' | 'cookies') => void;
  t: Translations;
  theme?: Theme;
  onToggleTheme?: () => void;
  onNavigate?: (page: string, sectionOrSlug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLang,
  onLanguageChange,
  onOpenLegal,
  t,
  theme = 'dark',
  onToggleTheme,
  onNavigate,
}) => {
  const { footer } = t;

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: string,
    target?: string
  ) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page, target);
    }
  };

  return (
    <footer
      id="site-footer"
      className="bg-[#0d0e11] border-t border-[#25262c] pt-16 pb-24 md:pb-12 text-[#d5c4ad]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#25262c]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo onClick={handleLogoClick} />
            <p className="text-xs font-manrope text-[#d5c4ad] leading-relaxed max-w-sm">
              {footer.about}
            </p>
            <a
              id="footer-google-maps-link"
              href={RODA_TAXI_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 text-xs font-manrope text-[#ffc247] hover:text-white transition-colors"
              title={footer.viewGoogleMaps || 'Obrir la ubicació de Roda Taxi a Google Maps'}
            >
              <MapPin className="w-4 h-4 text-[#ffc247] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <div className="space-y-0.5">
                <span className="font-semibold block underline-offset-2 group-hover:underline text-white">
                  {RODA_TAXI_ADDRESS}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#ffc247] group-hover:underline">
                  <span>{footer.viewGoogleMaps || 'Veure a Google Maps'}</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </a>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                id="footer-whatsapp-link"
                href="https://wa.me/34687718447"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#25D366] text-black font-bold text-xs hover:bg-[#20ba59] transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-black" />
                <span>WhatsApp: +34 687 71 84 47</span>
              </a>
              <a
                id="footer-phone-link"
                href="tel:+34687718447"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#ffc247] text-[#412d00] font-bold text-xs hover:bg-[#e0a838] transition-all"
              >
                <Phone className="w-3.5 h-3.5 fill-[#412d00]" />
                <span>+34 687 71 84 47</span>
              </a>
              <a
                id="footer-facebook-link"
                href={RODA_TAXI_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1877F2]/15 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border border-[#1877F2]/30 font-bold text-xs transition-all"
                title={t.navExtra?.followFacebook || 'Pàgina Oficial de Facebook'}
                aria-label="Facebook RodaTaxi"
              >
                <Facebook className="w-3.5 h-3.5 fill-current" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Routes Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-outfit font-bold text-white text-sm tracking-wide uppercase">
              {footer.pagesTitle || 'Pàgines & Serveis Oficials'}
            </h4>
            <ul className="space-y-2 text-xs font-manrope">
              <li>
                <a
                  href="/aeropuerto-barcelona-t1-t2"
                  onClick={(e) => handlePageClick(e, 'aeropuerto')}
                  className="hover:text-[#ffc247] transition-colors font-medium flex items-center gap-1.5 text-white"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffc247]" />
                  <span>{footer.airportPage || 'Taxi Aeroport Barcelona T1 T2'}</span>
                </a>
              </li>
              <li>
                <a
                  href="/barrios-barcelona"
                  onClick={(e) => handlePageClick(e, 'barrios')}
                  className="hover:text-[#ffc247] transition-colors font-medium flex items-center gap-1.5 text-white"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
                  <span>{footer.barriosPage || 'Taxi per Barris de Barcelona'}</span>
                </a>
              </li>
              <li>
                <a
                  href="/tarifas-taxi-barcelona-2026"
                  onClick={(e) => handlePageClick(e, 'tarifas')}
                  className="hover:text-[#ffc247] transition-colors font-medium flex items-center gap-1.5 text-white"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffc247]" />
                  <span>{footer.ratesPage || 'Tarifes Taxi Barcelona 2026'}</span>
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handlePageClick(e, 'blog')}
                  className="inline-flex items-center gap-1.5 text-[#ffc247] hover:underline font-bold cursor-pointer pt-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{footer.blogPage || 'Guies de Taxi 24h & Blog'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Areas / Neighborhoods Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-outfit font-bold text-white text-sm tracking-wide uppercase">
              {footer.barriosTitle || 'Barris & Cobertura'}
            </h4>
            <ul className="space-y-2 text-xs font-manrope">
              <li>
                <a
                  href="/taxi-eixample-barcelona"
                  onClick={(e) => handlePageClick(e, 'barrio-detail', 'taxi-eixample-barcelona')}
                  className="hover:text-[#ffc247] transition-colors"
                >
                  Eixample
                </a>
              </li>
              <li>
                <a
                  href="/taxi-gracia-barcelona"
                  onClick={(e) => handlePageClick(e, 'barrio-detail', 'taxi-gracia-barcelona')}
                  className="hover:text-[#ffc247] transition-colors"
                >
                  Gràcia
                </a>
              </li>
              <li>
                <a
                  href="/taxi-sarria-barcelona"
                  onClick={(e) => handlePageClick(e, 'barrio-detail', 'taxi-sarria-barcelona')}
                  className="hover:text-[#ffc247] transition-colors"
                >
                  Sarrià - Sant Gervasi
                </a>
              </li>
              <li>
                <a
                  href="/taxi-sants-barcelona"
                  onClick={(e) => handlePageClick(e, 'barrio-detail', 'taxi-sants-barcelona')}
                  className="hover:text-[#ffc247] transition-colors"
                >
                  Sants - Montjuïc
                </a>
              </li>
              <li>
                <a
                  href="/taxi-sant-marti-barcelona"
                  onClick={(e) => handlePageClick(e, 'barrio-detail', 'taxi-sant-marti-barcelona')}
                  className="hover:text-[#ffc247] transition-colors"
                >
                  Sant Martí (Poblenou)
                </a>
              </li>
              <li>
                <a
                  href="/taxi-lhospitalet-barcelona"
                  onClick={(e) => handlePageClick(e, 'barrio-detail', 'taxi-lhospitalet-barcelona')}
                  className="hover:text-[#ffc247] transition-colors font-semibold text-[#ffc247]"
                >
                  L'Hospitalet (Central)
                </a>
              </li>
            </ul>
          </div>

          {/* Structured Language Selector Grid (Not in a line) */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#ffc247]" />
              <h4 className="font-outfit font-bold text-white text-sm tracking-wide uppercase">
                {footer.langTitle}
              </h4>
            </div>
            <p className="text-xs font-manrope text-[#d5c4ad]">
              {footer.langSub}
            </p>

            {/* 2-Column Styled Grid of Language Cards */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              {languages.map((lang) => {
                const isSelected = currentLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#ffc247] text-[#412d00] font-bold shadow-md ring-1 ring-[#ffc247]'
                        : 'bg-[#1b1b1f] border border-[#2a2b30] text-[#d5c4ad] hover:border-[#ffc247]/60 hover:text-white hover:bg-[#25262c]'
                    }`}
                    aria-label={`Seleccionar idioma: ${lang.name}`}
                  >
                    <span className="text-base shrink-0 leading-none">
                      {lang.flagEmoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold leading-tight truncate">
                        {lang.name}
                      </div>
                      <div
                        className={`text-[10px] uppercase font-mono leading-none ${
                          isSelected ? 'text-[#412d00]/80' : 'text-[#ffc247]'
                        }`}
                      >
                        {lang.label}
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#412d00] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Theme Switcher in Footer */}
            {onToggleTheme && (
              <div className="pt-3 border-t border-[#25262c] flex items-center justify-between">
                <span className="text-xs font-manrope text-[#d5c4ad]">
                  {footer.themeLabel || 'Tema / Theme:'}
                </span>
                <button
                  id="footer-theme-toggle-btn"
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-xs font-manrope font-semibold text-[#d5c4ad] hover:text-white hover:border-[#ffc247]/50 transition-all cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-[#ffc247]" />
                      <span>{t.navExtra?.lightMode || 'Mode Clar'}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-slate-700" />
                      <span>{t.navExtra?.darkMode || 'Mode Fosc'}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-manrope text-[#8a8b94]">
          <div className="flex items-center gap-3">
            <span>{footer.rights}</span>
            <span className="text-[#3a3b42]">•</span>
            <a
              href={RODA_TAXI_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#d5c4ad] hover:text-[#1877F2] transition-colors"
              title={t.navExtra?.followFacebook || 'Segueix-nos a Facebook'}
            >
              <Facebook className="w-3.5 h-3.5 fill-current text-[#1877F2]" />
              <span>Facebook</span>
            </a>
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('notice')}
              className="hover:text-[#ffc247] transition-colors cursor-pointer"
            >
              {footer.legalNotice}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#ffc247] transition-colors cursor-pointer"
            >
              {footer.privacyPolicy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-[#ffc247] transition-colors cursor-pointer"
            >
              {footer.cookiePolicy}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
