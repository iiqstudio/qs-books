import * as RNLocalize from 'react-native-localize';
import { Platform } from 'react-native';
const origTopicsData = require('../data/full_topics_data.json');
const topicsLocals = require('../data/topics_localized.json');
const titlesRu = require('../data/titles_ru.json');
const titlesEn = require('../data/titles_en.json');
const tagTitles = [
  {
    'ru': 'Аборт',
    'en': 'Abortion'
  },
  {
    'ru': 'Абсолюты',
    'en': 'Absolutes'
  },
  {
    'ru': 'Насилие',
    'en': 'Abuse'
  },
  {
    'ru': 'Принятие',
    'en': 'Acceptance'
  },

  {
    'ru': 'Прелюбодеяние',
    'en': 'Adultery'
  },
  {
    'ru': 'СПИД',
    'en': 'AIDS'
  },

  {
    'ru': 'Алкоголь',
    'en': 'Alcohol'
  },

  {
    'ru': 'Ангелы',
    'en': 'Angels'

  },
  {
    'ru': 'Гнев',
    'en': 'Anger'
  },

  {
    'ru': 'Антихрист',
    'en': 'Antichrist'
  },

  {
    'ru': 'Тревога',
    'en': 'Anxiety'
  },
  {
    'ru': 'Апологетика',
    'en': 'Apologetics'
  },
  {
    'ru': 'Внешность',
    'en': 'Appearance'
  },
  {
    'ru': 'Аргументы',
    'en': 'Arguments'
  },
  {
    'ru': 'Стыд',
    'en': 'Ashamed'
  },
  {
    'ru': 'Уверенность',
    'en': 'Assurance'
  },
  {
    'ru': 'Астрология',
    'en': 'Astrology'
  },

  {
    'ru': 'Плохой язык',
    'en': 'Bad Language'
  },
  {
    'ru': 'Крещение',
    'en': 'Baptism'
  },
  {
    'ru': 'Красота',
    'en': 'Beauty'
  },
  {
    'ru': 'Вера',
    'en': 'Belief/Believe'
  }
]

function getLocales() {
  // return 'ru'
  let locale = RNLocalize.getLocales() || null;
  if (locale && locale instanceof Array) {
    locale = (locale[0] && locale[0].languageTag) || null;
  }
  if (locale) {
    return locale.split('-')[0].split('_')[0] || null;
  }
  return null;
}

function cleanString(str) {
  // Replace spaces, colons, and commas with underscores
  str = str.replace(/[\s,:\/ -]/g, '_');

  // Remove all characters that are not letters or underscores
  str = str.replace(/[^a-zA-Z_]/g, '');

  // remove 2 or more underscores:
  str = str.replace(/_{2,}/g, '_');
  return str;
}


function getTopics(lang) {

  origTopicsData.forEach(topic => {

    // replace spaces with underscores, remove apostrophes and commas:
    const key = cleanString(topic.title);
    try {

      topic.localizedTitle = topicsLocals[key][lang]
      // console.log('topic', topic)
      // console.log('key', key)
    }
    catch (e) {
      console.log('error', e)
      console.log('topic', topic)
      console.log('key', key)

    }

  });
  return origTopicsData;
}


function getTagTitles(lang) {
  const result = []
  tagTitles.forEach(tag => {
    // replace spaces with underscores, remove apostrophes and commas:

    try {
      // tag.localizedTitle = topicsLocals[key][lang]
      result.push(tag[lang])
    }
    catch (e) {
      console.log('error', e)
      console.log('tag', tag)
      console.log('key', key)

    }
  });
  return result;
}

const language = getLocales();
export default {
  API: 'https://holy.qstudio.org/api/v1/',
  enableMock: false,
  serverRetryDelay: 750,
  //? user settings
  //   region: Localize.getCountry() || null,
  //   language: getLocales(),
  //? app settings
  usernameMinLength: 2,
  language: language,
  //region: Localize.getCountry() || null,
  os: Platform.OS,
  topicsData: getTopics(language),
  titles: language === 'ru' ? titlesRu : titlesEn,
  tagTitles: getTagTitles(language),
};
