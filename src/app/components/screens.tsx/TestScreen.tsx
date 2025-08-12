import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, ActivityIndicator, SafeAreaView, StyleSheet, Animated, Easing, Dimensions, Text, TouchableOpacity, Button, TextInput } from 'react-native';
import normalize from 'react-native-normalize';
import { WebView } from 'react-native-webview';
import CustomButton from '../Button';
import { useNavigation, useRoute } from '@react-navigation/native';
import FontChangeImg from '../../../graphics/svg/font_dark_blue.svg';
import BackNavImg from '../../../graphics/svg/back_dark_blue.svg';
import { injectClickListener, injectScrollListener, injectSelectionListener } from '../../../helpers/injectors';
import { AppContext } from '../../context/AppProvider';
import BottomNav from '../BottomNav';
import ReaderSettingsModal from '../ui/BookSettingsModal';
import { decreaseFontSize, increaseFontSize } from '../../../helpers/fontActions';
import bookTitles from '../../../const/book_titles.json'
import ChatImg from '../../../graphics/svg/chat_inactive.svg';
import CopyImg from '../../../graphics/svg/copy_black.svg';
import ShareImg from '../../../graphics/svg/share_black.svg';
import Toast from 'react-native-toast-message';
import Clipboard from '@react-native-clipboard/clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { scrollToParagraphOrChapter } from '../../../helpers/scrolls';

const bookListEn = {
    '1ch': require('../../../assets/en/1ch.html'),
    '1co': require('../../../assets/en/1co.html'),
    '1jo': require('../../../assets/en/1jo.html'),
    '1kgs': require('../../../assets/en/1kgs.html'),
    '1pe': require('../../../assets/en/1pe.html'),
    '2ch': require('../../../assets/en/2ch.html'),
    '2co': require('../../../assets/en/2co.html'),
    '2jo': require('../../../assets/en/2jo.html'),
    '2kgs': require('../../../assets/en/2kgs.html'),
    '2pe': require('../../../assets/en/2pe.html'),
    '2sm': require('../../../assets/en/2sm.html'),
    '2tm': require('../../../assets/en/2tm.html'),
    '2ts': require('../../../assets/en/2ts.html'),
    '3jo': require('../../../assets/en/3jo.html'),
    'act': require('../../../assets/en/act.html'),
    'am': require('../../../assets/en/am.html'),
    'cl': require('../../../assets/en/cl.html'),
    'dt': require('../../../assets/en/dt.html'),
    'dn': require('../../../assets/en/dn.html'),
    'ec': require('../../../assets/en/ec.html'),
    'eph': require('../../../assets/en/eph.html'),
    'ex': require('../../../assets/en/ex.html'),
    'ez': require('../../../assets/en/ez.html'),
    'ezr': require('../../../assets/en/ezr.html'),
    'gl': require('../../../assets/en/gl.html'),
    'gn': require('../../../assets/en/gn.html'),
    'hb': require('../../../assets/en/hb.html'),
    'hg': require('../../../assets/en/hg.html'),
    'hk': require('../../../assets/en/hk.html'),
    'ho': require('../../../assets/en/ho.html'),
    'is': require('../../../assets/en/is.html'),
    'jd': require('../../../assets/en/jd.html'),
    'jm': require('../../../assets/en/jm.html'),
    'job': require('../../../assets/en/job.html'),
    'jo': require('../../../assets/en/jo.html'),
    'jn': require('../../../assets/en/jn.html'),
    'js': require('../../../assets/en/js.html'),
    'jud': require('../../../assets/en/jud.html'),
    'jr': require('../../../assets/en/jr.html'),
    'lm': require('../../../assets/en/lm.html'),
    'lk': require('../../../assets/en/lk.html'),
    'lv': require('../../../assets/en/lv.html'),
    'ml': require('../../../assets/en/ml.html'),
    'mi': require('../../../assets/en/mi.html'),
    'mk': require('../../../assets/en/mk.html'),
    'mt': require('../../../assets/en/mt.html'),
    'na': require('../../../assets/en/na.html'),
    'ne': require('../../../assets/en/ne.html'),
    'nm': require('../../../assets/en/nm.html'),
    'ob': require('../../../assets/en/ob.html'),
    'ph': require('../../../assets/en/ph.html'),
    'phm': require('../../../assets/en/phm.html'),
    'prv': require('../../../assets/en/prv.html'),
    'ps': require('../../../assets/en/ps.html'),
    're': require('../../../assets/en/re.html'),
    'rm': require('../../../assets/en/rm.html'),
    'rt': require('../../../assets/en/rt.html'),
    'so': require('../../../assets/en/so.html'),
    'tt': require('../../../assets/en/tt.html'),
    'zc': require('../../../assets/en/zc.html'),
    'zp': require('../../../assets/en/zp.html'),
}

const bookListRu = {
    '1ch': require('../../../assets/ru/1ch.html'),
    '1co': require('../../../assets/ru/1co.html'),
    '1jo': require('../../../assets/ru/1jo.html'),
    '1kgs': require('../../../assets/ru/1kgs.html'),
    '1pe': require('../../../assets/ru/1pe.html'),
    '2ch': require('../../../assets/ru/2ch.html'),
    '2co': require('../../../assets/ru/2co.html'),
    '2jo': require('../../../assets/ru/2jo.html'),
    '2kgs': require('../../../assets/ru/2kgs.html'),
    '2pe': require('../../../assets/ru/2pe.html'),
    '2sm': require('../../../assets/ru/2sm.html'),
    '2tm': require('../../../assets/ru/2tm.html'),
    '2ts': require('../../../assets/ru/2ts.html'),
    '3jo': require('../../../assets/ru/3jo.html'),
    'act': require('../../../assets/ru/act.html'),
    'am': require('../../../assets/ru/am.html'),
    'cl': require('../../../assets/ru/cl.html'),
    'dt': require('../../../assets/ru/dt.html'),
    'dn': require('../../../assets/ru/dn.html'),
    'ec': require('../../../assets/ru/ec.html'),
    'eph': require('../../../assets/ru/eph.html'),
    'ex': require('../../../assets/ru/ex.html'),
    'ez': require('../../../assets/ru/ez.html'),
    'ezr': require('../../../assets/ru/ezr.html'),
    'gl': require('../../../assets/ru/gl.html'),
    'gn': require('../../../assets/ru/gn.html'),
    'hb': require('../../../assets/ru/hb.html'),
    'hg': require('../../../assets/ru/hg.html'),
    'hk': require('../../../assets/ru/hk.html'),
    'ho': require('../../../assets/ru/ho.html'),
    'is': require('../../../assets/ru/is.html'),
    'jd': require('../../../assets/ru/jd.html'),
    'jm': require('../../../assets/ru/jm.html'),
    'job': require('../../../assets/ru/job.html'),
    'jo': require('../../../assets/ru/jo.html'),
    'jn': require('../../../assets/ru/jn.html'),
    'js': require('../../../assets/ru/js.html'),
    'jud': require('../../../assets/ru/jud.html'),
    'jr': require('../../../assets/ru/jr.html'),
    'lm': require('../../../assets/ru/lm.html'),
    'lk': require('../../../assets/ru/lk.html'),
    'lv': require('../../../assets/ru/lv.html'),
    'ml': require('../../../assets/ru/ml.html'),
    'mi': require('../../../assets/ru/mi.html'),
    'mk': require('../../../assets/ru/mk.html'),
    'mt': require('../../../assets/ru/mt.html'),
    'na': require('../../../assets/ru/na.html'),
    'ne': require('../../../assets/ru/ne.html'),
    'nm': require('../../../assets/ru/nm.html'),
    'ob': require('../../../assets/ru/ob.html'),
    'ph': require('../../../assets/ru/ph.html'),
    'phm': require('../../../assets/ru/phm.html'),
    'prv': require('../../../assets/ru/prv.html'),
    'ps': require('../../../assets/ru/ps.html'),
    're': require('../../../assets/ru/re.html'),
    'rm': require('../../../assets/ru/rm.html'),
    'rt': require('../../../assets/ru/rt.html'),
    'so': require('../../../assets/ru/so.html'),
    'tt': require('../../../assets/ru/tt.html'),
    'zc': require('../../../assets/ru/zc.html'),
    'zp': require('../../../assets/ru/zp.html'),
};

const { height: screenHeight } = Dimensions.get('window');

const TestScreen = () => {
    const webViewRef = useRef(null);
    const [loading, setLoading] = useState(true);
    const [bookLoaded, setBookLoaded] = useState(false);
    const [chapterNum, setChapterNum] = useState('');
    const [paragraphText, setParagraphText] = useState('');
    const [showAppearanceSettings, setShowAppearanceSettings] = useState(false);
    const [fontSize, setFontSize] = useState(16);
    const [backgroundColor, setBackgroundColor] = useState('#fff');
    const {
        quoteOfAdayId,
        bookChapterId,
        clickedFrom,
        deviceCurrentInfo,
        clickedFromChatId
    }: any = useContext(AppContext);
    const [currentValueToScroll, setCurrentValueToScroll] = useState('');
    const [scrollPosition, setScrollPosition] = useState(0);
    const [showOptionsModal, setShowOptionsModal] = useState(false);
    const [lastClickedParagraphId, setLastClickedParagraphId] = useState(null);
    const translateY = useRef(new Animated.Value(screenHeight)).current;
    const paragraphId = currentValueToScroll;
    const navigation = useNavigation();
    // console.log('deviceCurrentInfo', deviceCurrentInfo.appLang)
    // console.log('currentValueToScroll =>>>', currentValueToScroll)
    // console.log('clickedFrom =>>>', clickedFrom)
    // console.log('paragraphId =>>>', paragraphId)

    const saveScrollPosition = async (position: any) => {
        try {
            await AsyncStorage.setItem('scrollPosition', JSON.stringify(position));
        } catch (error) {
            console.error('Error saving scroll position:', error);
        }
    };

    const loadScrollPosition = async () => {
        try {
            const savedPosition = await AsyncStorage.getItem('scrollPosition');
            if (savedPosition !== null) {
                const parsedPosition = JSON.parse(savedPosition);
                setScrollPosition(parsedPosition);
                return parsedPosition;
            }
        } catch (error) {
            console.error('Error loading scroll position:', error);
        }
        return 0;
    };

    const copyToClipboard = () => {

        Clipboard.setString(paragraphText);
        showToast();
        hideModal();
    };

    const showToast = () => {
        Toast.show({
            type: 'info',
            text1: 'Успех!',
            text2: 'Текст скопирован в буфер обмена',
            visibilityTime: 2000,
            position: 'top', // 'top' или 'bottom' в зависимости от вашего UI
            topOffset: 50, // смещение от верхнего края (если 'top')
            bottomOffset: 50, // смещение от нижнего края (если 'bottom')
            props: {
                containerStyle: {
                    zIndex: 9999, // Убедитесь, что Toast будет поверх всех остальных элементов
                    elevation: 10, // Для Android
                },
                text1Style: {
                    fontSize: 18,
                    fontWeight: 'bold',
                },
                text2Style: {
                    fontSize: 16,
                },
            },
        });
    };

    function getBookName(paragraphId: string) {
        const bookCode = paragraphId.split('-ch')[0];
        if (bookTitles[bookCode] && deviceCurrentInfo.appLang === 'en-RU') {
            return bookTitles[bookCode].en;
        }
        if (bookTitles[bookCode] && deviceCurrentInfo.appLang === 'ru-RU') {
            return bookTitles[bookCode].ru;
        }
        return null;
    }

    // Извлечение номера главы из абзаца
    function extractDigitsBetweenChAndP(input: any) {
        const regex = /ch-(\d+)-p/;
        const match = input.match(regex);
        if (match) {
            return match[1];
        }
        return null;
    }

    // Получение первых символов до -ch из ID параграфа
    const getBookSource = (paragraphId: string) => {
        const bookCode = paragraphId.split('-')[0];
        if (deviceCurrentInfo.appLang === 'ru-RU') {
            return bookListRu[bookCode] || null;
        }
        if (deviceCurrentInfo.appLang === 'en-RU') {
            return bookListEn[bookCode] || null;
        }
    };

    const handleMessage = (event: any) => {
        const message = JSON.parse(event.nativeEvent.data);

        if (message.type === 'scroll') {
            setScrollPosition(message.data);
            saveScrollPosition(message.data);

        } else if (message.type === 'pageId') {
            const chapterNum = extractDigitsBetweenChAndP(message.data);
            if (chapterNum) {
                setChapterNum(chapterNum);
            }

        } else if (message.type === 'click') {
            setParagraphText(message.text);
            if (message.tag === 'P') {
                setLastClickedParagraphId(message.id);
                showModal();
            }
        } else if (message.type === 'elementFound') {
            // console.log('Element found:', message.element);
        } else if (message.type === 'elementNotFound') {
            console.log('Element not found');
        }
    };

    const combinedJsCode = `
    ${injectScrollListener}
    ${injectSelectionListener}
    ${injectClickListener}
`;

    const showModal = () => {
        setShowOptionsModal(true);
        Animated.timing(translateY, {
            toValue: 0,
            duration: 300,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    };

    const hideModal = () => {
        Animated.timing(translateY, {
            toValue: screenHeight,
            duration: 300,
            easing: Easing.in(Easing.ease),
            useNativeDriver: true,
        }).start(() => {
            setShowOptionsModal(false);
        });
    };

    const handleChangeStyle = (backgroundColor: string, filter: any) => {
        setBackgroundColor(backgroundColor);
        const jsCode = `
        document.body.style.backgroundColor = '${backgroundColor}';
        document.body.style.filter = '${filter}';
        true;
    `;
        webViewRef.current.injectJavaScript(jsCode);
    };

    const bookSource = getBookSource(paragraphId);

    const scrollToPositionHandler = (scrollPosition: any) => {
        const position = scrollPosition;
        if (!isNaN(position) && webViewRef.current) {
            const jsCode = `
              (function() {
                window.scrollTo({ top: ${position}, behavior: 'smooth' });
                true;
              })();
            `;
            webViewRef.current.injectJavaScript(jsCode);
        }
    };

    useEffect(() => {
        if (bookLoaded) {
            if (clickedFrom === 'Random') {
                getBookName(paragraphId);
                setTimeout(() => {
                    scrollToParagraphOrChapter(paragraphId, webViewRef);
                }, 100);
            }
            if (clickedFrom === 'Single') {
                getBookName(paragraphId);
                setTimeout(() => {
                    scrollToParagraphOrChapter(paragraphId, webViewRef);
                }, 100);
            }
            if (clickedFrom === 'Chat') {
                getBookName(paragraphId);
                setTimeout(() => {
                    scrollToParagraphOrChapter(paragraphId, webViewRef);
                }, 100);
            }
            if (clickedFrom === 'Home') {
                loadScrollPosition()
                    .then((position) => {
                        scrollToPositionHandler(position);
                    });
            }
        }
    }, [bookLoaded, clickedFrom, paragraphId]);


    useEffect(() => {
        if (bookChapterId) {
            setCurrentValueToScroll(bookChapterId);
        }
        if (clickedFromChatId) {
            setCurrentValueToScroll(clickedFromChatId);
        }
        else {
            setCurrentValueToScroll(quoteOfAdayId);
        }
    }, [quoteOfAdayId, bookChapterId, clickedFromChatId]);

    useEffect(() => {
        if (!showOptionsModal && lastClickedParagraphId) {
            const resetColorCode = `
                var paragraph = document.getElementById('${lastClickedParagraphId}');
                if (paragraph) {
                    paragraph.style.backgroundColor = '';
                }
                true;
            `;
            webViewRef.current.injectJavaScript(resetColorCode);
        }
    }, [showOptionsModal, lastClickedParagraphId]);

    return (
        <SafeAreaView style={styles.wrapper}>
            <View style={styles.header}>
                <CustomButton
                    color="white"
                    style={{ ...styles.headerBackButton, }}
                    renderIcon={() => <BackNavImg />}
                    onPress={() => navigation.navigate('Home')}
                />

                <View style={{ flexDirection: 'row' }}>
                    <CustomButton
                        color="#056FDD"
                        title={getBookName(paragraphId)}
                        style={{
                            ...styles.headerButton,
                            borderBottomRightRadius: 2,
                            borderTopRightRadius: 2,
                        }}
                        onPress={() => navigation.navigate('SingleBook')}
                    />
                    <CustomButton
                        color="#056FDD"
                        title={chapterNum}
                        style={{
                            ...styles.headerButton,
                            borderBottomLeftRadius: 2,
                            borderTopLeftRadius: 2,
                        }}
                        onPress={() => navigation.navigate('SingleBook')}
                    />
                </View>
                <CustomButton
                    color="white"
                    renderIcon={() => <FontChangeImg />}
                    onPress={() => setShowAppearanceSettings(true)}
                    style={{ ...styles.headerButton, width: normalize(50) }}
                />
            </View>

            <ReaderSettingsModal
                visible={showAppearanceSettings}
                onClose={() => setShowAppearanceSettings(false)}
                position="bottom"
                increaseFontSize={() => increaseFontSize(fontSize, setFontSize, webViewRef)}
                decreaseFontSize={() => decreaseFontSize(fontSize, setFontSize, webViewRef)}
                handleChangeStyle={handleChangeStyle}
            />

            {showOptionsModal && (
                <Animated.View style={[styles.modal, { transform: [{ translateY }] }]}>
                    <TouchableOpacity style={styles.overlay} onPress={hideModal} />
                    <View style={styles.modalContent}>
                        <View>
                            <TouchableOpacity
                                onPress={() => {
                                    copyToClipboard();
                                    hideModal();
                                }}
                                style={styles.contextMenuButton}>
                                <CopyImg />
                                <Text style={styles.contextMenuButtonText}>Copy</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                // onPress={() => navigation.navigate('Home')}
                                style={styles.contextMenuButton}>
                                <ShareImg />
                                <Text style={styles.contextMenuButtonText}>Share</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => {
                                    hideModal();
                                    navigation.navigate({
                                        name: 'Chat',
                                        params: {
                                            context: paragraphText,
                                            bookmark: '',
                                        },
                                    })
                                }
                                }
                                style={styles.contextMenuButton}>
                                <ChatImg />
                                <Text style={styles.contextMenuButtonText}>Discuss</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Animated.View>
            )}

            {loading && (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#2F80ED" />
                </View>
            )}
            {bookSource && (
                <WebView
                    originWhitelist={['*']}
                    ref={webViewRef}
                    source={bookSource}
                    javaScriptEnabled={true}
                    domStorageEnabled={true}
                    allowingReadAccessToURL={bookSource}
                    onLoad={async () => {
                        setBookLoaded(true);
                        setLoading(false);
                    }}
                    injectedJavaScript={combinedJsCode}
                    onMessage={handleMessage}
                    style={loading ? { display: 'none' } : { flex: 1 }}
                />
            )}
            {
                clickedFrom === 'Random' ? null : (<BottomNav
                    navigation={navigation}
                    isFocused={false}
                    bookBgColor={backgroundColor}
                />)
            }

        </SafeAreaView>
    );
}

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
        backgroundColor: '#fff',
    },
    headerButton: {
        backgroundColor: '#E5F1FD',
        borderRadius: 50,
        color: '#40629C',
        marginHorizontal: 2,
        padding: 10,
        height: normalize(50),
    },
    headerBackButton: {
        backgroundColor: '#E5F1FD',
        borderRadius: 50,
        color: '#40629C',
        marginHorizontal: 2,
        padding: 10,
        height: normalize(50),
        width: 55
    },

    // Modal
    modal: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: screenHeight,
        justifyContent: 'flex-end',
        zIndex: 100,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    modalText: {
        fontSize: 18,
        marginBottom: 10,
    },
    contextMenuButton: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        color: 'black',
        padding: 10,
        backgroundColor: '#DCDCDC',
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 5,
    },
    contextMenuButtonText: {
        marginLeft: 10,
        color: 'black',
        fontSize: 20,
    },
})

export default TestScreen;