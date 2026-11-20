import React from 'react';
import { Translations } from '../types';
import { Phone, MessageCircle, MapPin, Clock, ExternalLink, Facebook } from 'lucide-react';
import {
  RODA_TAXI_MAPS_URL,
  RODA_TAXI_ADDRESS,
  RODA_TAXI_FACEBOOK_URL,
} from './CoverageAreas';

interface FinalCtaProps {
  t: Translations;
}

export const FinalCta: React.FC<FinalCtaProps> = ({ t }) => {
  const { finalCta } = t;

  return (
    <section id="contact-cta" className="py-20 bg-[#121316] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-14 rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <span className="inline-block bg-[#25262c] border border-[#ffc247]/30 text-[#ffc247] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {finalCta.tag}
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-outfit leading-tight">
              {finalCta.title}
            </h2>

            <p className="text-base text-[#d5c4ad] leading-relaxed font-manrope">
              {finalCta.description}
            </p>

            {/* Direct Dual Large Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                id="final-call-btn"
                href="tel:+34687718447"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#ffc247] hover:bg-[#e5a500] text-[#412d00] font-outfit font-extrabold text-base transition-all shadow-lg shadow-[#ffc247]/20 active:scale-95"
              >
                <Phone className="w-5 h-5 fill-[#412d00]" />
                <span>+34 687 71 84 47</span>
              </a>

              <a
                id="final-whatsapp-btn"
                href="https://wa.me/34687718447"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-black font-outfit font-extrabold text-base transition-all shadow-lg shadow-[#25D366]/20 active:scale-95"
              >
                <MessageCircle className="w-5 h-5 fill-black text-black" />
                <span>WhatsApp (+34 687 71 84 47)</span>
              </a>
            </div>

            {/* Meta location line */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-5 text-xs font-manrope text-[#d5c4ad]">
              <a
                href={RODA_TAXI_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-[#ffc247] hover:text-white transition-colors"
                title={finalCta.viewMapsTitle || 'Veure ubicació a Google Maps'}
              >
                <MapPin className="w-4 h-4 text-[#ffc247] shrink-0 group-hover:scale-110 transition-transform" />
                <span className="underline-offset-2 group-hover:underline">
                  {RODA_TAXI_ADDRESS}
                </span>
                <ExternalLink className="w-3 h-3 text-[#ffc247] shrink-0" />
              </a>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#25D366]" />
                <span className="font-semibold text-white">
                  {finalCta.immediateAttention || 'Atenció Immediata 24/7'}
                </span>
              </div>
              <a
                id="final-facebook-btn"
                href={RODA_TAXI_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-[#1877F2] hover:text-white transition-colors"
                title={finalCta.facebookTitle || 'Pàgina Oficial de Facebook de RodaTaxi'}
              >
                <Facebook className="w-4 h-4 fill-current shrink-0" />
                <span className="underline-offset-2 group-hover:underline">
                  {finalCta.facebookOfficial || 'Facebook Oficial'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
