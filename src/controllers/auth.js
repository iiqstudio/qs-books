import { Platform } from 'react-native';
import API from '../api';
const RNDeviceInfo = require('react-native-device-info');
import localum from '../config/localum';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Config from '../config';
import DeviceMethods from '../controllers/device';
import {
  getSubscriptions,
  initConnection,
  endConnection,
} from 'react-native-iap';
// import localum from '../config/localum';

class AuthMethods {
  async getDeviceData(forLog = false) {
    const deviceUid = await RNDeviceInfo.getUniqueId()
    const data = {
      device_id: deviceUid,
      // app_version: RNDeviceInfo.getVersion(),
      // // region: Config.region,
      // language: Config.language,
      // os: Platform.OS,
      // os_version: RNDeviceInfo.getSystemVersion() || Platform.Version,
      // deviceIdentifier: RNDeviceInfo.getDeviceId(),
      // deviceModel: RNDeviceInfo.getModel(),
      // deviceBrand: RNDeviceInfo.getBrand(),
      // deviceIsTablet: RNDeviceInfo.isTablet(),
      // deviceType: RNDeviceInfo.getDeviceType(), // Handset, Tablet, Tv, unknown
      // deviceUid: deviceUid
    };
    return forLog ? JSON.stringify(data) : data;
  }

  async getDeviceId() {
    const deviceId = await AsyncStorage.getItem('device_id');
    if (!deviceId) {
      const rand = () => Math.random().toString().slice(2, 8);
      const simem = Platform.OS === 'android' ? 'em' : 'si';
      const prefix = Platform.OS === 'android' ? 'a' : 'i';
      const id =
        // (Utils.devMode() ? simem : prefix + rand()) +
        prefix + rand() + '_' + rand() + '_' + rand() + '_' + rand();


      console.log('d7w3j4d:deviceId', id);
      AsyncStorage.setItem('device_id', id);
      return id;
    }
    return deviceId;
  }

  login() {
    const deviceData = this.getDeviceData();
    return API.login(deviceData)
      .then(result => {
        const access_token = result.token;
        console.log('d7w3j4d:access_token', access_token);
        AsyncStorage.setItem('sessionKey', access_token);

        DeviceMethods.getToken()
          .then(token => {
            console.log('d7w3j4d: getToken => ok');
            API.updateDeviceData({
              fcm_token: token,
              language: Config.language,
              os: Config.os,
            })
              .then(() => {
                console.log('d7w3j4d: setDeviceData => ok');
              })
              .catch(err => {
                console.log('d7w3j4d: setDeviceData => err', err);
              });
          })
          .catch(err => {
            console.log('d7w3j4d: getToken err', err);
          });

        return Promise.resolve(result.app_settings || {});
      })
      .catch(err => {
        console.log('d7w3j4d:login err', err);
        // Events.create('LogInFailed', {err: err});
        return Promise.reject(err);
      });
  }


  async updateCurrencyData() {
    initConnection().then(res => {
      console.log('d7w3j4d:initConnection', res);
      getSubscriptions({
        skus: ['gpt.test'],
      }).then(subscriptions => {
        const currency = subscriptions[0]['subscriptionOfferDetails'][0]['pricingPhases']['pricingPhaseList'][0]['priceCurrencyCode'];
        console.log('d7w3j4d:currency', currency);

        endConnection().finally(() => {
          console.log('d7w3j4d:connection ended');
        }
        );

        const appSettings = API.updSettings({ billingCurrency: currency }).then(
          result => {
            AsyncStorage.setItem('inapps', JSON.stringify(result['inapps']));
          },
        );
      });


    });
  }
}

export default new AuthMethods();
