import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import SliderBtn from '../ui/SliderBtn';

export default function ByChristiansScreen() {
    return (
        <View style={styles.wrapper}>
            <Text>Talk to bible</Text>
            <Text>By Christians, for Christians</Text>
            <Text>Built with pastors and Crhistians scholars from all denominations</Text>

            <SliderBtn>Continue</SliderBtn>
        </View>
    );
};


const styles = StyleSheet.create({
    wrapper: {
        // Your styles bro
    },
    bottomText: {
        textTransform: 'uppercase',
    }
});