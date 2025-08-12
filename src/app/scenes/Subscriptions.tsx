import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PurchaseError, requestSubscription, useIAP } from 'react-native-iap';
import normalize from 'react-native-normalize';
import localum from '../../config/localum';

import CloseSvg from '../../graphics/svg/close.svg';

const constants = {
  subscriptionSkus: ['holy_app_test_v1'],
  //   amazonBaseSku: 'com.example.subs',
};
const contentContainerStyle = {
  flex: 1,
};
const errorLog = console.log;
const isAmazon = false;
const isIos = false;
const isPlay = true;

const texts = [
  localum().PaywallItem1,
  localum().PaywallItem2,
  localum().PaywallItem3,
  localum().PaywallItem4,
];

const Row = ({ fields, isLast, children }) => {
  return (
    <View style={styles.container}>
      {fields &&
        fields.map(({ label, value }) => (
          <Text key={label}>
            {label}: {value}
          </Text>
        ))}
      {children}
      {!isLast && <View style={styles.separator} />}
    </View>
  );
};

export const Subscriptions = () => {
  const {
    connected,
    subscriptions,
    getSubscriptions,
    currentPurchase,
    finishTransaction,
    getAvailablePurchases,
  } = useIAP();

  const navigation = useNavigation();
  const [ownedSubscriptions, setOwnedSubscriptions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGetSubscriptions = async () => {
    try {
      // console.log('getSubscriptions', constants.subscriptionSkus);
      const subs = await getSubscriptions({
        skus: constants.subscriptionSkus,
      });
      alert(
        'getSubscriptions\n\nRequest:\n' +
        JSON.stringify({
          skus: constants.subscriptionSkus,
        }) +
        '\n\nResponse:\n' +
        JSON.stringify(subs),
      );
      console.log('subs', subs);
    } catch (error) {
      errorLog({ message: 'handleGetSubscriptions', error });
    }
  };

  const handleBuySubscription = async (
    productId: string,
    offerToken?: string,
  ) => {
    if (isPlay && !offerToken) {
      console.warn(
        `There are no subscription Offers for selected product (Only requiered for Google Play purchases): ${productId}`,
      );
    }
    try {
      await requestSubscription({
        sku: productId,
        ...(offerToken && {
          subscriptionOffers: [{ sku: productId, offerToken }],
        }),
      });
    } catch (error) {
      if (error instanceof PurchaseError) {
        errorLog({ message: `[${error.code}]: ${error.message}`, error });
      } else {
        errorLog({ message: 'handleBuySubscription', error });
      }
    }
  };

  useEffect(() => {
    const checkCurrentPurchase = async () => {
      try {
        if (currentPurchase?.productId) {
          await finishTransaction({
            purchase: currentPurchase,
            isConsumable: true,
          });

          setOwnedSubscriptions(prev => [...prev, currentPurchase?.productId]);
          navigateToNext();
        }
      } catch (error) {
        if (error instanceof PurchaseError) {
          errorLog({ message: `[${error.code}]: ${error.message}`, error });
        } else {
          errorLog({ message: 'handleBuyProduct', error });
        }
      }
    };

    checkCurrentPurchase();
  }, [currentPurchase, finishTransaction]);

  useEffect(() => {
    handleGetSubscriptions();
  }, []);

  const getButtonTitle = offer => {
    const priceData = offer.pricingPhases.pricingPhaseList[0];

    const period =
      {
        P1W: localum().Week || 'Week',
        P1M: localum().Month || 'Month',
        P3M: localum().ThreeMonths || 'Three Months',
        P6M: localum().SixMonths || 'Six Months',
        P1Y: localum().Year || 'Year',
      }[priceData.billingPeriod] || priceData.billingPeriod;

    return `${priceData.formattedPrice} / ${period}`;
  };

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
        // debug:
        // initScreen = 'Chat';
        navigation.reset({
          index: 0,
          routes: [{ name: initScreen }],
        });
      });
    }, 200);
  };

  return (
    <ScrollView contentContainerStyle={contentContainerStyle}>
      <View key={'key_'} style={{ width: '100%', height: '100%', flex: 1 }}>
        <StatusBar animated={true} backgroundColor="#7e8573" />
        <ImageBackground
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
          <SafeAreaView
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
          </SafeAreaView>

          <View
            style={{
              padding: normalize(20),
              backgroundColor: 'rgba(0,0,0,0.6)',
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'column',
            }}>
            {subscriptions.map((subscription, index) => {
              const owned = ownedSubscriptions.find(pId => {
                return isAmazon
                  ? pId === constants.amazonBaseSku
                  : pId === subscription.productId;
              });
              return (
                <Row
                  key={subscription.productId}
                  isLast={subscriptions.length - 1 === index}>
                  {!owned &&
                    isPlay &&
                    // On Google Play Billing V5 you might have  multiple offers for a single sku
                    'subscriptionOfferDetails' in subscription &&
                    subscription?.subscriptionOfferDetails?.map(offer => (
                      <TouchableOpacity
                        key={offer.offerToken}
                        onPress={() => {
                          handleBuySubscription(
                            subscription.productId,
                            offer.offerToken,
                          );
                        }}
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
                          {loading
                            ? 'LOADING'
                            : localum().PaywallButton +
                            ' ' +
                            getButtonTitle(offer)}
                        </Text>
                      </TouchableOpacity>
                    ))}

                  {/* 
                  // FOR IOS:

                  {!owned && (isIos || isAmazon) && (
                    <CustomButton
                      title="Subscribe"
                      onPress={() => {
                        handleBuySubscription(subscription.productId);
                      }}
                    />
                  )} */}
                </Row>
              );
            })}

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
        </ImageBackground>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#ccc',
    marginVertical: 20,
  },
});

export default Subscriptions;
