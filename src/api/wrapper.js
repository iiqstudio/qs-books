'use strict';

import Remote from './Remote';
import Config from '../config';
import { Utils } from '../utils';
import Mock from './mock';

class APIWrapper extends Remote {
  timeout = 7000;
  currentSessionKey = null;

  getSessionKey() {
    return this.currentSessionKey;
  }

  request(params, attempt = 0) {
    if (Config.enableMock && params.mockable && Utils.devMode()) {
      if (Mock[params.what]) {
        let realparams = { ...this._defaultParams, ...params };
        return this.resolveLater(
          typeof params.mock === 'number' ? params.mock : 1000,
          new Promise(ok => {
            ok(
              realparams.processResponse(
                JSON.stringify(Mock[params.what](params.data)),
              ),
            );
          }),
        );
      } else {
        // const error = new Error(`can not mock ${params.what}`);
        // Utils.error(error);
        return Promise.reject(error);
      }
    }

    if (!params.noauth) {
      params.headers = { ...(params.headers || {}) };
      const sessionKey = this.getSessionKey();
      if (sessionKey) {
        params.headers.Authorization = 'Bearer ' + sessionKey;
        params.headers.Accept = 'application/json';
        params.headers['Content-Type'] = 'application/json';
      } else {
        if (attempt > 50) {
          return Promise.reject('no token api error');
        }
        return this.sleep(100).then(() => this.request(params, attempt + 1));
      }
    }
    return super.request(params).catch(e => {
      return Promise.reject(e);
    });
  }
  sleep(time) {
    return new Promise(resolve => setTimeout(resolve, time));
  }
  resolveLater(t, ...args) {
    return new Promise(ok => setTimeout(() => ok(...args), t));
  }
}

export default APIWrapper;
