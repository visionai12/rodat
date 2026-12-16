import React from 'react';
import { AppPage } from '../App';

interface NotFoundPageProps {
  onNavigate: (page: AppPage, target?: string | null) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <main
      id="not-found-content"
      className="flex-1 flex items-center justify-center px-6 py-24 text-center"
    >
      <div className="max-w-xl">
        <p className="text-sm font-bold uppercase tracking-widest text-[#ffc247] mb-4">Error 404</p>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
          Pàgina no trobada
        </h1>
        <p className="text-base opacity-80 mb-8">
          La pàgina que busques no existeix o s'ha mogut. Pots tornar a l'inici, reservar un taxi
          o trucar-nos al +34 687 71 84 47, estem disponibles les 24 hores.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#ffc247] text-[#412d00] font-bold px-6 py-3 hover:brightness-110 transition"
          >
            Tornar a l'inici
          </a>
          <a
            href="/booking"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('booking');
            }}
            className="inline-flex items-center justify-center rounded-full border border-current font-bold px-6 py-3 hover:opacity-80 transition"
          >
            Reservar taxi
          </a>
        </div>
      </div>
    </main>
  );
};
