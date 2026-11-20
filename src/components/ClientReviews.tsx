import React from 'react';
import { Translations, ReviewItem } from '../types';
import { Star, CheckCircle2 } from 'lucide-react';

interface ClientReviewsProps {
  t: Translations;
}

export const ClientReviews: React.FC<ClientReviewsProps> = ({ t }) => {
  const { reviewsSection } = t;

  return (
    <section id="reviews" className="py-20 bg-[#151619] border-y border-[#202025] relative scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with 4.9/5 Rating Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#25262c] pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block bg-[#1b1b1f] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {reviewsSection.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-outfit">
              {reviewsSection.title}
            </h2>
            <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
              {reviewsSection.subtitle}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3 p-4 rounded-2xl bg-[#1b1b1f] border border-[#2a2b30] shadow-xl">
            <div className="text-right">
              <div className="text-lg font-outfit font-black text-white">
                {reviewsSection.score}
              </div>
              <div className="text-[10px] font-manrope font-semibold text-[#d5c4ad]">
                {reviewsSection.platform}
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#ffc247]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#ffc247] text-[#ffc247]" />
              ))}
            </div>
          </div>
        </div>

        {/* 4 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsSection.items.map((review: ReviewItem) => (
            <div
              key={review.id}
              id={`review-card-${review.id}`}
              className="p-6 sm:p-8 rounded-3xl bg-[#1b1b1f] hover:bg-[#202024] border border-[#2a2b30] hover:border-[#ffc247]/50 flex flex-col justify-between transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#ffc247]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#ffc247] text-[#ffc247]" />
                    ))}
                  </div>

                  <span className="text-[10px] font-outfit font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#25262c] text-[#ffc247] border border-[#ffc247]/30">
                    {review.tag}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#e3e2e6] italic leading-relaxed mb-6 font-manrope">
                  {review.text}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#25262c]">
                <div className="font-outfit font-bold text-white text-sm">
                  {review.author}
                </div>
                <div className="flex items-center gap-1 text-xs font-manrope font-semibold text-[#25D366]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{reviewsSection.verified || 'Verificat'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
