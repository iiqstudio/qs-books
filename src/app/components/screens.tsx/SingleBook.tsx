import React, { useContext, useState } from 'react';
import { StyleSheet, SafeAreaView, Text, View, ScrollView, TouchableOpacity, Button } from 'react-native';
import normalize from 'react-native-normalize';
import CustomButton from '../Button';
import BackNavImg from '../../../graphics/svg/back_dark_blue.svg';
import { useNavigation } from '@react-navigation/native';
import { bible_chapters_count } from '../../../const/chapters-length';
import DownSvg from '../../../graphics/svg/down_black.svg';
import UpSvg from '../../../graphics/svg/up_black.svg';
import PurchaseSvg from '../../../graphics/svg/purchase.svg';
import bookTitles from '../../../const/book_titles.json';
import { AppContext } from '../../context/AppProvider';

export default function SingleBook() {
    const navigation = useNavigation();
    const { setBookChapterId, setIsclickedFrom, deviceCurrentInfo }: any = useContext(AppContext);
    const [expandedIndex, setExpandedIndex] = useState(null);


    const toggleContainer = (index: any) => {
        if (expandedIndex === index) {
            setExpandedIndex(null);
        } else {
            setExpandedIndex(index);
        }
    };

    const navigateHandler = (key: any, i: any) => {
        setIsclickedFrom('Single')
        setBookChapterId(`${key}-ch-${i + 1}`);
        navigation.navigate('TestScreen');
    }

    function getLanguage(langAbbr: string, key: string, bookTitles: any) {
        const res = langAbbr.split('-')[0].toLowerCase();

        // Возвращаем значение bookTitles[key][res]
        return bookTitles[key][res];
    }


    return (
        <SafeAreaView style={styles.wrapper}>
            <ScrollView>
                <View style={styles.header}>
                    <CustomButton
                        color="white"
                        style={{ ...styles.headerButton, width: normalize(50) }}
                        renderIcon={() => <BackNavImg />}
                        onPress={() => navigation.navigate('TestScreen')}
                    />

                    <View style={{ flexDirection: 'row' }}>
                        <Text style={styles.headerTitle}>Books</Text>
                    </View>

                    <CustomButton
                        color="white"
                        renderIcon={() => <PurchaseSvg />}
                        onPress={() => navigation.navigate('Paywall')}
                        style={{ ...styles.headerButton, width: normalize(50) }}
                    />
                </View>

                <View>
                    {Object.entries(bible_chapters_count).map(([key, value], index) => (
                        <View key={index}>
                            <TouchableOpacity onPress={() => toggleContainer(index)} style={styles.toggleButton}>
                                <Text style={styles.title}>
                                    {deviceCurrentInfo.appLang === 'en-RU' ? bookTitles[key].en : bookTitles[key].ru}
                                </Text>
                                {expandedIndex === index ? <UpSvg /> : <DownSvg />}
                            </TouchableOpacity>
                            {expandedIndex === index && (
                                <View style={styles.squaresContainer}>
                                    {Array.from({ length: value }, (_, i) => (
                                        <TouchableOpacity
                                            key={i}
                                            style={styles.square}
                                            onPress={() => navigateHandler(key, i)}
                                        >
                                            <Text style={styles.squareText}>{i + 1}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}
                        </View>
                    ))}
                </View>

            </ScrollView>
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
        alignItems: 'center',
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
    squaresContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginTop: 10,

    },
    square: {
        width: 50,
        height: 44,
        backgroundColor: '#E5F1FD',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 5,
        borderRadius: 6,
    },
    squareText: {
        color: '#0A0A0A',
        fontSize: 18,
        fontWeight: '400',
    },
    toggleButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        margin: 10,
        borderRadius: 6,
    },
    title: {
        fontSize: 18,
        lineHeight: 22,
        fontWeight: '400'
    },
    headerTitle: {
        fontSize: 18,
        lineHeight: 22,
        fontWeight: '400',
        color: '#007AFF'
    }
});