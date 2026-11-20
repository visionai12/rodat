import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  Share2,
  Check,
  Phone,
  MessageCircle,
  Tag,
  Search,
  Sparkles,
  Plane,
  Coins,
} from 'lucide-react';
import { Translations } from '../types';
import { blogPosts, BlogPost } from '../data/blogPosts';
import { ArticleTaxi24Hores } from '../components/blog/ArticleTaxi24Hores';
import { ArticleTarifesTaxi } from '../components/blog/ArticleTarifesTaxi';
import { ArticleTaxiAeropuerto } from '../components/blog/ArticleTaxiAeropuerto';
import { ArticleTaxiLhospitalet } from '../components/blog/ArticleTaxiLhospitalet';
import { ArticleTaxiPrecioFijo } from '../components/blog/ArticleTaxiPrecioFijo';
import { ArticleTaxiSants } from '../components/blog/ArticleTaxiSants';
import { ArticleTaxiFiraBarcelona } from '../components/blog/ArticleTaxiFiraBarcelona';
import { ArticleTaxiGranCapacitat } from '../components/blog/ArticleTaxiGranCapacitat';
import { ArticleTaxiPuertoCruceros } from '../components/blog/ArticleTaxiPuertoCruceros';
import { ArticleTaxiNocturn } from '../components/blog/ArticleTaxiNocturn';
import { ArticleTaxiBellvitge } from '../components/blog/ArticleTaxiBellvitge';
import { ArticleTaxiSitges } from '../components/blog/ArticleTaxiSitges';
import { ArticleTaxiCampNou } from '../components/blog/ArticleTaxiCampNou';
import { ArticleTaxiGironaCostaBrava } from '../components/blog/ArticleTaxiGironaCostaBrava';
import { ArticleTaxiAdaptatPmr } from '../components/blog/ArticleTaxiAdaptatPmr';
import { ArticleTaxiAeropuertoMadrugada } from '../components/blog/ArticleTaxiAeropuertoMadrugada';
import { ArticleTaxiSagradaParkGuell } from '../components/blog/ArticleTaxiSagradaParkGuell';
import { ArticleTaxiPortAventura } from '../components/blog/ArticleTaxiPortAventura';
import { ArticleTaxiMascotas } from '../components/blog/ArticleTaxiMascotas';
import { ArticleTaxiEmpreses } from '../components/blog/ArticleTaxiEmpreses';
import { ArticleTaxiBadalona } from '../components/blog/ArticleTaxiBadalona';
import { ArticleTaxiCornellaEsplugues } from '../components/blog/ArticleTaxiCornellaEsplugues';
import { ArticleTaxiSantCugat } from '../components/blog/ArticleTaxiSantCugat';
import { ArticleTaxiCastelldefelsGava } from '../components/blog/ArticleTaxiCastelldefelsGava';
import { ArticleTaxiElPrat } from '../components/blog/ArticleTaxiElPrat';

interface BlogPageProps {
  t: Translations;
  initialSlug?: string | null;
  onNavigateHome: (targetSection?: string) => void;
  onSelectArticleSlug?: (slug: string | null) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  t,
  initialSlug = null,
  onNavigateHome,
  onSelectArticleSlug,
}) => {
  const [activeSlug, setActiveSlug] = useState<string | null>(initialSlug);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync internal state if initialSlug prop changes
  useEffect(() => {
    setActiveSlug(initialSlug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [initialSlug]);

  const selectArticle = (slug: string | null) => {
    setActiveSlug(slug);
    if (onSelectArticleSlug) {
      onSelectArticleSlug(slug);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const currentArticle = blogPosts.find((p) => p.slug === activeSlug);

  // Filter blog posts by category and search
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const bp = t.blogPage;

  const categories = [
    { id: 'all', label: bp?.allArticles || 'Tots els articles' },
    { id: 'Aeropuerto & Tarifas', label: 'Aeropuerto & Tarifas' },
    { id: 'Baix Llobregat & Costa', label: 'Baix Llobregat & Costa' },
    { id: 'Barcelonès Nord & Vallès', label: 'Barcelonès Nord & Vallès' },
    { id: 'Estaciones & AVE', label: 'Estaciones & AVE' },
    { id: 'Salut & Hospitals', label: 'Salut & Hospitals' },
    { id: 'Negocis & Fira Gran Via', label: 'Negocis & Fira Gran Via' },
    { id: 'Empreses & Corporatiu', label: 'Empreses & Corporatiu' },
    { id: 'Gran Capacitat & Grups', label: 'Gran Capacitat & Grups' },
    { id: 'Puerto & Cruceros', label: 'Puerto & Cruceros' },
    { id: 'Costa Brava & Girona', label: 'Costa Brava & Girona' },
    { id: 'Interurbano & Costa', label: 'Interurbano & Costa' },
    { id: 'Famílies & Oci', label: 'Famílies & Oci' },
    { id: 'Turismo & Rutas', label: 'Turismo & Rutas' },
    { id: 'Eventos & Deportes', label: 'Eventos & Deportes' },
    { id: 'Mobilitat Accessible', label: 'Mobilitat Accessible' },
    { id: 'Mascotas & Pet-Friendly', label: 'Mascotas & Pet-Friendly' },
    { id: 'Servei Nocturn 24h', label: 'Servei Nocturn 24h' },
    { id: 'L’Hospitalet 24h', label: 'L’Hospitalet 24h' },
    { id: 'Tarifas & Consejos', label: 'Tarifas & Consejos' },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: bp?.breadcrumbHome || 'Inici',
        item: 'https://rodataxi.es/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: bp?.breadcrumbBlog || 'Blog',
        item: 'https://rodataxi.es/blog',
      },
      ...(currentArticle
        ? [
            {
              '@type': 'ListItem',
              position: 3,
              name: currentArticle.title,
              item: `https://rodataxi.es/blog/${currentArticle.slug}`,
            },
          ]
        : []),
    ],
  };

  return (
    <div className="min-h-screen bg-[#121316] text-[#e3e2e6] pt-24 md:pt-28 pb-20">
      {/* Schema.org BreadcrumbList Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-between gap-4 py-3 mb-6 border-b border-[#25262c] text-xs font-manrope"
        >
          <div className="flex items-center gap-2 text-[#d5c4ad]">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hover:text-[#ffc247] transition-colors cursor-pointer"
            >
              {bp?.breadcrumbHome || 'Inici'}
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => selectArticle(null)}
              className={`hover:text-[#ffc247] transition-colors cursor-pointer ${
                !currentArticle ? 'text-[#ffc247] font-bold' : ''
              }`}
            >
              {bp?.breadcrumbBlog || 'Blog'}
            </button>
            {currentArticle && (
              <>
                <span>/</span>
                <span className="text-[#ffc247] font-bold truncate max-w-[200px] sm:max-w-xs">
                  {currentArticle.title}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] transition-all cursor-pointer text-xs font-semibold shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{bp?.backToHome || 'Tornar a l’Inici'}</span>
          </button>
        </nav>

        {/* VIEW 1: ARTICLE READER VIEW */}
        {currentArticle ? (
          <article className="space-y-8 animate-in fade-in duration-200">
            {/* Back to Blog Listing Button */}
            <div>
              <button
                type="button"
                onClick={() => selectArticle(null)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#d5c4ad] hover:text-white hover:border-[#ffc247]/50 transition-all text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#ffc247]" />
                <span>← {bp?.backToBlog || 'Tornar a tots els articles del Blog'}</span>
              </button>
            </div>

            {/* Article Header Card */}
            <header className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#1b1b1f] via-[#151619] to-[#121316] border border-[#2a2b30] space-y-5 shadow-2xl relative overflow-hidden">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                <span className="px-3 py-1 rounded-lg bg-[#ffc247] text-[#412d00] font-bold uppercase tracking-wide">
                  {currentArticle.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#d5c4ad]">
                  <Calendar className="w-3.5 h-3.5 text-[#ffc247]" />
                  <span>{currentArticle.publishedAt}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[#d5c4ad]">
                  <Clock className="w-3.5 h-3.5 text-[#ffc247]" />
                  <span>{currentArticle.readTime}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-outfit font-black text-white leading-tight">
                {currentArticle.title}
              </h1>

              <p className="text-sm sm:text-base text-[#d5c4ad] max-w-3xl font-manrope">
                {currentArticle.subtitle}
              </p>

              {/* Author & Action Strip */}
              <div className="pt-4 border-t border-[#25262c] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#ffc247]/20 border border-[#ffc247]/40 flex items-center justify-center font-outfit font-bold text-[#ffc247] text-sm">
                    RT
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      {currentArticle.author}
                    </div>
                    <div className="text-[11px] text-[#d5c4ad]">
                      {bp?.officialServiceBadge ||
                        'Servei Oficial de Taxi a Barcelona · 24 hores'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25262c] hover:bg-[#2e2f36] border border-[#35363e] text-xs text-[#d5c4ad] hover:text-white transition-all cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#25D366]" />
                        <span className="text-[#25D366]">{bp?.linkCopied || 'Enllaç copiat!'}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-[#ffc247]" />
                        <span>{bp?.share || 'Compartir'}</span>
                      </>
                    )}
                  </button>
                  <a
                    href="https://wa.me/34687718447"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs shadow-sm transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-black" />
                    <span>{bp?.whatsapp24h || 'WhatsApp 24h'}</span>
                  </a>
                </div>
              </div>
            </header>

            {/* Render Selected Article Content */}
            <main className="pt-2">
              {currentArticle.slug === 'taxi-barcelona-24-hores' && (
                <ArticleTaxi24Hores t={t} />
              )}
              {currentArticle.slug === 'tarifes-taxi-barcelona-aeroport-el-prat' && (
                <ArticleTarifesTaxi t={t} />
              )}
              {currentArticle.slug === 'taxi-aeropuerto-barcelona' && (
                <ArticleTaxiAeropuerto
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-lhospitalet-de-llobregat' && (
                <ArticleTaxiLhospitalet
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-barcelona-precio-fijo' && (
                <ArticleTaxiPrecioFijo
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-barcelona-estacion-sants' && (
                <ArticleTaxiSants
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-fira-barcelona-gran-via' && (
                <ArticleTaxiFiraBarcelona
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-gran-capacitat-barcelona-7-8-places' && (
                <ArticleTaxiGranCapacitat
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-puerto-barcelona-cruceros' && (
                <ArticleTaxiPuertoCruceros
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-nocturn-barcelona-caps-de-setmana' && (
                <ArticleTaxiNocturn
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-hospital-bellvitge-barcelona' && (
                <ArticleTaxiBellvitge
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-barcelona-sitges-costa-garraf' && (
                <ArticleTaxiSitges
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-camp-nou-spotify-estadio-olimpic' && (
                <ArticleTaxiCampNou
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-barcelona-girona-costa-brava' && (
                <ArticleTaxiGironaCostaBrava
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-adaptat-pmr-barcelona-mobilitat-reduida' && (
                <ArticleTaxiAdaptatPmr
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-aeropuerto-barcelona-madrugada' && (
                <ArticleTaxiAeropuertoMadrugada
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-sagrada-familia-park-guell-tours' && (
                <ArticleTaxiSagradaParkGuell
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-aeroport-tarragona-portaventura' && (
                <ArticleTaxiPortAventura
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-mascotas-barcelona-pet-friendly' && (
                <ArticleTaxiMascotas
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-empreses-facturacio-amb-barcelona' && (
                <ArticleTaxiEmpreses
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-badalona-sant-adria-santa-coloma' && (
                <ArticleTaxiBadalona
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-cornella-esplugues-sant-just' && (
                <ArticleTaxiCornellaEsplugues
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-sant-cugat-cerdanyola-valles' && (
                <ArticleTaxiSantCugat
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-castelldefels-gava-viladecans' && (
                <ArticleTaxiCastelldefelsGava
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
              {currentArticle.slug === 'taxi-el-prat-de-llobregat-hospitalet' && (
                <ArticleTaxiElPrat
                  t={t}
                  onNavigate={(page, target) => {
                    if (page === 'home') onNavigateHome(target);
                    else if (page === 'blog') selectArticle(target || null);
                  }}
                />
              )}
            </main>

            {/* Related Article Section */}
            <div className="pt-10 border-t border-[#25262c] space-y-4">
              <h3 className="text-xl font-outfit font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#ffc247]" />
                <span>{bp?.relatedArticles || 'Altres articles relacionats'}</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {blogPosts
                  .filter((p) => p.slug !== currentArticle.slug)
                  .slice(0, 4)
                  .map((post) => (
                    <a
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="p-5 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/50 transition-all space-y-3 cursor-pointer group block"
                      onClick={(e) => {
                        e.preventDefault();
                        selectArticle(post.slug);
                      }}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#d5c4ad]">
                        <span className="text-[#ffc247] font-bold">
                          {post.category}
                        </span>
                        <span>{post.readTime}</span>
                      </div>
                      <h4 className="text-base font-outfit font-bold text-white group-hover:text-[#ffc247] transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="text-xs text-[#d5c4ad] line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffc247] group-hover:translate-x-1 transition-transform">
                        <span>{bp?.readArticle || 'Llegir article'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          </article>
        ) : (
          /* VIEW 2: BLOG CATALOG / INDEX VIEW */
          <div className="space-y-10 animate-in fade-in duration-200">
            {/* Catalog Hero Banner */}
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#1b1b1f] via-[#151619] to-[#121316] border border-[#2a2b30] shadow-2xl relative overflow-hidden space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 border border-[#ffc247]/30 text-xs font-mono text-[#ffc247] font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{bp?.catalogBadge || 'Blog & Guies Oficials de Mobilitat'}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-outfit font-black text-white leading-tight">
                {bp?.catalogTitleStart || 'El Blog de '}{' '}
                <span className="text-[#ffc247]">
                  {bp?.catalogTitleHighlight || 'RodaTaxi'}
                </span>{' '}
                {bp?.catalogTitleEnd || 'Barcelona'}
              </h1>

              <p className="text-sm sm:text-base text-[#d5c4ad] max-w-2xl font-manrope leading-relaxed">
                {bp?.catalogDescription ||
                  'Consells de viatge, tarifes oficials de l’Àrea Metropolitana de Barcelona, informació sobre terminals T1 i T2 de l’Aeroport del Prat, estacions de tren i rutes de taxi 24 hores.'}
              </p>

              {/* Direct Quick Action Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://wa.me/34687718447"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-manrope font-bold text-xs tracking-wide shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-black" />
                  <span>
                    {bp?.whatsappReserve || 'Reserva per WhatsApp al +34 687 71 84 47'}
                  </span>
                </a>
                <a
                  href="tel:+34687718447"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] font-manrope font-bold text-xs tracking-wide transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>{bp?.phoneSupport || 'Atenció Telefònica 24/7'}</span>
                </a>
              </div>
            </div>

            {/* Controls: Search & Category Filter */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-manrope font-bold transition-all cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-[#ffc247] text-[#412d00] shadow-sm ring-1 ring-[#ffc247]'
                        : 'bg-[#1b1b1f] border border-[#2a2b30] text-[#d5c4ad] hover:text-white hover:bg-[#25262c]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative w-full md:w-64">
                <Search className="w-4 h-4 text-[#d5c4ad] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={bp?.searchPlaceholder || 'Cercar articles...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-xs text-white placeholder-[#d5c4ad]/60 focus:border-[#ffc247] focus:outline-none"
                />
              </div>
            </div>

            {/* Blog Post Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  className="p-6 sm:p-7 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] hover:border-[#ffc247]/60 transition-all flex flex-col justify-between space-y-5 shadow-xl group hover:-translate-y-1"
                >
                  <div className="space-y-3.5">
                    {/* Meta Top */}
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="px-2.5 py-0.5 rounded-lg bg-[#ffc247]/10 border border-[#ffc247]/30 text-[#ffc247] font-bold uppercase text-[10px]">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-2 text-[#d5c4ad]">
                        <Clock className="w-3.5 h-3.5 text-[#ffc247]" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl font-outfit font-black text-white group-hover:text-[#ffc247] transition-colors leading-snug">
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          selectArticle(post.slug);
                        }}
                        className="hover:underline cursor-pointer block"
                      >
                        {post.title}
                      </a>
                    </h2>

                    {/* Excerpt */}
                    <p className="text-xs sm:text-sm text-[#d5c4ad] font-manrope leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-[#25262c] text-[10px] text-[#d5c4ad] font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Read Article CTA Button */}
                  <div className="pt-4 border-t border-[#25262c] flex items-center justify-between">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        selectArticle(post.slug);
                      }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ffc247] group-hover:translate-x-1 transition-transform cursor-pointer"
                    >
                      <span>{bp?.readCompleteArticle || 'Llegir article complet'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <span className="text-[11px] text-[#d5c4ad] font-mono">
                      {post.publishedAt}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-16 p-6 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] space-y-3">
                <p className="text-white font-bold text-base">
                  {bp?.noArticlesFound ||
                    'No s’han trobat articles amb aquest criteri de cerca.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#ffc247] text-[#412d00] font-bold text-xs cursor-pointer"
                >
                  {bp?.resetFilters || 'Restablir filtres'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
