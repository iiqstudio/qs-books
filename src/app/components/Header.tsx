import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import normalize from 'react-native-normalize';
import BackSvg from '../../graphics/svg/back_dark_blue.svg';
import PurchaseSvg from '../../graphics/svg/purchase.svg';
import CustomButton from '../components/Button';

const Header = (props: any) => {
  const { navigation, text, backButton, extraIcon } = props;
  const extraButton = {
    icon: extraIcon || <PurchaseSvg />,
    onPress: () => {
      navigation.reset({ index: 0, routes: [{ name: 'Paywall' }] });
    },
  };
  return (
    <View
      style={styles.container}>
      {(backButton || backButton === undefined) && (
        <CustomButton
          color="white"
          renderIcon={() => <BackSvg />}
          style={{ ...styles.headerButton, width: normalize(50) }}
          onPress={() => {
            // check if navigation can go back:
            if (navigation.canGoBack()) {
              navigation.goBack();
            } else {
              navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
            }
          }}
        />
      )}

      <Text
        style={{
          color: '#2196F3',
          fontSize: normalize(18),
          textAlign: 'center',
          zIndex: -1,
        }}>
        {text}
      </Text>

      {extraButton && (
        <CustomButton
          color="white"
          renderIcon={() => extraButton.icon}
          style={{ ...styles.headerButton, width: normalize(50) }}
          onPress={() => extraButton.onPress()}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    alignItems: 'center'
  },
  headerButton: {
    backgroundColor: '#E5F1FD',
    borderRadius: 50,
    color: '#40629C',
    marginHorizontal: 2,
    padding: 10,
    width: null,
    height: normalize(50),
  },
});

export default Header;
