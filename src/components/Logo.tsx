import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true,
  onClick,
}) => {
  const imgHeights = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-11',
    lg: 'h-12 sm:h-14',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <a
      href="#top"
      id="brand-logo-link"
      onClick={onClick}
      className={`inline-flex items-center gap-3 group transition-transform duration-200 active:scale-95 ${className}`}
      aria-label="RodaTaxi Barcelona Home"
    >
      {/* Official RodaTaxi Brand Logo */}
      <img
        src="https://i.imgur.com/Ts0usxq.png"
        alt="RodaTaxi Logo"
        className={`${imgHeights[size]} w-auto object-contain shrink-0 group-hover:scale-105 transition-transform duration-200`}
        referrerPolicy="no-referrer"
        decoding="async"
      />

      <div className="flex flex-col">
        <div className={`font-black tracking-tighter leading-none uppercase italic text-white group-hover:text-[#ffc247] transition-colors ${textSizes[size]}`}>
          <span>RodaTaxi</span>
        </div>
        {showSubtitle && (
          <span className="text-[0.625rem] font-manrope font-bold tracking-widest text-[#ffc247] uppercase mt-0.5">
            Barcelona &middot; L'Hospitalet
          </span>
        )}
      </div>
    </a>
  );
};
