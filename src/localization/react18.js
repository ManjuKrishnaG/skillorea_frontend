// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../assets/locales/en/translation.json';
import tn from '../assets/locales/tn/translation.json'; // Tamil

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ta: { translation: tn }
    },
    lng: 'en', 
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
