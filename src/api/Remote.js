'use strict';

// import logging from '../controllers/logging';

const nop = () => { };
const idf = x => x;

/**
 * Simple custom fetch with uploadProgress callback implemented
 */
const uploadFetch = (url, { headers, body, method, uploadProgress }) => {
  return new Promise(function (resolve, reject) {
    const xhr = new XMLHttpRequest();
    xhr.onload = function () {
      const options = {
        status: xhr.status,
        statusText: xhr.statusText,
        headers: new Headers(),
        url: xhr.responseURL || url,
      };
      resolve(new Response(xhr.response || xhr.responseText, options));
    };
    xhr.upload.onprogress = uploadProgress;
    xhr.onerror = () => reject(new TypeError('Network request failed'));
    xhr.ontimeout = () => reject(new TypeError('Network request failed'));
    xhr.open(method, url, true);
    for (let header in headers) xhr.setRequestHeader(header, headers[header]);
    xhr.send(body);
  });
};

/**
 * Fetch wrapper
 * Supports processParams, preprocessResponse, processResponse handlers and timeout param
 * Should be used for communicating with backend instead of bare fetch
 */
class Remote {
  /**
   * @typedef {{}} queryParams
   * @property {string} what
   * @property {string} [method]
   * @property {{}} [data]
   * @property {Function} [processParams]
   * @property {Function} [preprocessResponse]
   * @property {Function} [processResponse]
   * @property {Function} [success]
   * @property {Function|Object} [fail]
   * @property {Function} [complete]
   * @property {bool} [silent]
   * @property {bool} [jsonData]
   * @property {number} [timeout]
   * @property {Object} [headers]
   * @property {Object} [context]
   */

  /**
   * @param {queryParams} params
   */
  constructor(params) {
    this._defaultParams = params;
    this._remoteDisabled = false;
  }
  /**
   * @param {queryParams} qparams
   */
  request(qparams) {
    if (qparams.disableRemote) {
      this._remoteDisabled = true;
      return new Promise(nop);
    }
    if (this._remoteDisabled) return new Promise(nop);
    let params = { ...this._defaultParams, ...qparams };
    params = params.processParams(params, this._defaultParams);
    let data = params.data;
    let body = undefined;
    let what = params.what;
    if (params.method !== 'GET') {
      if (params.jsonData) body = JSON.stringify(data);
      else body = data;
    } else if (data) {
      if (typeof data !== 'object')
        throw new Error('GET data may be only object');
      body = '';
      for (let k in data) {
        if (typeof data[k] === 'object' && data[k] !== null)
          throw new Error('GET data values may not be objects');
        body += k + '=' + encodeURIComponent(data[k] + '') + '&';
      }
      if (body)
        what = what + (params.what.indexOf('?') >= 0 ? '&' : '?') + body;
      body = undefined;
    }
    // log(
    //   'remote request:',
    //   what,
    //   params.method,
    //   params.logBodyEmpty
    //     ? '<MASKED>'
    //     : params.logBodyTrim
    //     ? body.substr(0, 128)
    //     : body,
    //   //params.headers
    // );
    let q = this.wfetch(what, {
      method: params.method,
      headers: params.headers,
      body: body,
      uploadProgress: params.uploadProgress,
    })
      .then(resp => {
        if (this._remoteDisabled) return new Promise(nop);
        if (
          !params.noOkCheck &&
          !resp.ok &&
          !(resp.status && resp.status === 200)
        ) {
          throw new Error('Request ' + params.what + ' status ' + resp.status);
        }
        return resp;
      })
      .then(params.preprocessResponse)
      .then(resp => {
        // TODO log somwhow:
        // console.log('resp', resp);
        // logging.debugLog(resp);
        // log('remote response:', params.what);
        return params.processResponse(resp);
      });
    if (params.success)
      q = q.then(
        params.context ? params.success.bind(params.context) : params.success,
      );
    if (params.fail)
      q = q.catch(
        params.context ? params.fail.bind(params.context) : params.fail,
      );
    if (params.complete) {
      q = q
        .catch(idf)
        .then(
          params.context
            ? params.complete.bind(params.context)
            : params.complete,
        );
    }
    if (params.silent) q = q.catch(nop);
    return q;
  }
  wfetch(url, data) {
    const q = this.fetch(url, data);
    return q;
  }

  // fetchWithTimeout(url, options, timeout = 7000) {
  //   return Promise.race([
  //     fetch(url, options),
  //     new Promise((_, reject) =>
  //       setTimeout(() => reject(new Error('Request timed out')), timeout)
  //     )
  //   ]);
  // }

  fetch(url, options) {
    if (!options.uploadProgress) {
      // return fetchWithTimeout(url, options);
      return fetch(url, { ...options, timeout: 7000 });
    }
    else {
      // log('uploadProgress : using uploadFetch');
      return uploadFetch(url, options);
    }
  }



  disableRequests() {
    this._remoteDisabled = true;
  }
}

module.exports = Remote;
