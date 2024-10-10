import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';

import en from '@constants/locales/en.json';
import fr from '@constants/locales/fr.json';
import af from '@constants/locales/af.json';

const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: (cb: any) => {
    const locales = RNLocalize.getLocales();
    cb(locales[0].languageCode);
  },
  init: () => {},
  cacheUserLanguage: () => {},
};

// i18next configuration
i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      af: { translation: af },
    },
    compatibilityJSON: 'v3',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
