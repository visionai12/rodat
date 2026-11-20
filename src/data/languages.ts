import { Language } from '../types';

export interface LanguageOption {
  code: Language;
  label: string; // 'CA', 'ES', etc.
  name: string;  // 'Català', 'Español', etc.
  flagEmoji: string;
}

export const languages: LanguageOption[] = [
  { code: 'ca', label: 'CA', name: 'Català', flagEmoji: '🇪🇸' },
  { code: 'es', label: 'ES', name: 'Español', flagEmoji: '🇪🇸' },
  { code: 'en', label: 'EN', name: 'English', flagEmoji: '🇬🇧' },
  { code: 'fr', label: 'FR', name: 'Français', flagEmoji: '🇫🇷' },
  { code: 'de', label: 'DE', name: 'Deutsch', flagEmoji: '🇩🇪' },
  { code: 'it', label: 'IT', name: 'Italiano', flagEmoji: '🇮🇹' },
];
