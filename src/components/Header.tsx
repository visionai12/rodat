import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';
import { Language, Translations, Theme } from '../types';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  ChevronDown,
  Check,
  Facebook,
} from 'lucide-react';
import { languages } from '../data/languages';
import { RODA_TAXI_FACEBOOK_URL } from './CoverageAreas';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations;
  theme?: Theme;
  onToggleTheme?: () => void;
  currentPage?: string;
  onNavigate?: (page: string, sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  t,
  theme = 'dark',
  onToggleTheme,
  currentPage = 'home',
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('services');

  const langDropdownRef = useRef<HTMLDivElement>(null);
  const mobileLangRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: '/services', id: 'services', label: t.nav.services, page: 'services' },
    {
      href: '/aeropuerto-barcelona-t1-t2',
      id: 'aeropuerto',
      label: t.nav.airport || t.nav.airportT1T2 || 'Aeroport T1/T2',
      page: 'aeropuerto',
    },
    {
      href: '/barrios-barcelona',
      id: 'barrios',
      label: t.nav.barrios || t.nav.barriosBcn || 'Barris BCN',
      page: 'barrios',
    },
    {
      href: '/tarifas-taxi-barcelona-2026',
      id: 'tarifas',
      label: t.nav.rates || t.nav.tarifas2026 || 'Tarifes 2026',
      page: 'tarifas',
    },
    { href: '/blog', id: 'blog', label: t.nav.blog, page: 'blog' },
  ];

  // Update active section when currentPage changes
  useEffect(() => {
    if (currentPage && currentPage !== 'home') {
      setActiveSection(currentPage);
    }
  }, [currentPage]);

  // ScrollSpy to highlight the active section as user scrolls (when on home page)
  useEffect(() => {
    if (currentPage !== 'home') return;

    const sectionIds = ['services', 'why-us', 'how-it-works'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const header = document.getElementById('main-header');
      const headerHeight = header ? header.offsetHeight : 90;
      const scrollPosition = window.scrollY + headerHeight + 60;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const section = document.getElementById(sectionIds[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
      if (
        mobileLangRef.current &&
        !mobileLangRef.current.contains(event.target as Node)
      ) {
        setMobileLangOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangDropdownOpen(false);
        setMobileLangOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const currentLangObj =
    languages.find((l) => l.code === currentLang) || languages[0];

  // Check whether a nav link is currently active
  const checkIsLinkActive = (link: { id: string; page?: string }) => {
    if (link.page && link.page !== 'home') {
      if (link.id === 'barrios') {
        return currentPage === 'barrios' || currentPage === 'barrio-detail';
      }
      return currentPage === link.page;
    }
    return currentPage === 'home' && activeSection === link.id;
  };

  // Handle navigation click for SEO pages, blog, and home sections
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { href: string; id: string; page?: string }
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (link.page && link.page !== 'home') {
      if (onNavigate) {
        onNavigate(link.page);
      }
      setActiveSection(link.id);
      return;
    }

    // Navigating to a home page section from a subpage
    if (currentPage !== 'home') {
      if (onNavigate) {
        onNavigate('home', link.id);
      }
      setActiveSection(link.id);
      return;
    }

    // Already on home page: perform smooth scroll with fixed header offset
    const element = document.getElementById(link.id);
    if (element) {
      const header = document.getElementById('main-header');
      const headerHeight = header ? header.offsetHeight : 95;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerHeight + 8;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth',
      });

      if (window.history.pushState) {
        window.history.pushState(null, '', link.href);
      }
      setActiveSection(link.id);
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || currentPage === 'blog'
          ? 'bg-[#121316]/98 backdrop-blur-md border-b border-[#25262c] shadow-xl'
          : 'bg-[#121316]/95 backdrop-blur-sm border-b border-[#25262c]/80'
      }`}
    >
      {/* Top Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Brand Logo */}
          <Logo onClick={handleLogoClick} />

          {/* Desktop Nav Links (Clean & spacious) */}
          <nav
            id="desktop-nav-bar"
            aria-label="Navegació Principal"
            className="hidden md:flex items-center gap-1.5 lg:gap-2 px-3 py-1.5 rounded-2xl bg-[#1b1b1f]/80 border border-[#2a2b30]/70"
          >
            {navLinks.map((link) => {
              const isActive = checkIsLinkActive(link);
              return (
                <a
                  key={link.href}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs lg:text-sm font-manrope font-semibold transition-all duration-200 cursor-pointer select-none ${
                    isActive
                      ? 'bg-[#ffc247] text-[#412d00] font-bold shadow-sm'
                      : 'text-[#d5c4ad] hover:text-[#ffc247] hover:bg-[#25262c]/60'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Controls: Language Dropdown + Theme + Contact Actions */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3">
            {/* Styled Dropdown Language Selector */}
            <div className="relative" ref={langDropdownRef}>
              <button
                id="desktop-language-selector-btn"
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/60 text-xs font-semibold text-white transition-all cursor-pointer shadow-sm active:scale-95"
                aria-expanded={langDropdownOpen}
                aria-haspopup="true"
                aria-label={`Seleccionar idioma, actual: ${currentLangObj.name}`}
              >
                <Globe className="w-3.5 h-3.5 text-[#ffc247]" />
                <span className="text-sm leading-none">{currentLangObj.flagEmoji}</span>
                <span className="font-bold uppercase tracking-wider">{currentLangObj.label}</span>
                <span className="hidden xl:inline text-[#d5c4ad] font-normal text-[11px]">
                  • {currentLangObj.name}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#d5c4ad] transition-transform duration-200 ${
                    langDropdownOpen ? 'rotate-180 text-[#ffc247]' : ''
                  }`}
                />
              </button>

              {/* Floating Language Panel: 2-Column Styled Cards */}
              {langDropdownOpen && (
                <div
                  id="language-dropdown-menu"
                  className="absolute right-0 top-full mt-2 w-64 p-2.5 rounded-2xl bg-[#1b1b1f]/98 backdrop-blur-xl border border-[#2a2b30] shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <div className="flex items-center justify-between px-2 pb-2 mb-1.5 border-b border-[#2a2b30]/70">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#d5c4ad]/80">
                      {t.nav.languageSelect || 'Idioma / Language'}
                    </span>
                    <span className="text-[10px] text-[#ffc247] font-semibold">
                      {t.nav.sixLanguages || '6 idiomes'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {languages.map((lang) => {
                      const isSelected = currentLang === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            onLanguageChange(lang.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`flex items-center gap-2 p-2 rounded-xl text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#ffc247] text-[#412d00] font-bold shadow-sm ring-1 ring-[#ffc247]'
                              : 'bg-[#25262c]/50 text-[#d5c4ad] hover:bg-[#25262c] hover:text-white border border-transparent hover:border-[#ffc247]/30'
                          }`}
                          role="menuitem"
                        >
                          <span className="text-base shrink-0 leading-none">
                            {lang.flagEmoji}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold leading-tight truncate">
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
                </div>
              )}
            </div>

            {/* Theme Toggle Button */}
            {onToggleTheme && (
              <button
                id="desktop-theme-toggle-btn"
                type="button"
                onClick={onToggleTheme}
                className="p-2 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] transition-all flex items-center justify-center cursor-pointer active:scale-95 overflow-hidden"
                title={theme === 'dark' ? (t.nav?.lightMode || 'Mode clar') : (t.nav?.darkMode || 'Mode fosc')}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    transition={{ duration: 0.22, ease: 'easeInOut' }}
                    className="flex items-center justify-center"
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-4 h-4 text-[#ffc247]" />
                    ) : (
                      <Moon className="w-4 h-4 text-slate-700" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            )}

            {/* Direct Phone Link */}
            <a
              id="header-phone-btn"
              href="tel:+34687718447"
              className="text-[#ffc247] font-bold hover:text-[#ffd680] transition-all text-xs lg:text-sm flex items-center gap-1.5 px-2 py-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#ffc247]" />
              <span className="whitespace-nowrap">+34 687 71 84 47</span>
            </a>

            {/* Direct WhatsApp CTA Button */}
            <a
              id="header-whatsapp-btn"
              href="https://wa.me/34687718447"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-xs tracking-wide transition-all shadow-md shadow-[#25D366]/20 active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-black" />
              <span>WhatsApp</span>
            </a>

            {/* Direct Facebook Link Button */}
            <a
              id="header-facebook-btn"
              href={RODA_TAXI_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#d5c4ad] hover:text-[#1877F2] hover:border-[#1877F2]/50 hover:bg-[#25262c] transition-all flex items-center justify-center cursor-pointer active:scale-95"
              title="Pàgina Oficial de Facebook de RodaTaxi"
              aria-label="Facebook RodaTaxi"
            >
              <Facebook className="w-4 h-4 fill-current" />
            </a>
          </div>

          {/* Mobile Right Controls: Language Dropdown + Theme + Hamburger */}
          <div className="flex md:hidden items-center gap-1.5">
            {/* Mobile Styled Language Dropdown */}
            <div className="relative" ref={mobileLangRef}>
              <button
                id="mobile-language-selector-btn"
                type="button"
                onClick={() => setMobileLangOpen(!mobileLangOpen)}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-xs font-bold text-white transition-all active:scale-95"
                aria-expanded={mobileLangOpen}
                aria-haspopup="true"
                aria-label={`Idioma: ${currentLangObj.name}`}
              >
                <Globe className="w-3 h-3 text-[#ffc247]" />
                <span className="text-xs">{currentLangObj.flagEmoji}</span>
                <span className="uppercase text-[11px] font-mono text-[#ffc247]">
                  {currentLangObj.label}
                </span>
                <ChevronDown
                  className={`w-3 h-3 text-[#d5c4ad] transition-transform ${
                    mobileLangOpen ? 'rotate-180 text-[#ffc247]' : ''
                  }`}
                />
              </button>

              {/* Mobile Popover Language Grid */}
              {mobileLangOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 p-2 rounded-2xl bg-[#1b1b1f]/98 backdrop-blur-xl border border-[#2a2b30] shadow-2xl z-50 animate-in fade-in duration-150">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#d5c4ad]/80 px-2 pb-1.5 mb-1 border-b border-[#2a2b30]/70">
                    {t.nav.selectLanguage || 'Selecciona idioma'}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {languages.map((lang) => {
                      const isSelected = currentLang === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            onLanguageChange(lang.code);
                            setMobileLangOpen(false);
                          }}
                          className={`flex items-center gap-1.5 p-1.5 rounded-lg text-left transition-all ${
                            isSelected
                              ? 'bg-[#ffc247] text-[#412d00] font-bold'
                              : 'bg-[#25262c]/50 text-[#d5c4ad] hover:bg-[#25262c] hover:text-white'
                          }`}
                        >
                          <span className="text-sm">{lang.flagEmoji}</span>
                          <span className="text-xs truncate">{lang.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Theme Toggle Button for Mobile */}
            {onToggleTheme && (
              <button
                id="mobile-theme-toggle-btn"
                type="button"
                onClick={onToggleTheme}
                className="p-1.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] transition-all flex items-center justify-center cursor-pointer active:scale-95 overflow-hidden"
                title={theme === 'dark' ? (t.nav?.lightMode || 'Mode clar') : (t.nav?.darkMode || 'Mode fosc')}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    transition={{ duration: 0.22, ease: 'easeInOut' }}
                    className="flex items-center justify-center"
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-3.5 h-3.5 text-[#ffc247]" />
                    ) : (
                      <Moon className="w-3.5 h-3.5 text-slate-700" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </button>
            )}

            {/* Hamburger Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#d5c4ad] hover:text-[#ffc247] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Tanca el menú' : 'Obre el menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu (Full vertical list when hamburger is clicked) */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-menu"
          className="md:hidden bg-[#1b1b1f] border-b border-[#25262c] px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top duration-200 shadow-2xl"
        >
          {/* Navigation links with click-and-scroll */}
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = checkIsLinkActive(link);
              return (
                <a
                  key={link.href}
                  id={`drawer-nav-link-${link.id}`}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-manrope font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-[#ffc247] text-[#412d00] font-bold'
                      : 'text-[#d5c4ad] hover:bg-[#25262c] hover:text-[#ffc247]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="text-xs">●</span>}
                </a>
              );
            })}
          </div>

          {/* Structured 2-Column Language Grid in Mobile Drawer */}
          <div className="pt-3 border-t border-[#25262c] space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-manrope font-bold text-white flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#ffc247]" />
                <span>{t.nav.languageSelect || 'Idioma / Language'}</span>
              </span>
              <span className="text-[10px] font-mono text-[#ffc247]">
                {t.nav.currentPrefix || 'Actual:'} {currentLangObj.name}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {languages.map((lang) => {
                const isSelected = currentLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      onLanguageChange(lang.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-left transition-all ${
                      isSelected
                        ? 'bg-[#ffc247] text-[#412d00] font-bold shadow-sm ring-1 ring-[#ffc247]'
                        : 'bg-[#25262c] border border-[#2a2b30] text-[#d5c4ad] hover:text-white'
                    }`}
                  >
                    <span className="text-base">{lang.flagEmoji}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate leading-tight">
                        {lang.name}
                      </div>
                      <div
                        className={`text-[10px] font-mono uppercase ${
                          isSelected ? 'text-[#412d00]/80' : 'text-[#ffc247]'
                        }`}
                      >
                        {lang.label}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme switcher inside mobile menu */}
          {onToggleTheme && (
            <div className="pt-2 border-t border-[#25262c] flex items-center justify-between px-1">
              <span className="text-xs font-manrope font-semibold text-[#d5c4ad]">
                {t.nav.appearance || 'Tema / Appearance:'}
              </span>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#25262c] border border-[#2a2b30] text-xs font-manrope font-bold text-[#d5c4ad] hover:text-white transition-all cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#ffc247]" />
                    <span>{t.nav.lightMode || 'Mode Clar'}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-slate-700" />
                    <span>{t.nav.darkMode || 'Mode Fosc'}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Quick Direct Buttons in Drawer */}
          <div className="pt-2 border-t border-[#25262c] grid grid-cols-2 gap-2">
            <a
              id="mobile-menu-phone-btn"
              href="tel:+34687718447"
              className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-[#ffc247] text-[#412d00] font-manrope font-bold text-xs"
            >
              <Phone className="w-4 h-4 fill-[#412d00]" />
              <span>{t.actions.callShort}</span>
            </a>
            <a
              id="mobile-menu-whatsapp-btn"
              href="https://wa.me/34687718447"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-[#25D366] text-black font-manrope font-bold text-xs"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>WhatsApp</span>
            </a>
          </div>

          <a
            id="mobile-menu-facebook-btn"
            href={RODA_TAXI_FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1877F2]/15 text-[#1877F2] border border-[#1877F2]/30 font-manrope font-bold text-xs hover:bg-[#1877F2] hover:text-white transition-all"
          >
            <Facebook className="w-4 h-4 fill-current" />
            <span>{t.nav.followFacebook || 'Segueix-nos a Facebook'}</span>
          </a>
        </div>
      )}
    </header>
  );
};
