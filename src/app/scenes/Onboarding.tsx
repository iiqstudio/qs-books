import React from 'react';
import { StyleSheet } from 'react-native';

import Swiper from 'react-native-swiper';

import { useNavigation } from '@react-navigation/native';
import {
  ImageBackground,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import normalize from 'react-native-normalize';
import localum from '../../config/localum';

const OnboardingScreen = () => {
  const navigation = useNavigation();
  const swiperRef = React.useRef(null);

  return (
    <Swiper
      ref={swiperRef}
      activeDotColor="#fff"
      loop={false}
      paginationStyle={{ bottom: 130 }}>
      {[
        localum().SliderText1,
        localum().SliderText2,
        localum().SliderText3,
        localum().SliderText4,
      ].map((item, index) => (
        <View key={index} style={{ width: '100%', height: '100%', flex: 1 }}>
          <StatusBar animated={true} backgroundColor="#7e8573" />
          <ImageBackground
            source={require('../../graphics/png/splash_back.png')}
            style={{
              width: '100%',
              height: '100%',
              flex: 1,
            }}
            resizeMode="cover">
            <View
              style={{
                padding: normalize(20),
                flex: 1,
                width: '100%',
                backgroundColor: 'rgba(0,0,0,0.6)',
              }}>
              <View style={styles.descriptionContainer}>
                {index === 3 && (
                  <View style={styles.content}>
                    <Text style={styles.title}>
                      {localum().SliderTitle}
                    </Text>
                    <Text style={styles.text}>
                      {localum().GetFullAccess}
                    </Text>
                  </View>
                )}
                <Text style={styles.title}>{item?.title}</Text>
                <Text style={styles.description}>{item}</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  if (index === 3) {
                    navigation.reset({
                      index: 0,
                      routes: [{ name: 'Paywall' }],
                    });
                  } else {
                    swiperRef.current.scrollBy(1);
                  }
                }}
                style={{
                  width: '100%',
                  height: 50,
                  backgroundColor: '#fff',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 20,
                  marginBottom: normalize(30),
                }}>
                <Text
                  style={{
                    color: '#2196F3',
                    fontSize: normalize(16),
                  }}>
                  {localum().Continue}
                </Text>
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>
      ))}
    </Swiper>
  );
};



export default OnboardingScreen;

const styles = StyleSheet.create({
  wrapper: {
    // Your styles bro
  },
  descriptionContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  description: {
    fontSize: normalize(18),
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
    textAlign: 'center',
  },
  content: {

  },
  title: {
    lineHeight: 31,
    fontSize: normalize(34),
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  text: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '400',
    color: '#fff',
    textAlign: 'center',
  }
});
