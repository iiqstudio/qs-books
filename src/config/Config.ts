import {getCountry, getLocales} from 'react-native-localize';

function getLocale() {
  let locale = getLocales() || null;
  if (locale && locale instanceof Array) {
    locale = (locale[0] && locale[0].languageTag) || null;
  }
  if (locale) {
    return locale.split('-')[0].split('_')[0] || null;
  }
  return null;
}

export const Config = {
  AppName: '',
  supportEmail: '',
  //? API
  API: 'https://holy.qstudio.org/api/v1/', // подставить ссылку для апи запросов
  EventsURL: '', // подставить ссылку для отправки ивентов
  enableMock: false,
  serverRetryDelay: 750,

  //? user settings
  region: getCountry() || null,
  language: getLocale(),
  defaultLanguage: 'en',

  //? app settings
  usernameMinLength: 2,

  //? info
  version: '1.0.1',

  //? Purchases - подставить полученные id подписок и покупок в строковом формате, каждая новая строка в массиве - через запятую ['testPurchase', 'testAnotherPurchase', ...]
  productIDs: [''],
  subscriptionsIDs: [''],
};
