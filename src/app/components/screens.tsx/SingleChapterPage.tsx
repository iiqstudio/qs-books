import React, { useContext, useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Text, SafeAreaView, Alert, ActivityIndicator, TouchableOpacity } from 'react-native';
import normalize from 'react-native-normalize';
import CustomButton from '../Button';
import BackNavImg from '../../../graphics/svg/back_dark_blue.svg';
import { useNavigation } from '@react-navigation/native';
import WebView from 'react-native-webview';
import bookTitles from '../../../const/bibleChaptersCount.json';
import Toast from 'react-native-toast-message';
import { AppContext } from '../../context/AppProvider';


export default function SingleChapterPage() {
    const navigation = useNavigation();
    const [loading, setLoading] = useState(true);
    const webViewRef = useRef(null);

    console.log('chapterId', chapterId)


    // const scrollToChapter = (id: any) => {
    //     console.log('Понгали!', id)
    //     if (id && webViewRef.current) {
    //         const jsCode = `
    //             (function() {
    //                 var element = document.getElementById('${id}');
    //                 if (element) {
    //                     element.scrollIntoView({ behavior: 'smooth' });
    //                 }
    //                 true;
    //             })();
    //         `;
    //         webViewRef.current.injectJavaScript(jsCode);
    //     }
    // };

    return (
        <SafeAreaView style={styles.wrapper}>
            <View style={styles.header}>
                <CustomButton
                    onPress={() => navigation.navigate('SingleBook')}
                    color="white"
                    style={{ ...styles.headerButton, width: normalize(50) }}
                    renderIcon={() => <BackNavImg />}
                />
                <View style={{ flexDirection: 'row' }}>
                    <CustomButton
                        color="#056FDD"
                        title={'test 1'}
                        style={{
                            ...styles.headerButton,
                            borderBottomRightRadius: 2,
                            borderTopRightRadius: 2,
                        }}
                    // onPress={() => navigation.navigate('SingleBook', { currentBookTitle })}
                    />
                    <CustomButton
                        color="#056FDD"
                        title={'test'}
                        style={{
                            ...styles.headerButton,
                            borderBottomLeftRadius: 2,
                            borderTopLeftRadius: 2,
                        }}
                    // onPress={() => navigation.navigate('SingleBook', { chapterNum })}
                    />
                </View>
                <CustomButton
                    color="white"
                    style={{ ...styles.headerButton, width: normalize(50) }}
                />
            </View>

            {loading && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#2F80ED" />
                </View>
            )}

            <WebView
                ref={webViewRef}
                source={{ uri: 'https://weltkind6.github.io/bible-2/' }}
                javaScriptEnabled={true}
                domStorageEnabled={true}
                onLoad={() => {
                    setLoading(false);
                    scrollToChapter(chapterId);
                }}
                style={{ opacity: loading ? 0 : 1 }}
            />
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: '#fff'
    },
    header: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingVertical: 5,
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
    loadingContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
    },
});