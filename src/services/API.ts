import { Config } from '../config/Config';
import { StorageComponent } from '../utils/StorageComponent';

const defaultHeaders = {
  Accept: 'application/json',
  ['Content-Type']: 'application/json',
};

export const useForm = async (
  url: string,
  opts?: any,
  event: boolean = false,
) => {
  const token = await StorageComponent.get('sessionKey');
  // const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkaWQiOiJzdHJpbmciLCJpYXQiOjE3MjQ4NDE3MzN9.c2qUFdEI9ZFkt3FZnvbD46KIldHuzwUBG3X1d2mEVLY';

  const headers: any = {
    ...defaultHeaders,
    ...(token && !opts.noAuth && {Authorization: `Bearer ${token}`}),
  };
  let data = opts.data;
  let body;
  let what = url;
  if (opts.method !== 'GET') {
    if (opts.jsonData) {
      body = JSON.stringify(data);
    } else {
      body = JSON.stringify(data);
    }
  } else if (data) {
    if (typeof data !== 'object') {
      throw new Error('GET data may be only object');
    }
    body = '';
    for (let k in data) {
      if (typeof data[k] === 'object' && data[k] !== null) {
        throw new Error('GET data values may not be objects');
      }
      body += k + '=' + encodeURIComponent(data[k] + '') + '&';
    }
    if (body) {
      what = what + (url.indexOf('?') >= 0 ? '&' : '?') + body;
    }
    body = undefined;
  }
  opts.body = body;
  delete opts.data;
  let response = await fetch(
    Config.API + what,
    {
      body,
      method: opts.method,
      headers,
    },
  );
  return response.json();
};
