import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import normalize from 'react-native-normalize';
import localum from '../../config/localum';
import ShoppingController, { ProductInfo } from '../../controllers/purchases';

import CloseSvg from '../../graphics/svg/close.svg';

const PaywallScreen = props => {
  const navigation = useNavigation();
  const swiperRef = React.useRef(null);
  const texts = [
    localum().PaywallItem1,
    localum().PaywallItem2,
    localum().PaywallItem3,
    localum().PaywallItem4,
  ];

  const navigateToNext = () => {
    setTimeout(() => {
      let initScreen = 'Home';

      AsyncStorage.getItem('navToMainScreen').then(value => {
        console.log('navToMainScreen', value);
        if (value === null) {
          AsyncStorage.setItem('navToMainScreen', 'true'); // No need to wait for `setItem` to finish, although you might want to handle errors
          initScreen = 'Chat';
        } else {
          initScreen = 'Home';
        }

        navigation.reset({
          index: 0,
          routes: [{ name: initScreen }],
        });
      });
    }, 200);
  };

  const handlePurchaseSuccess = currentSubscription => {
    console.log('handlePurchaseSuccess!');
    console.log('d7w3j4d: currentSubscription', currentSubscription);
    setLoading(false);

    navigateToNext();

    // navigation.reset({
    //   index: 0,
    //   routes: [{name: 'Home'}],
    // });
  };

  const handlePurchaseError = (error: string) => {
    console.log('d7w3j4d:handlePurchaseError', error);
    setLoading(false);
    // Alert.alert(localum().InternetError);
  };

  const [productInfo, setProductInfo] = useState<ProductInfo>({});
  const [loading, setLoading] = useState(false);

  const handleBuyClick = (productId: string, type: string) => {
    try {
      if (!loading) {
        setLoading(true);
        setProductInfo({ productId, type });
      }
    } catch (e) {
      console.log('d7w3j4d:handleBuyClick', e);
      setLoading(false);
    }
    // после перевода статуса загрузки в тру нужно будет отключить возможность нажимать на кнопки и не давать закрывать экран, чтобы ничего не сломалось у юзера
    // также вместо текста на кнопке стоит поставить ActivityIndicator для отображения процесса запуска покупки.
  };

  return (
    <View style={{ width: '100%', height: '100%', flex: 1 }}>
      <StatusBar animated={true} backgroundColor="#7e8573" />
      {/* <ImageBackground
        source={require('../../graphics/png/splash_back.png')}
        style={{
          width: '100%',
          height: '100%',
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
        resizeMode="cover">
        <TouchableOpacity
          onPress={() => {
            navigateToNext();
          }}
          style={{
            position: 'absolute',
            top: normalize(20),
            right: normalize(20),
            width: normalize(40),
            height: normalize(40),
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 100,
          }}>
          <CloseSvg width={normalize(20)} height={normalize(20)} />
        </TouchableOpacity>
        <View
          style={{
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: normalize(20),
            flex: 1,
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
          }}>
          <Text
            style={{
              fontSize: normalize(34),
              fontWeight: 'bold',
              color: '#fff',
              marginBottom: 35,
              textAlign: 'center',
            }}>
            {localum().PaywallTitle}
          </Text>
          {texts.map((text, index) => {
            return (
              <Text
                key={index}
                style={{
                  fontSize: normalize(18),
                  color: '#fff',
                  marginBottom: 5,
                  textAlign: 'center',
                }}>
                {text}
              </Text>
            );
          })}
        </View>

        <View
          style={{
            padding: normalize(20),
            backgroundColor: 'rgba(0,0,0,0.6)',
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: 'column',
          }}>
          {/* <Text
            style={{
              fontSize: normalize(18),
              color: '#fff',
              marginBottom: 5,
              textAlign: 'center',
            }}>
            {localum().PaywallPriceText}
          </Text> */}
      <TouchableOpacity
        onPress={() => {
          handlePurchaseSuccess('test');

          // TODO add real product id:
          // handleBuyClick('gpt.test', 'subscription');
        }}
        // onPress={() => {
        //   props.navigation.reset({
        //     index: 0,
        //     routes: [{name: 'Home'}],
        //   });
        //   // props.swiperRef.current.scrollBy(1);
        // }}
        style={{
          width: '100%',
          height: 50,
          backgroundColor: '#fff',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 20,
          marginBottom: normalize(30),
          paddingHorizontal: normalize(10),
        }}>
        <Text
          style={{
            color: '#2196F3',
            fontSize: normalize(16),
          }}>
          {loading ? 'LOADING' : localum().PaywallButton}
        </Text>
      </TouchableOpacity>
      <Text
        style={{
          fontSize: normalize(12),
          color: '#fff',
          marginBottom: 5,
          textAlign: 'center',
        }}>
        {localum().PaywallTerms}
      </Text>
      <Text
        style={{
          fontSize: normalize(10),
          color: '#fff',
          marginBottom: 5,
          textAlign: 'center',
        }}>
        {localum().PaywallTerms2}
      </Text>
    </View>
      </ImageBackground > * /}
< ShoppingController
  onPurchaseSuccess={handlePurchaseSuccess}
  onPurchaseError={handlePurchaseError}
  productInfo={productInfo}
  start={loading}
/>
    </View >
  );
};

const styles = StyleSheet.create({
  splashSlide: {},
  textBlock: {},
  title: {},
  text: {},
  othersText: {},
  button: {},
  splashButtonText: {},
});
export default PaywallScreen;
