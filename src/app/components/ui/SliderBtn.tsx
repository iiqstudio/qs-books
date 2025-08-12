import React, { Children } from 'react';
import { StyleSheet, View, Text, SafeAreaView } from 'react-native';

interface ISliderBtnProps {
    children: React.ReactNode
}

export default function SliderBtn(props: ISliderBtnProps) {
    const { children } = props;
    return (
        <SafeAreaView style={styles.wrapper}>
            <Text>{children}</Text>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    wrapper: {
        // Your styles bro
    }
});