'use strict';

import APIWrapper from './wrapper';
import Config from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const device_id = AsyncStorage.getItem('device_id') || ''

class APIMethods extends APIWrapper {
  async login(dataPromise) {
    const data = await dataPromise;
    console.log(data)
    const resp = this.request({
      what: 'login',
      method: 'POST',
      data: { ...data },
      noauth: true,
    });

    resp.then(async resp => {
      // await AsyncStorage.setItem('accessToken', resp.access_token);
      const access_token = resp.token;
      this.currentSessionKey = access_token;
    });

    return resp;
  }

  async sendMessage(data) {
    return await this.request({
      what: 'message',
      method: 'POST',
      data: { ...data },
    });
  }


  async sendMessageRequest(data) {
    console.log('sendMessageRequest', data)
    return await this.request({
      what: 'stream_message_request',
      method: 'POST',
      data: { ...data },
    });
  }

  async getStreamedMessage(data) {
    console.log('getStreamedMessage')
    return await this.request({
      what: 'stream_message',
      method: 'POST',
      data: data,
    });
  }

  async getStreamedMessageId(data) {
    console.log('getStreamedMessageId', data)
    return await this.request({
      what: 'stream_message_id',
      method: 'POST',
      data: data,
    });
  }

  async getMessages() {
    return await this.request({
      what: 'messages',
      method: 'GET',
    });
  }

  async refreshMessage(data) {
    const resp = await this.request({
      what: 'refresh',
      method: 'POST',
      data: { ...data },
    });

    return resp;
  }

  async getLimits() {
    const r = await this.request({
      what: 'limits',
      method: 'GET',
    });
    console.log('getLimits', r);
    return r;
  }


  async updateDeviceData(data) {
    return await this.request({
      what: 'device/update',
      method: 'POST',
      data: { ...data },
      mockable: false,
    });
  }

  async event(eventData) {
    return await this.request({
      what: 'device.events',
      data: {
        events: eventData,
        device_id: device_id,
      },
      method: 'POST',
    })
  }

  async purchase(data) {
    return this.request({
      what: 'device/pro',
      method: 'POST',
      data: { ...data },
    });
  }
  async subscriptionStatus(data) {
    return this.request({
      what: 'device/pro',
      method: 'GET',
      data: { ...data },
    });
  }

  async updSettings(data) {
    return this.request({
      what: 'settings',
      method: 'POST',
      data: { ...data },
    });
  }

  async payStatus(orderId) {
    const data = orderId ? { order_id: orderId } : {};
    return this.request({
      what: 'pay/status',
      data: data, // может быть пустым, тогда выдается информация по последнему платежу
      method: 'GET',
    })
  }

  // TODO:
  // getNotifications(data) {
  //   return this.request({
  //     what: 'user/notification',
  //     method: 'GET',
  //     data: {...data},
  //     mockable: true,
  //   });
  // }

  // sendNotifyToken(data) {
  //   return this.request({
  //     what: 'device/data',
  //     method: 'POST',
  //     data: {...data},
  //     mockable: false,
  //   });
  // }
  // setUser(data) {
  //   return this.request({
  //     what: 'user',
  //     method: 'POST',
  //     data: {...data},
  //     mockable: true,
  //   });
  // }
  // getUser(data) {
  //   return this.request({
  //     what: 'user',
  //     method: 'GET',
  //     // data: {...data},
  //     // mockable: true,
  //   });
  // }

  // event(eventData) {
  //   let deviceId = this.authProcessor.getDeviceId();

  //   if (!deviceId) {
  //     return Promise.reject('No deviceId');
  //   }
  //   return this.request({
  //     what: 'device.events',
  //     host: Config.eventAPI || Config.API,
  //     data: {
  //       events: [eventData],
  //       device_id: deviceId,
  //     },
  //     logBodyTrim: true,
  //     method: 'POST',
  //   });
  // }

  // deviceFcm(token) {
  //     return this.request({
  //         what: 'app/fcm/',
  //         method: 'POST',
  //         data: {
  //             device_id: this.authProcessor.getDeviceId(),
  //             fcm_token: token || ''
  //         }
  //     })
  // }
}

const API = new APIMethods({
  method: 'POST',
  data: {},
  processParams: (p, defp) => {
    if (p.headers === '-') {
      p.headers = {};
    } else {
      if (!p.headers || Object.keys(p.headers).length === 0) {
        p.headers = {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        };
      }
    }
    p.what = (p.host !== undefined ? p.host : Config.API) + p.what;
    if (p.headers) {
      p.headers = { ...p.headers };
    }
    return p;
  },
  preprocessResponse: resp => {
    //API.authProcessor.serverReplied();
    return resp.text();
  },
  processResponse: function (rawResp) {
    try {
      const resp = JSON.parse(rawResp);
      // // log(this.logResponseEmpty ? '<MASKED>' : (this.logResponseTrim ? rawResp.substr(0, 128) : resp))
      return resp;
    } catch (e) {
      // log(rawResp);
      throw new Error('MALFORMED API REPLY');
    }
  },
  success: null,
  fail: null,
  complete: null,
  silent: false,
  jsonData: true,
  timeout: 0,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  context: null,
});

export default API;
