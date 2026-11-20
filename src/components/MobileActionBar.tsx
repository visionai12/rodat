import React from 'react';
import { Translations } from '../types';
import { Phone, MessageCircle } from 'lucide-react';

interface MobileActionBarProps {
  t: Translations;
}

export const MobileActionBar: React.FC<MobileActionBarProps> = ({ t }) => {
  const { mobileBar } = t;

  return (
    <div
      id="mobile-bottom-action-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121316]/95 backdrop-blur-lg border-t border-[#25262c] px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-2xl"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        {/* Direct Call Button */}
        <a
          id="mobile-dock-call-btn"
          href="tel:+34687718447"
          className="flex items-center justify-center gap-2 h-12 rounded-2xl bg-[#ffc247] active:bg-[#e5a500] text-[#412d00] font-outfit font-extrabold text-sm shadow-md shadow-[#ffc247]/20 transition-all active:scale-95"
          aria-label={mobileBar.callAria || mobileBar.call || 'Call RodaTaxi'}
        >
          <Phone className="w-4 h-4 fill-[#412d00]" />
          <span>{mobileBar.call}</span>
        </a>

        {/* WhatsApp Button */}
        <a
          id="mobile-dock-whatsapp-btn"
          href="https://wa.me/34687718447"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 h-12 rounded-2xl bg-[#25D366] active:bg-[#20ba59] text-black font-outfit font-extrabold text-sm shadow-md shadow-[#25D366]/20 transition-all active:scale-95"
          aria-label={mobileBar.whatsappAria || mobileBar.whatsapp || 'Contact RodaTaxi on WhatsApp'}
        >
          <MessageCircle className="w-4 h-4 fill-black text-black" />
          <span>{mobileBar.whatsapp}</span>
        </a>
      </div>
    </div>
  );
};
