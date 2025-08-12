import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const SplashNativeScreen = () => {
    return (
        <View style={styles.container}>
            <Image source={require('../../../graphics/splash-screen.jpg')} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#2F80ED',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff'
    },
});

export default SplashNativeScreen;
