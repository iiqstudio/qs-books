'use strict';

import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../config/index';

const allLanguages = require('./localizations.json');

let localized = null;

let localum = () => {
  if (!localized) {
    initLocalum();
  }
  return localized;
};

export default localum;

localum.override = (dict = undefined) => {
  if (!localized) initLocalum();
  const newEntries = dict || AsyncStorage.getItem('localum') || {};
  let c = 0;
  let changed = 0;
  for (let key in newEntries) {
    if (localized[key] !== newEntries[key]) changed++;
    localized[key] = newEntries[key] !== '_' ? newEntries[key] : '';
    console.log('Overriden', key, 'with', newEntries[key]);
    c++;
  }

  if (dict && typeof dict !== 'string') {
    dict = JSON.stringify(dict);
  }

  AsyncStorage.setItem('localum', dict);
  console.log(
    'Overriden',
    c,
    'localum entries, changed',
    changed,
    'with new values?',
    !!dict,
  );
  return changed > 0;
};

localum.init = (region, lang, callback) => {
  initLocalum(region, lang, callback);
};

function initLocalum(_region, _lang, callback) {
  localized = {};
  const region =
    _region || (Config.region && Config.region.toLowerCase()) || 'en';
  // override lang with lang code to see app in language you need

  const lang =
    _lang || (Config.language && Config.language.toLowerCase()) || 'en';
  // console.log('lang', _lang);
  // console.log('region', _region);
  let tries = [Config.defaultLanguage];
  if (region && lang) tries.push(lang + '-' + region);
  if (lang) tries.push(lang);
  tries = tries.reverse();
  console.log('localization attempts', tries);
  for (let key in allLanguages) {
    for (let i = 0; i < tries.length; i++) {
      if (typeof allLanguages[key][tries[i]] === 'string') {
        localized[key] =
          allLanguages[key][tries[i]] !== '_'
            ? allLanguages[key][tries[i]]
            : '';
        break;
      }
    }
    if (localized[key] === undefined) {
      localum.__MISSING = localum.__MISSING || [];
      localum.__MISSING.push(key);
      localized[key] = key;
    }
  }

  callback && callback();
}
