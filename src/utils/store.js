'use strict';

import AsyncStorage from '@react-native-async-storage/async-storage';

const ReactNative = require('react-native');
const commonUtils = ReactNative.NativeModules.RnCommonUtils;

/**
 * This a RAM syncronous storage, which serializes and saves all data to a persistent one.
 * At app startup, data is asynchronously restored from disk. Usage:
 *
 * Example: storage
 * Creating storage sections, should only be run at startup
 * Storages.register('store1')
 * Storages.register('store1')
 * Storages.init('')
 *
 * Storages.store1().set('key1', {x:1})
 * Storages.store1().get('key1') results in {x:1}
 *
 * You can subscribe to store updates with:
 * Storages.addListener('store1', 'key1', (key, value) => { handler code })
 *
 * Don't forget to unlisten on component unmount to prevent memory leaks
 * willUnmount() {
 *   Storages.removeListener('store1', 'key1')
 * }
 */

const Storages = Object.create(null);
Storages.init = prefix => new Promise(ok => init(prefix, ok));
Storages.wipe = prefix => wipeAll(prefix);
Storages.register = name => {
  if (initialized) return;
  if (models[name]) return;
  models[name] = null;
};
/**
 * Check if storages loaded from disk at startup, before this any use of Storages results in error
 * @returns {boolean}
 */
Storages.ready = () => initialized;

/**
 * Special synchronous storage, small space, but data is available immediately after app launch
 */
Storages.sync = () => syncStorage;
let timeProvider = () => new Date();
Storages.setTimeProvider = f => {
  timeProvider = f;
};

/**
 * Listeners
 */
let listeners = [];

Storages.addListener = (store, key, callback) => {
  listeners.push({
    store,
    key,
    callback,
  });
};

Storages.removeListener = (store, key) => {
  listeners = listeners.filter(l => {
    if (l.store === store && l.key === key) {
      return false;
    }
    return true;
  });
};

// module.exports = Storages

class Store {
  constructor(name) {
    if (!models.hasOwnProperty(name)) throw new Error('Unknown Store: ' + name);
    this.name = name;
  }
  get(key, def = null) {
    const saved = models[this.name][key];
    if (!saved || typeof saved !== 'object' || saved.v === undefined)
      return def;
    else return saved.v;
  }
  set(key, value, immediate = false) {
    models[this.name][key] = {
      v: value,
      t: timeProvider().getTime(),
    };
    updatedModels[this.name] = true;
    clearTimeout(syncTimeout);
    if (immediate) sync(key, value);
    else syncTimeout = setTimeout(() => sync(key, value), syncDebounceTime);
  }
  dump() {
    return models[this.name];
  }
  clear() {
    models[this.name] = Object.create(null);
    updatedModels[this.name] = true;
    sync('clear', 'clear');
  }
}

function init(keyPrefix, callback) {
  persistentKeyPrefix = keyPrefix;
  let count = Object.keys(models).length;
  const parse = (name, result) => {
    let value;
    if (!result) value = Object.create(null);
    else
      try {
        /**
         * @type {{data:Object}}
         */
        const wrapper = fromjson(result);
        value = wrapper.data;
      } catch (_) {
        value = Object.create(null);
      }
    if (!value || typeof value !== 'object') value = Object.create(null);
    models[name] = value;
    const storage = new Store(name);
    Storages[name] = () => storage;
    count--;
    if (count === 0) {
      initialized = true;
      callback && callback();
    }
  };
  let exist;
  for (let name in models) {
    if (models.hasOwnProperty(name)) {
      AsyncStorage.getItem(getKey(name))
        .then(result => parse(name, result))
        .catch(err => parse(name, null));
      updatedModels[name] = false;
    }
    exist = true;
  }
  if (!exist) {
    initialized = true;
    callback && callback();
  }
}

function wipeAll(prefixKey) {
  for (let name in models) {
    if (models.hasOwnProperty(name)) {
      AsyncStorage.removeItem(getKey(name, prefixKey));
    }
  }
}

let syncDisabled = false;
Storages.disableSync = () => {
  syncDisabled = true;
};

let initialized = false;
const syncDebounceTime = 333;
let syncTimeout = null;
const updatedModels = Object.create(null);
function sync(key, value) {
  if (syncDisabled) return;
  for (let name in models)
    if (updatedModels[name]) {
      updatedModels[name] = false;
      // log('Updating Store ' + name);
      AsyncStorage.setItem(
        getKey(name),
        tojson({
          data: models[name],
        }),
        () => {
          listeners.map(l => {
            if (l.store === name) {
              l.callback(key, value);
            }
          });
        },
      );
    }
}
let persistentKeyPrefix = null;
function getKey(name, prefixKey = null) {
  return (prefixKey || persistentKeyPrefix) + name;
}

const models = {};

class SyncStore {
  constructor() {
    const empty = Object.create(null);
    if (!commonUtils) this._store = empty;
    try {
      this._store = JSON.parse(commonUtils.syncStorageSerial);
      if (!this._store || typeof this._store !== 'object') this._store = empty;
    } catch (e) {
      this._store = empty;
    }
    this._syncTimeout = null;
  }
  get(key, def = null) {
    const saved = this._store[key];
    if (!saved || typeof saved !== 'object' || saved.v === undefined)
      return def;
    else return saved.v;
  }
  set(key, value, immediate = false) {
    this._store[key] = {
      v: value,
      t: timeProvider().getTime(),
    };
    clearTimeout(this._syncTimeout);
    if (immediate) this._sync();
    else this._syncTimeout = setTimeout(() => this._sync(), syncDebounceTime);
  }
  dump() {
    return this._store;
  }
  clear() {
    this._store = Object.create(null);
    this._sync();
  }
  isPersistent() {
    return !!commonUtils;
  }
  _sync() {
    commonUtils.setSyncStorageSerial(JSON.stringify(this._store));
  }
}

const syncStorage = new SyncStore();

///

/**
 * JSON.parse wrapper
 * @param s
 * @returns {any}
 */
function fromjson(s) {
  try {
    return JSON.parse(s);
  } catch (_) {
    throw new Error('Could not parse json');
  }
}

/**
 * JSON.stringify wrapper
 * @param obj
 * @param pad
 * @returns {string}
 */
function tojson(obj, pad = undefined) {
  try {
    return JSON.stringify(obj, null, pad);
  } catch (_) {
    throw new Error('Could not create json');
  }
}

const nop = () => {};

const log = m => {
  // // log('m=> ', m)
};
///

class StoreContainer {
  static Storages = Storages;
}

export default StoreContainer;
