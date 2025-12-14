import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  fallbackLng: 'es',
  lng: 'es',
  interpolation: {
    escapeValue: false,
  },
  resources: {
    es: {
      translation: {
        title: 'Un lugar de encuentro\ny resistencia',
        highlight: 'Con tu ayuda podemos seguir creciendo',
        donate: 'Aportar',
        address: 'Solmsstraße 18, 10961 Berlin',
      },
    },
    en: {
      translation: {
        title: 'A place of gathering\nand resistance',
        highlight: 'With your help we can continue growing',
        donate: 'Contribute',
        address: 'Solmsstraße 18, 10961 Berlin',
      },
    },
    de: {
      translation: {
        title: 'Ein Ort der Begegnung\nund des Widerstands',
        highlight: 'Mit deiner Hilfe können wir weiter wachsen',
        donate: 'Beitragen',
        address: 'Solmsstraße 18, 10961 Berlin',
      },
    },
    pt: {
      translation: {
        title: 'Um lugar de encontro\ne resistência',
        highlight: 'Com a sua ajuda, podemos continuar crescendo',
        donate: 'Contribuir',
        address: 'Solmsstraße 18, 10961 Berlin',
      },
    },
  },
});

export default i18n;
