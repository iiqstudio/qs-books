import React, { useContext, useEffect, useState } from 'react';
import {
  I18nManager,
  StyleSheet,
  View,
} from 'react-native';
import normalize from 'react-native-normalize';
import { withIAPContext } from 'react-native-iap';
import StackNavigator from './app/navigation/StackNavigation';
import { AppContext, AppProvider } from './app/context/AppProvider';
import { ReaderProvider } from '@epubjs-react-native/core';
import Toast from 'react-native-toast-message';
import RNBootSplash from "react-native-bootsplash";
import SplashScreen from './app/components/screens.tsx/SplashNativeScreen';
import DeviceInfo from 'react-native-device-info';
import * as RNLocalize from 'react-native-localize';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [deviceInfo, setDeviceInfo] = useState({});
  console.log('deviceInfo', deviceInfo)

  useEffect(() => {
    const locales = RNLocalize.getLocales();
    const currentLanguage = locales.length > 0 ? locales[0].languageTag : 'en';

    const getDeviceInfo = async () => {
      const info = {
        device_id: await DeviceInfo.getUniqueId(),
        src: 'mobile',
        os: DeviceInfo.getSystemName(),
        os_version: DeviceInfo.getSystemVersion(),
        language: currentLanguage,
        appLang: currentLanguage,
        appName: DeviceInfo.getApplicationName(),
        app_version: DeviceInfo.getVersion(),
        appBundleId: DeviceInfo.getBundleId(),
        deviceBrand: DeviceInfo.getBrand(),
        deviceType: DeviceInfo.getDeviceType(),
        deviceModel: DeviceInfo.getModel(),
        deviceIdentifier: await DeviceInfo.getUniqueId(),
        deviceName: await DeviceInfo.getDeviceName(),
        billingCurrency: 'USD',
      };
      setDeviceInfo(info);
    };

    getDeviceInfo();

    const init = async () => {
      await new Promise(resolve => setTimeout(resolve, 2000));

      RNBootSplash.hide({ fade: true });
      setIsLoading(false);
    };

    init();
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <AppProvider>
      <ReaderProvider>
        <View style={styles.navWrapper}>
          <StackNavigator deviceInfo={deviceInfo} />
          <Toast />
        </View>
      </ReaderProvider>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  navWrapper: {
    flex: 1,
    backgroundColor: '#000'
  },
  chip: {
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: '#E5F1FD',
    color: '#40629C',
    borderRadius: 20,
    padding: 5,
  },

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  scrollView: {
    paddingHorizontal: 10,
  },

  block: {
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 20,

    backgroundColor: 'white',
    margin: normalize(4),

    marginTop: normalize(20),
    padding: normalize(4),
  },

  paragraph: {
    fontSize: normalize(19),
    color: 'black',
    fontFamily: 'Times New Roman',
  },

  paragraphSubtitle: {
    fontSize: normalize(14),
    fontWeight: 'bold',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 10,
    color: 'black',
  },

  title: {
    color: '#969696',
    fontSize: normalize(14),
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontFamily: 'Inter',
    marginBottom: normalize(10),
  },
  subtitle: {
    fontSize: normalize(14),
    color: 'black',
    fontFamily: 'Inter',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  searchInput: {
    flex: 1,
    color: '#0A0A0A',
    borderRadius: 18,
    marginRight: 10,
    paddingHorizontal: normalize(20),
    backgroundColor: '#f7f7f7',
    height: '100%'
  },

  date: {
    color: 'white',
    fontSize: 18,

    textAlign: 'center',
  },
  bigTitle: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
});


export default withIAPContext(App);


// useEffect(() => {
//   messaging().setBackgroundMessageHandler(async remoteMessage => {
//     const onNotificationOpenedApp = messaging().onNotificationOpenedApp(
//       remoteMessage => {
//         console.log('d7w3j4d:Message handled in the app!', remoteMessage);
//       },
//     );
//     return () => {
//       onNotificationOpenedApp();
//     };
//   });
// }, []);


// const deviceLanguage = RNLocalize.getLocales()[0]?.languageCode;