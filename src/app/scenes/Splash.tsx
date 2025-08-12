import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import { Image, View } from 'react-native';
import AuthMethods from '../../controllers/auth';

function SplashScreen({ navigation }) {
  const auth = async () => {
    try {
      const resp = await AuthMethods.login();
      console.log('d7w3j4d:login resp', resp);
    } catch (error) {
      console.log('ERR', error);
    }
  };
  useEffect(() => {
    auth();
    setTimeout(() => {
      let initScreen = 'Onboarding';

      AsyncStorage.getItem('alreadyLaunched').then(value => {
        console.log('alreadyLaunched', value);
        if (value == null) {
          AsyncStorage.setItem('alreadyLaunched', 'true'); // No need to wait for `setItem` to finish, although you might want to handle errors
          initScreen = 'Onboarding';
        } else {
          // initScreen = 'Home';
          initScreen = 'Paywall';
        }

        console.log('initScreen', initScreen);
        navigation.reset({
          index: 0,
          routes: [{ name: initScreen }],
        });
      });
    }, 1000);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../graphics/png/splash_back.png')}
        style={styles.logo}
      />
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#7e8573',
    backgroundColor: 'red',
  },
  logo: {
    width: '100%',
    height: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
};

export default SplashScreen;
