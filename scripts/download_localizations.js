const fs = require('fs');
const fetch = require('node-fetch');
const FormData = require('form-data');

const f = new FormData();
f.append('key', 'd0d23f0f2b066415faedb2805c66f758');
const getter = () =>
  fetch(
    'https://script.google.com/macros/s/AKfycbx5Q7CDvWJMDsakitFwf7ZuZUh4-EFX-o9K63ZYrGCML96sVyPqa8sbJfMV3gnfkhee/exec',
    { body: f, method: 'POST' },
  );

const replacements = {};

function processWord(key, word) {
  let proc = word
    .replace(/zz__/g, '{')
    .replace(/__zz/g, '}')
    .replace(/zz_/g, '{')
    .replace(/_zz/g, '}')
    .replace(/VZ__/g, '{')
    .replace(/__VZ/g, '}')
    .replace(/vz__/g, '{')
    .replace(/__vz/g, '}')
    .replace(/VZ_/g, '{')
    .replace(/_VZ/g, '}')
    .replace(/vz_/g, '{')
    .replace(/_vz/g, '}')
    .replace(/VV_/g, '{')
    .replace(/_VV/g, '}')
    .replace(/_}/g, '}');
  proc = replacements[proc] || proc;
  return proc;
}

console.log('Downloading localizations...');
getter()
  .then(resp => {
    console.log('Finish downloading');
    console.log(resp);
    return resp.json();
  })
  .then(resp => resp.data.filter(row => row[0]))
  .then(data => {
    const langs = data[2].slice(1).map(w => w.toLowerCase());
    data.splice(0, 3);
    return { langs, data };
  })
  .then(({ langs, data }) => {
    const dict = {};
    data.forEach(row => {
      const key = row[0];
      const words = row.slice(1);
      words.forEach((word, i) => {
        if (word === '#ERROR!') {
          console.log('key: ' + key + ' word: ' + word);
        }
        let nextWord = '';
        if (i > 1) {
          const sentences = word.split(/([.?!])/);
          sentences.map(sentence => {
            let newSentence = sentence.trim().toLowerCase();
            if (
              newSentence.split(' ')[0].indexOf('VZ__val') === -1 &&
              newSentence.split(' ')[0].indexOf('vz__val') === -1
            ) {
              newSentence =
                newSentence.charAt(0).toUpperCase() + newSentence.slice(1);
            }
            if (
              newSentence === '.' ||
              newSentence === '?' ||
              newSentence === '!'
            ) {
              nextWord = nextWord.trim();
            }
            nextWord += newSentence + ' ';
          });
          nextWord = nextWord.trim();
        } else {
          nextWord = word;
        }
        const lang = langs[i];
        if (!lang) return;
        dict[key] = dict[key] || {};
        dict[key][lang] = processWord(key, nextWord);
      });
    });
    return dict;
  })
  .then(dict => {
    const res = JSON.stringify(sortObject(dict), null, 2);
    fs.writeFileSync('./src/config/localizations.json', res);
  })
  .catch(err => console.log('download FAILED: ', err));

function sortObject(obj) {
  if (!obj) return obj;
  if (obj instanceof Array) return obj;
  if (typeof obj !== 'object') return obj;
  let keys = Object.keys(obj);
  keys = keys.sort();
  let neon = {};
  for (let k of keys) neon[k] = sortObject(obj[k]);
  return neon;
}
