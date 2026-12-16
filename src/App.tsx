import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Language, Theme } from './types';
import { translations } from './data/translations';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { AirportTransfers } from './components/AirportTransfers';
import { CoverageAreas } from './components/CoverageAreas';
import { WhyRodaTaxi } from './components/WhyRodaTaxi';
import { HowItWorks } from './components/HowItWorks';
import { ClientReviews } from './components/ClientReviews';
import { FaqSection } from './components/FaqSection';
import { HomeBlogPreview } from './components/HomeBlogPreview';
import { BlogPage } from './pages/BlogPage';
import { AirportSeoPage } from './pages/AirportSeoPage';
import { BarriosHubPage } from './pages/BarriosHubPage';
import { BarrioDetailPage } from './pages/BarrioDetailPage';
import { TarifasSeoPage } from './pages/TarifasSeoPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { LegalModal } from './components/LegalModal';
import { blogPosts } from './data/blogPosts';
import { NEIGHBORHOODS, AIRPORT_SEO_DATA, PRICING_SEO_DATA } from './data/seoPagesData';

export type AppPage =
  | 'home'
  | 'services'
  | 'booking'
  | 'blog'
  | 'aeropuerto'
  | 'barrios'
  | 'barrio-detail'
  | 'tarifas'
  | 'robots'
  | 'sitemap'
  | 'notfound';

interface RouteState {
  page: AppPage;
  target: string | null;
}

const parseCurrentRoute = (pathname: string, hash: string): RouteState => {
  const path = (pathname || '').toLowerCase();
  const rawHash = (hash || '').toLowerCase();

  // 0. Robots and Sitemap routes:
  if (path === '/robots.txt' || rawHash.includes('robots.txt')) {
    return { page: 'robots', target: null };
  }

  if (path === '/sitemap.xml' || rawHash.includes('sitemap.xml')) {
    return { page: 'sitemap', target: null };
  }

  // 1. Airport T1/T2 page: /aeropuerto-barcelona-t1-t2
  if (
    path === '/aeropuerto-barcelona-t1-t2' ||
    rawHash.includes('aeropuerto-barcelona-t1-t2')
  ) {
    return { page: 'aeropuerto', target: null };
  }

  // 2. Pricing & Tariffs 2026 page: /tarifas-taxi-barcelona-2026
  if (
    path === '/tarifas-taxi-barcelona-2026' ||
    rawHash.includes('tarifas-taxi-barcelona-2026')
  ) {
    return { page: 'tarifas', target: null };
  }

  // 3. Barrio sub-pages:
  const barrioSlugs = [
    'taxi-eixample-barcelona',
    'taxi-gracia-barcelona',
    'taxi-sarria-barcelona',
    'taxi-sants-barcelona',
    'taxi-sant-marti-barcelona',
    'taxi-lhospitalet-barcelona',
  ];
  for (const slug of barrioSlugs) {
    if (path === `/${slug}` || rawHash.includes(slug)) {
      return { page: 'barrio-detail', target: slug };
    }
  }

  // 4. Barrios Hub page: /barrios-barcelona
  if (path === '/barrios-barcelona' || rawHash.includes('barrios-barcelona')) {
    return { page: 'barrios', target: null };
  }

  // 5. Blog routes (/blog, /blog/:slug)
  if (path.startsWith('/blog') || rawHash.startsWith('#/blog') || rawHash === '#blog') {
    for (const post of blogPosts) {
      if (
        path === `/blog/${post.slug}` ||
        rawHash.includes(post.slug)
      ) {
        return { page: 'blog', target: post.slug };
      }
    }
    if (path.startsWith('/blog/')) {
      const slug = path.replace('/blog/', '').replace(/\/$/, '').trim();
      return { page: 'blog', target: slug || null };
    }
    if (rawHash.startsWith('#/blog/')) {
      const slug = rawHash.replace('#/blog/', '').trim();
      return { page: 'blog', target: slug || null };
    }
    return { page: 'blog', target: null };
  }

  // Direct blog post slug match (e.g. /taxi-aeropuerto-barcelona)
  for (const post of blogPosts) {
    if (path === `/${post.slug}` || rawHash.includes(post.slug)) {
      return { page: 'blog', target: post.slug };
    }
  }

  // 6. Services route: /services
  if (path === '/services' || path === '/serveis' || rawHash === '#services') {
    return { page: 'services', target: null };
  }

  // 7. Booking route: /booking
  if (path === '/booking' || path === '/reserva' || rawHash === '#booking') {
    return { page: 'booking', target: null };
  }

  // 8. Home: only the root, the language roots (/es, /en, ...) and index.html are valid.
  //    Any other path is an unknown URL and renders the custom 404 page.
  if (
    path === '' ||
    path === '/' ||
    path === '/index.html' ||
    /^\/(es|en|fr|de|it|ca)\/?$/.test(path)
  ) {
    return { page: 'home', target: null };
  }

  return { page: 'notfound', target: null };
};

export const buildSitemapXml = (posts: typeof blogPosts): string => {
  const dynamicBlogNodes = posts
    .map(
      (p) => `  <url>
    <loc>https://rodataxi.es/blog/${p.slug}</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Homepage -->
  <url>
    <loc>https://rodataxi.es/</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <!-- Services -->
  <url>
    <loc>https://rodataxi.es/services</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Booking & Direct Contact -->
  <url>
    <loc>https://rodataxi.es/booking</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Airport Transfers T1 & T2 -->
  <url>
    <loc>https://rodataxi.es/aeropuerto-barcelona-t1-t2</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Official Tariffs 2026 -->
  <url>
    <loc>https://rodataxi.es/tarifas-taxi-barcelona-2026</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Barrios Hub -->
  <url>
    <loc>https://rodataxi.es/barrios-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Barrio Sub-Pages -->
  <url>
    <loc>https://rodataxi.es/taxi-eixample-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-gracia-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-sarria-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-sants-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-sant-marti-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://rodataxi.es/taxi-lhospitalet-barcelona</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Blog Hub -->
  <url>
    <loc>https://rodataxi.es/blog</loc>
    <lastmod>2026-10-21</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Dynamic Blog Articles (${posts.length} articles from data/blogPosts) -->
${dynamicBlogNodes}
</urlset>`;
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // Default language: Catalan ('ca')
  const [currentLang, setCurrentLang] = useState<Language>('ca');
  const [legalModalType, setLegalModalType] = useState<
    'notice' | 'privacy' | 'cookies' | null
  >(null);

  // Unified Page Routing State derived from BrowserRouter location
  const [routeState, setRouteState] = useState<RouteState>(() =>
    parseCurrentRoute(location.pathname, location.hash)
  );

  const currentPage = routeState.page;
  const activeTarget = routeState.target;

  // Default theme: dark, with light theme option
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('rodataxi_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('rodataxi_theme', theme);
  }, [theme]);

  // Backward-compatibility redirect: Automatically upgrade legacy /#/ paths to clean paths
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#/')) {
      const cleanPath = hash.replace(/^#\/?/, '/');
      navigate(cleanPath, { replace: true });
    }
  }, [location, navigate]);

  // Sync routeState when location changes
  useEffect(() => {
    const newRoute = parseCurrentRoute(location.pathname, location.hash);
    setRouteState(newRoute);

    // Language prefix support: /es, /en, /fr, /de, /it
    const langMatch = location.pathname.match(/^\/(es|en|fr|de|it|ca)(\/|$)/);
    if (langMatch && langMatch[1]) {
      setCurrentLang(langMatch[1] as Language);
    }
  }, [location.pathname, location.hash]);

  // Synchronize document lang, title, meta tags, and GA4 tracking on route or lang change
  useEffect(() => {
    document.documentElement.lang = currentLang;

    const updateBreadcrumbSchema = (crumbs: { name: string; url: string }[]) => {
      let script = document.getElementById('dynamic-breadcrumb-schema') as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = 'dynamic-breadcrumb-schema';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }

      const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      };

      script.textContent = JSON.stringify(schema, null, 2);
    };

    const updatePageMeta = (
      title: string,
      description: string,
      cleanPath?: string,
      breadcrumbs?: { name: string; url: string }[]
    ) => {
      document.title = title;
      const formattedPath = cleanPath ? cleanPath.replace(/^\//, '') : '';
      const fullUrl = formattedPath ? `https://rodataxi.es/${formattedPath}` : 'https://rodataxi.es/';

      const setMeta = (selector: string, attr: string, value: string) => {
        let el = document.querySelector(selector);
        if (!el) {
          el = document.createElement('meta');
          const [key, val] = selector.replace('meta[', '').replace(']', '').split('=');
          if (key && val) {
            el.setAttribute(key, val.replace(/['"]/g, ''));
            document.head.appendChild(el);
          }
        }
        el.setAttribute(attr, value);
      };

      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:title"]', 'content', title);
      setMeta('meta[property="og:description"]', 'content', description);
      setMeta('meta[property="og:url"]', 'content', fullUrl);
      setMeta('meta[name="twitter:title"]', 'content', title);
      setMeta('meta[name="twitter:description"]', 'content', description);

      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute('href', fullUrl);
      }

      if (breadcrumbs && breadcrumbs.length > 0) {
        updateBreadcrumbSchema(breadcrumbs);
      }

      // Google Analytics 4 page_view tracking for single-page routing
      if (typeof (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag === 'function') {
        (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('config', 'G-MMXJCS79X1', {
          page_path: location.pathname + location.search,
          page_title: title,
        });
      }
    };

    // Unknown URLs must not be indexed; every other route restores the default robots policy.
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute(
        'content',
        currentPage === 'notfound'
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      );
    }

    if (currentPage === 'notfound') {
      updatePageMeta(
        '404 | Pàgina no trobada | RodaTaxi Barcelona',
        "La pàgina que busques no existeix. Torna a l'inici de RodaTaxi i reserva el teu taxi a Barcelona i L'Hospitalet 24h.",
        location.pathname
      );
      return;
    }

    if (currentPage === 'robots') {
      updatePageMeta(
        'robots.txt | RodaTaxi Barcelona',
        'Robots exclusion standard for RodaTaxi Barcelona search indexing.',
        '/robots.txt',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'robots.txt', url: 'https://rodataxi.es/robots.txt' },
        ]
      );
      return;
    }

    if (currentPage === 'sitemap') {
      updatePageMeta(
        'sitemap.xml | RodaTaxi Barcelona',
        'XML Sitemap with clean URLs for RodaTaxi Barcelona search engine crawling.',
        '/sitemap.xml',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'sitemap.xml', url: 'https://rodataxi.es/sitemap.xml' },
        ]
      );
      return;
    }

    if (currentPage === 'services') {
      updatePageMeta(
        "Serveis Oficials de Taxi a Barcelona i L'Hospitalet 24h | RodaTaxi",
        "Descobreix tots els serveis oficials de taxi de RodaTaxi: trasllats ràpids a l'Aeroport El Prat T1 i T2, Sants Estació, Fira Gran Via, vehicles de 7-8 places, adaptats PMR i servei per empreses.",
        '/services',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'Serveis Oficials', url: 'https://rodataxi.es/services' },
        ]
      );
      return;
    }

    if (currentPage === 'booking') {
      updatePageMeta(
        "Reserva Taxi Barcelona i L'Hospitalet 24h | WhatsApp & Telèfon | RodaTaxi",
        "Reserva el teu taxi oficial a Barcelona i L'Hospitalet de Llobregat amb confirmació immediata per WhatsApp o trucada al +34 687 71 84 47. Atenció directa les 24 hores.",
        '/booking',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'Reserva Taxi 24h', url: 'https://rodataxi.es/booking' },
        ]
      );
      return;
    }

    if (currentPage === 'aeropuerto') {
      updatePageMeta(
        AIRPORT_SEO_DATA.pageTitle,
        AIRPORT_SEO_DATA.metaDescription,
        '/aeropuerto-barcelona-t1-t2',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'Taxi Aeroport Barcelona T1 T2', url: 'https://rodataxi.es/aeropuerto-barcelona-t1-t2' },
        ]
      );
      return;
    }

    if (currentPage === 'barrios') {
      updatePageMeta(
        'Taxi en Barcelona por Barrios | Directorio Oficial 24h | RodaTaxi',
        "Directorio de taxi oficial en Barcelona por barrios. Recogida inmediata puerta a puerta desde L'Hospitalet, traslados al Aeropuerto El Prat y Sants Estació. WhatsApp +34 687 71 84 47.",
        '/barrios-barcelona',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'Taxi per Barris de Barcelona', url: 'https://rodataxi.es/barrios-barcelona' },
        ]
      );
      return;
    }

    if (currentPage === 'barrio-detail') {
      const barrio =
        Object.values(NEIGHBORHOODS).find((n) => n.slug === activeTarget) ||
        NEIGHBORHOODS.eixample;
      updatePageMeta(
        barrio.metaTitle,
        barrio.metaDescription,
        `/${barrio.slug}`,
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'Taxi per Barris de Barcelona', url: 'https://rodataxi.es/barrios-barcelona' },
          { name: `Taxi ${barrio.name}`, url: `https://rodataxi.es/${barrio.slug}` },
        ]
      );
      return;
    }

    if (currentPage === 'tarifas') {
      updatePageMeta(
        PRICING_SEO_DATA.pageTitle,
        PRICING_SEO_DATA.metaDescription,
        '/tarifas-taxi-barcelona-2026',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'Tarifes Taxi Barcelona 2026', url: 'https://rodataxi.es/tarifas-taxi-barcelona-2026' },
        ]
      );
      return;
    }

    if (currentPage === 'blog') {
      if (activeTarget) {
        const article = blogPosts.find((p) => p.slug === activeTarget);
        if (article) {
          updatePageMeta(
            `${article.title} | RodaTaxi Barcelona`,
            article.metaDescription || article.excerpt,
            `/blog/${article.slug}`,
            [
              { name: 'Inici', url: 'https://rodataxi.es/' },
              { name: 'Blog', url: 'https://rodataxi.es/blog' },
              { name: article.title, url: `https://rodataxi.es/blog/${article.slug}` },
            ]
          );
          return;
        }
      }
      updatePageMeta(
        "Blog de Taxi Barcelona & Guies Oficials de Mobilitat | RodaTaxi 24h",
        "Descobreix articles, guies oficials de transport, tarifes i consells de viatge amb RodaTaxi a Barcelona i l'Àrea Metropolitana.",
        '/blog',
        [
          { name: 'Inici', url: 'https://rodataxi.es/' },
          { name: 'Blog', url: 'https://rodataxi.es/blog' },
        ]
      );
      return;
    }

    // Default Home Titles & Descriptions per language
    const homeMeta: Record<Language, { title: string; description: string }> = {
      ca: {
        title: "Taxi L'Hospitalet de Llobregat | Taxi Barcelona 24h | RodaTaxi",
        description: "Taxi L'Hospitalet de Llobregat i Taxi Barcelona 24 hores. Servei oficial de taxi a L'Hospitalet, Barcelona ciutat, Aeroport El Prat (T1 i T2), Sants Estació i Fira Gran Via. Reserva immediata per WhatsApp o trucada al +34 687 71 84 47.",
      },
      es: {
        title: "Taxi L'Hospitalet de Llobregat | Taxi Barcelona 24h | RodaTaxi",
        description: "Taxi L'Hospitalet de Llobregat y Taxi Barcelona 24 horas. Servicio oficial de taxi en L'Hospitalet, Barcelona ciudad, Aeropuerto El Prat (T1 y T2), Sants Estación y Fira Gran Via. Reserva inmediata por WhatsApp o llamada al +34 687 71 84 47.",
      },
      en: {
        title: "Taxi L'Hospitalet de Llobregat | Taxi Barcelona 24/7 | RodaTaxi",
        description: "Taxi service in L'Hospitalet de Llobregat & Barcelona 24/7. Official airport transfers to Barcelona El Prat Airport (T1 & T2), Sants Train Station, and Fira Gran Via. Direct WhatsApp booking or call +34 687 71 84 47.",
      },
      fr: {
        title: "Taxi L'Hospitalet de Llobregat | Taxi Barcelone 24h/24 | RodaTaxi",
        description: "Service de taxi officiel à L'Hospitalet de Llobregat et Barcelone 24h/24. Transferts Aéroport El Prat (T1 et T2), Gare Sants et Fira Gran Via. Réservation immédiate WhatsApp ou appel au +34 687 71 84 47.",
      },
      de: {
        title: "Taxi L'Hospitalet de Llobregat | Taxi Barcelona 24h | RodaTaxi",
        description: "Offizieller Taxiservice in L'Hospitalet de Llobregat und Barcelona 24 Stunden. Transfers zum Flughafen El Prat (T1 & T2), Bahnhof Sants und Fira Gran Via. WhatsApp-Buchung oder Anruf unter +34 687 71 84 47.",
      },
      it: {
        title: "Taxi L'Hospitalet de Llobregat | Taxi Barcellona 24h | RodaTaxi",
        description: "Servizio taxi ufficiale a L'Hospitalet de Llobregat e Barcellona 24 ore su 24. Trasferimenti Aeroporto El Prat (T1 e T2), Stazione Sants e Fira Gran Via. Prenotazione WhatsApp o chiamata al +34 687 71 84 47.",
      },
    };

    const currentMeta = homeMeta[currentLang] || homeMeta.ca;
    updatePageMeta(
      currentMeta.title,
      currentMeta.description,
      currentLang === 'ca' ? '/' : `/${currentLang}`,
      [{ name: 'Inici', url: 'https://rodataxi.es/' }]
    );
  }, [currentLang, currentPage, activeTarget, location.pathname, location.search]);

  // Handle routing navigation cleanly via React Router
  const handleNavigate = (page: string, target?: string) => {
    if (page === 'services') {
      navigate('/services');
      setTimeout(() => {
        const el = document.getElementById('services');
        if (el) {
          const header = document.getElementById('main-header');
          const headerHeight = header ? header.offsetHeight : 90;
          const pos = el.getBoundingClientRect().top + window.pageYOffset - headerHeight + 8;
          window.scrollTo({ top: Math.max(0, pos), behavior: 'smooth' });
        }
      }, 50);
      return;
    }

    if (page === 'booking') {
      navigate('/booking');
      setTimeout(() => {
        const el = document.getElementById('final-cta') || document.getElementById('booking-card');
        if (el) {
          const header = document.getElementById('main-header');
          const headerHeight = header ? header.offsetHeight : 90;
          const pos = el.getBoundingClientRect().top + window.pageYOffset - headerHeight + 8;
          window.scrollTo({ top: Math.max(0, pos), behavior: 'smooth' });
        }
      }, 50);
      return;
    }

    if (page === 'aeropuerto') {
      navigate('/aeropuerto-barcelona-t1-t2');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'barrios') {
      navigate('/barrios-barcelona');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'barrio-detail') {
      const slug = target || 'taxi-eixample-barcelona';
      navigate(`/${slug}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'tarifas') {
      navigate('/tarifas-taxi-barcelona-2026');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'blog') {
      const path = target ? `/blog/${target}` : '/blog';
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Default: Home
    navigate('/');
    if (target) {
      setTimeout(() => {
        const element = document.getElementById(target);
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
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectArticleSlug = (slug: string | null) => {
    const newPath = slug ? `/blog/${slug}` : '/blog';
    navigate(newPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = translations[currentLang];

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6] flex flex-col selection:bg-[#ffc247] selection:text-[#412d00] transition-colors duration-200">
      {/* Navigation Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        t={t}
        theme={theme}
        onToggleTheme={toggleTheme}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      {/* Main Content: Render the appropriate view */}
      {currentPage === 'blog' && (
        <BlogPage
          t={t}
          initialSlug={activeTarget}
          onNavigateHome={(target) => handleNavigate('home', target)}
          onSelectArticleSlug={handleSelectArticleSlug}
        />
      )}

      {currentPage === 'aeropuerto' && (
        <AirportSeoPage t={t} onNavigate={handleNavigate} />
      )}

      {currentPage === 'barrios' && (
        <BarriosHubPage t={t} onNavigate={handleNavigate} />
      )}

      {currentPage === 'barrio-detail' && (
        <BarrioDetailPage
          t={t}
          neighborhoodSlug={activeTarget || 'taxi-eixample-barcelona'}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === 'tarifas' && (
        <TarifasSeoPage t={t} onNavigate={handleNavigate} />
      )}

      {currentPage === 'notfound' && <NotFoundPage onNavigate={handleNavigate} />}

      {currentPage === 'robots' && (
        <main id="robots-content" className="flex-1 bg-[#121316] text-[#e3e2e6] p-6 sm:p-12 font-mono">
          <div className="max-w-2xl mx-auto bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-2xl shadow-xl">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#2a2b30]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ffc247]">robots.txt</span>
              <a href="/sitemap.xml" className="text-xs text-[#22c55e] hover:underline font-mono">/sitemap.xml</a>
            </div>
            <pre className="text-sm font-mono text-[#d5c4ad] whitespace-pre-wrap leading-relaxed select-all">
{`User-agent: *
Allow: /

Sitemap: https://rodataxi.es/sitemap.xml`}
            </pre>
          </div>
        </main>
      )}

      {currentPage === 'sitemap' && (
        <main id="sitemap-content" className="flex-1 bg-[#121316] text-[#e3e2e6] p-6 sm:p-12 font-mono">
          <div className="max-w-4xl mx-auto bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-2xl shadow-xl">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#2a2b30]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#22c55e]">sitemap.xml</span>
              <span className="text-xs text-[#d5c4ad] font-mono">https://rodataxi.es · {blogPosts.length} articles dinàmics</span>
            </div>
            <pre className="text-xs sm:text-sm font-mono text-[#d5c4ad] whitespace-pre-wrap leading-relaxed select-all overflow-x-auto">
{buildSitemapXml(blogPosts)}
            </pre>
          </div>
        </main>
      )}

      {(currentPage === 'home' || currentPage === 'services' || currentPage === 'booking') && (
        <main id="main-content" className="flex-1">
          <Hero t={t} />
          <Services t={t} currentLang={currentLang} onNavigate={handleNavigate} />
          <AirportTransfers t={t} onNavigate={handleNavigate} />
          <CoverageAreas t={t} onNavigate={handleNavigate} />
          <WhyRodaTaxi t={t} />
          <HowItWorks t={t} currentLang={currentLang} />
          <ClientReviews t={t} />
          <FaqSection t={t} />
          <HomeBlogPreview
            t={t}
            onNavigateToBlog={(slug) => handleNavigate('blog', slug)}
          />
          <FinalCta t={t} />
        </main>
      )}

      {/* Footer */}
      <Footer
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        onOpenLegal={setLegalModalType}
        t={t}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      />

      {/* Mobile Sticky Bottom Action Bar */}
      <MobileActionBar t={t} />

      {/* Legal Information Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        lang={currentLang}
      />
    </div>
  );
}
