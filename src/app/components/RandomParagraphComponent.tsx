import React, { useState, useEffect, useRef, useContext } from 'react';
import { View, Text, TouchableOpacity, Share, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AppContext } from '../context/AppProvider';
import { Card, Chip } from 'react-native-paper';
import normalize from 'react-native-normalize';
import bookTitles from '../../const/book_titles.json';
import localum from '../../config/localum';

const { width } = Dimensions.get('window');

// ToDo удалить потом
// const temporaryQuotes = {
//     "2024-08-18": [{
//         "category": "gratitude",
//         "id": "1th-ch-5-p-18",
//         "quote": "Give thanks in all circumstances; for this is God’s will for you in Christ Jesus."
//     },
//     {
//         "category": "forgiveness",
//         "id": "mt-ch-18-p-21",
//         "quote": "Then Peter came to Jesus and asked, 'Lord, how many times shall I forgive my brother or sister who sins against me? Up to seven times?'"
//     },
//     {
//         "category": "peace",
//         "id": "isa-ch-26-p-3",
//         "quote": "You will keep in perfect peace those whose minds are steadfast, because they trust in you."
//     }],
//     "2024-08-19": [{
//         "category": "patience",
//         "id": "rm-ch-8-p-25",
//         "quote": "But if we hope for what we do not yet have, we wait for it patiently."
//     },
//     {
//         "category": "strength_in_weakness",
//         "id": "isa-ch-40-p-29",
//         "quote": "He gives strength to the weary and increases the power of the weak."
//     },
//     {
//         "category": "wisdom",
//         "id": "prv-ch-4-p-7",
//         "quote": "The beginning of wisdom is this: Get wisdom. Though it cost all you have, get understanding."
//     }],
//     "2024-08-20": [{
//         "category": "perseverance",
//         "id": "rm-ch-5-p-3",
//         "quote": "Not only so, but we also glory in our sufferings, because we know that suffering produces perseverance;"
//     },
//     {
//         "category": "hope",
//         "id": "1pe-ch-1-p-3",
//         "quote": "Praise be to the God and Father of our Lord Jesus Christ! In his great mercy he has given us new birth into a living hope through the resurrection of Jesus Christ from the dead."
//     },
//     {
//         "category": "gratitude",
//         "id": "ps-ch-100-p-4",
//         "quote": "Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name."
//     }],
//     "2024-08-21": [{
//         "category": "faithfulness",
//         "id": "1co-ch-1-p-9",
//         "quote": "God is faithful, who has called you into fellowship with his Son, Jesus Christ our Lord."
//     },
//     {
//         "category": "strength",
//         "id": "isa-ch-40-p-31",
//         "quote": "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint."
//     },
//     {
//         "category": "forgiveness",
//         "id": "mt-ch-6-p-14",
//         "quote": "For if you forgive other people when they sin against you, your heavenly Father will also forgive you."
//     }]
// };


const RandomParagraphComponent = () => {
    const [randomParagraph, setRandomParagraph] = useState('');
    const [paragraphId, setParagraphId] = useState('');
    const navigation = useNavigation();
    const [dataFromServer, setDataFromServer] = useState();
    const [quoteData, setQuoteData] = useState({});
    const { setQuoteOfAdayId,
        setIsClickOnBookImg,
        setBookChapterId,
        setIsclickedFrom,
        deviceCurrentInfo,
        setPromptSamples
    }: any = useContext(AppContext);
    const [quoteInfo, setQuoteInfo] = useState({})
    // Плашки тем для главной с данными
    // console.log('dataFromServer', dataFromServer?.appSettings?.promptSamples)
    // Общие данные
    // console.log('dataFromServer RPC', dataFromServer?.appSettings)
    // console.log('quoteData', quoteData?.id)

    const discussNavigateHandler = () => {
        navigation.navigate({
            name: 'Chat',
            params: {
                context: quoteData?.quote,
                bookmark: '',
            },
        });
    }

    const shareNavigateHandler = async () => {
        try {
            Share.share({
                message: 'Message',
            }).then(result => {
                console.log(result);
            });
        } catch (error) {
            console.log(error);
        }
    }

    // Получение данных для цитаты из id
    function parseReference(input: string) {
        console.log('input', input)
        const parts = input?.split('-');
        const bookAbbr = parts?.[0];
        const chapter = parts?.[2];
        const verse = parts?.[4];
        const bookName = bookTitles[bookAbbr]?.en || 'Unknown Book';

        setQuoteInfo({
            bookName,
            chapter,
            verse
        })
    }

    const handleQuoteClick = () => {
        setIsclickedFrom('Random');
        setIsClickOnBookImg(false);
        setBookChapterId('')
        navigation.navigate('TestScreen');
    };

    function getRandomQuoteForToday() {
        const today = new Date().toISOString().split('T')[0];
        const quotes = dataFromServer?.appSettings?.quotesOfTheDays;
        // const quotes = temporaryQuotes

        if (quotes && quotes[today]) {
            const quotesArray = quotes[today];
            const randomIndex = Math.floor(Math.random() * quotesArray.length);
            const randomQuote = quotesArray[randomIndex];

            const quoteObject = {
                category: randomQuote?.category,
                id: randomQuote?.id,
                quote: randomQuote?.quote
            };
            setQuoteOfAdayId(randomQuote?.id);

            setQuoteData(quoteObject);
        } else {
            console.log('Нет цитат на сегодня.');
        }
    }


    useEffect(() => {
        fetch('https://holy.qstudio.org/api/v1/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                device_id: 'A047E45E-B154-48FB-B87C-6267000C553B',
                src: 'mobile',
                os: 'iOS',
                os_version: '17.5',
                language: 'en',
                appName: 'QsBooks',
                app_version: '2.0',
                appLang: 'en',
                appBundleId: 'org.qstudio.bzreminder.light',
                deviceBrand: 'Apple',
                deviceType: 'Handset',
                deviceModel: 'iPhone 15 Plus',
                deviceIdentifier: 'A047E45E-B154-48FB-B87C-6267000C553B',
                deviceName: 'iPhone 15 Plus',
                billingCurrency: 'USD',
            }),
        })
            .then(response => response.json())
            .then(data => {
                setDataFromServer(data);
                // console.log('Success:', data.appSettings.promptSamples);
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    }, [])

    useEffect(() => {
        console.log('You got data from server!')
        getRandomQuoteForToday();
    }, [dataFromServer]);

    useEffect(() => {
        if (quoteData?.id) {
            parseReference(quoteData?.id);
        }
    }, [quoteData?.id])

    return (
        <View style={{ flex: 1 }}>
            <>
                <Card style={styles.block} mode="contained">
                    <Card.Content>
                        <TouchableOpacity>
                            <Text style={styles.title}>{localum().TodaysDevotional}</Text>

                            <TouchableOpacity onPress={handleQuoteClick}>
                                <Text style={{ fontSize: 18 }}>{quoteData?.quote}</Text>
                            </TouchableOpacity>


                            <View style={[styles.row, { flex: 1 }]}>

                                <View style={styles.paragraphSubtitle}>
                                    <View style={{ flexDirection: 'row', marginBottom: 3 }}>
                                        <Text style={styles.quoteText}>{quoteInfo?.bookName} </Text>
                                    </View>
                                    <View style={{ flexDirection: 'row' }}>
                                        <Text style={styles.quoteText}>{quoteInfo?.chapter}</Text>
                                        <Text style={styles.quoteText}>-</Text>
                                        <Text style={styles.quoteText}>{quoteInfo?.verse}</Text>
                                    </View>
                                </View>

                                <View style={styles.row}>
                                    <Chip
                                        textStyle={{ color: '#056FDD' }}
                                        style={styles.chip}
                                        onPress={shareNavigateHandler}
                                    >{localum().Share}</Chip>
                                    <Chip
                                        textStyle={{ color: '#056FDD' }}
                                        style={styles.chip}
                                        onPress={discussNavigateHandler}
                                    >{localum().Chat}</Chip>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </Card.Content>
                </Card>
            </>
        </View>
    );
};


const styles = StyleSheet.create({
    paragraph: {
        fontSize: normalize(19),
        color: 'black',
        fontFamily: 'Times New Roman',
    },

    paragraphSubtitle: {
        fontSize: normalize(14),
        fontWeight: 'bold',
        marginTop: 10,
        color: 'black',
    },

    title: {
        color: '#969696',
        fontSize: normalize(14),
        fontWeight: 'bold',
        textTransform: 'uppercase',
        fontFamily: 'Inter',
        marginBottom: normalize(10),
    },

    subtitle: {
        fontSize: normalize(14),
        color: 'black',
        fontFamily: 'Inter',
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },

    block: {
        borderWidth: 2,
        borderColor: '#007AFF',
        borderRadius: 20,

        backgroundColor: 'white',
        margin: normalize(4),

        marginTop: normalize(20),
        padding: normalize(4),
    },

    loader: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -25 }, { translateY: -25 }]
    },
    quoteText: {
        fontSize: 17,
        fontWeight: '700',
        lineHeight: 17,
        color: '#007AFF',
        flexDirection: width < 120 ? 'column' : 'row',
    },

    chip: {
        marginRight: 10,
        marginBottom: 10,
        backgroundColor: '#E5F1FD',
        color: '#40629C',
        borderRadius: 20,
        padding: 5,
    },
})

export default RandomParagraphComponent;
