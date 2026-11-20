import React from 'react';
import { BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { Translations } from '../types';
import { blogPosts } from '../data/blogPosts';

interface HomeBlogPreviewProps {
  t: Translations;
  onNavigateToBlog: (slug?: string) => void;
}

export const HomeBlogPreview: React.FC<HomeBlogPreviewProps> = ({
  t,
  onNavigateToBlog,
}) => {
  const featuredPosts = blogPosts.slice(0, 4);

  return (
    <section
      id="blog-preview"
      className="py-20 bg-[#121316] relative overflow-hidden scroll-mt-24 md:scroll-mt-28 border-t border-[#202025]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#25262c] pb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffc247]/10 border border-[#ffc247]/30 text-xs font-mono text-[#ffc247] font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.blogPreview?.badge || 'Blog & Guies Oficials'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-black text-white tracking-tight">
              {t.blogPreview?.titleStart || 'Consells de Transport i '}{' '}
              <span className="text-[#ffc247]">
                {t.blogPreview?.titleHighlight || 'Tarifes de Taxi'}
              </span>
            </h2>
            <p className="text-[#d5c4ad] font-manrope text-sm sm:text-base max-w-2xl leading-relaxed">
              {t.blogPreview?.description ||
                'Descobreix les nostres guies oficials sobre trasllats a l’Aeroport Josep Tarradellas Barcelona-El Prat, estacions de tren, normatives de l’AMB i reserves ràpides 24h.'}
            </p>
          </div>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigateToBlog();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#1b1b1f] hover:bg-[#25262c] border border-[#2a2b30] hover:border-[#ffc247]/60 text-xs sm:text-sm font-bold text-[#ffc247] transition-all cursor-pointer shrink-0"
          >
            <span>{t.blogPreview?.viewAll || 'Veure el Blog complet'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Featured Article Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredPosts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="p-6 sm:p-8 rounded-3xl bg-[#151619] border border-[#25262c] hover:border-[#ffc247]/60 transition-all flex flex-col justify-between space-y-5 shadow-xl group hover:-translate-y-1 cursor-pointer block"
              onClick={(e) => {
                e.preventDefault();
                onNavigateToBlog(post.slug);
              }}
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-lg bg-[#ffc247]/10 text-[#ffc247] font-bold uppercase text-[10px]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#d5c4ad]">
                    <Clock className="w-3.5 h-3.5 text-[#ffc247]" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-outfit font-black text-white group-hover:text-[#ffc247] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#d5c4ad] font-manrope leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-[#1b1b1f] text-[10px] text-[#d5c4ad] font-mono border border-[#25262c]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#25262c] flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ffc247] group-hover:translate-x-1 transition-transform">
                  <span>{t.blogPreview?.readArticle || 'Llegir article complet'}</span>
                  <ArrowRight className="w-4 h-4" />
                </span>
                <span className="text-[11px] text-[#d5c4ad] font-mono">
                  {post.publishedAt}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
