import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import normalize from 'react-native-normalize';

const renderLoader = () => {
  return (
    <Text
      style={{
        color: 'white',
        textAlign: 'center',
        fontSize: 16,
        fontFamily: 'Inter',
      }}>
    </Text>
  );
};

const CustomButton = ({ onPress, title, style, color, renderIcon, loader }) => {
  const handlePress = onPress ? onPress : () => { };

  return (
    <TouchableOpacity
      mode="contained"
      onPress={handlePress}
      style={[styles.button, style]}>
      {loader ? (
        renderLoader()
      ) : renderIcon ? (
        renderIcon()
      ) : (
        <Text
          numberOfLines={1}
          ellipsizeMode="tail"
          style={[
            styles.buttonText,
            { color: color || style?.color, fontSize: style?.fontSize },
          ]}>
          {title}
        </Text>
      )}

    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2196F3',
    borderRadius: 18,
    paddingHorizontal: normalize(20),
    height: normalize(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: normalize(16),
    fontFamily: 'Inter',
    maxWidth: 150
  },
});

export default CustomButton;
