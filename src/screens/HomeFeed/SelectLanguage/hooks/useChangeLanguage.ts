import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';

import en from '@constants/locales/en.json';
import fr from '@constants/locales/fr.json';
import cs from '@constants/locales/cs.json';
import da from '@constants/locales/da.json';
import de from '@constants/locales/de.json';
import es from '@constants/locales/es.json';
import fi from '@constants/locales/fi.json';
import fil from '@constants/locales/fil.json';
import hi from '@constants/locales/hi.json';
import ja from '@constants/locales/ja.json';
import lt from '@constants/locales/lt.json';
import nl from '@constants/locales/nl.json';
import pt from '@constants/locales/pt.json';
import sk from '@constants/locales/sk.json';
import th from '@constants/locales/th.json';
import tr from '@constants/locales/tr.json';
import { retrieveData, storeData } from '@utils/authUtils';
import { Keys } from '@constants/common';

const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: async (cb: any) => {
    const storedLang = await retrieveData(Keys.LANGUAGE);
    if (storedLang) {
      cb(storedLang);
    } else {
      const locales = RNLocalize.getLocales();
      cb(locales[0].languageCode);
    }
  },
  init: () => {},
  cacheUserLanguage: async (lang: string) => {
    try {
      // Save the selected language in AsyncStorage
      await storeData(Keys.LANGUAGE, lang);
    } catch (error) {
      console.error('Error caching user language', error);
    }
  },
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
      cs: { translation: cs },
      da: { translation: da },
      de: { translation: de },
      es: { translation: es },
      fi: { translation: fi },
      fil: { translation: fil },
      hi: { translation: hi },
      ja: { translation: ja },
      lt: { translation: lt },
      nl: { translation: nl },
      pt: { translation: pt },
      sk: { translation: sk },
      th: { translation: th },
      tr: { translation: tr },
    },
    compatibilityJSON: 'v3',
    interpolation: {
      escapeValue: false,
    },
    nsSeparator: false,
  });

export default i18n;
