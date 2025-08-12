import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  SafeAreaView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

import Clipboard from '@react-native-clipboard/clipboard';
import normalize from 'react-native-normalize';
import BackSvg from '../../graphics/svg/back_dark_blue.svg';
import FontSvgBlack from '../../graphics/svg/font_black.svg';
import FontSvg from '../../graphics/svg/font_dark_blue.svg';

import ChatSvg from '../../graphics/svg/chat_inactive.svg';
import CopySvg from '../../graphics/svg/copy_black.svg';
import ShareSvg from '../../graphics/svg/share_black.svg';

import BlackThemeSvg from '../../graphics/svg/text_style_dark_active.svg';
import SepiaThemeSvg from '../../graphics/svg/text_style_sepia_active.svg';
import WhiteThemeSvg from '../../graphics/svg/text_style_white_active.svg';

import BlackThemeDisabled from '../../graphics/svg/text_style_dark_disabled.svg';
import SepiaThemeDisabled from '../../graphics/svg/text_style_sepia_disabled.svg';
import WhiteThemeDisabled from '../../graphics/svg/text_style_white_disabled.svg';

import CloseSvg from '../../graphics/svg/close.svg';

import AsyncStorage from '@react-native-async-storage/async-storage';
import config from '../../config';
import localum from '../../config/localum';
import BottomNav from '../components/BottomNav';
import CustomButton from '../components/Button';
import Header from '../components/Header';
import { AppContext } from '../context/AppProvider';

const appearanceSettings = {
  fontSizes: [
    { real: 12, display: 12 },
    { real: 18, display: 18 },
  ],
  themes: [
    {
      color: 'black',
      backgroundColor: 'white',
      selectedColor: '#2196F3',
      statusBarColor: 'white',
      numberColor: '#999',
      icon: <WhiteThemeSvg />,
      iconDisabled: <WhiteThemeDisabled />,
    },
    {
      color: 'white',
      backgroundColor: 'black',
      selectedColor: '#2196F3',
      statusBarColor: 'black',
      numberColor: '#fffccc',
      icon: <BlackThemeSvg />,
      iconDisabled: <BlackThemeDisabled />,
    },
    {
      color: 'black',
      backgroundColor: '#FDF4EB',
      selectedColor: '#2196F3',
      statusBarColor: '#FDF4EB',
      numberColor: '#777',
      icon: <SepiaThemeSvg />,
      iconDisabled: <SepiaThemeDisabled />,
    },
  ],
};


function ReaderScreen(props) {
  const [showAppearanceSettings, setShowAppearanceSettings] = useState(false);
  const [selectedFontSize, setSelectedFontSize] = useState(17); //appearanceSettings.fontSizes[0
  const [selectedTheme, setSelectedTheme] = useState(0);
  const [contextMenuIndex, setContextMenuIndex] = useState(-1);
  const [contextMenuLine, setContextMenuLine] = useState('');
  const [loadingData, setLoadinData] = useState(true);
  const [quoteObj, setQuoteObj] = useState(props.route.params || {});
  const [flatChapter, setFlatChapter] = useState([]);
  const flatListRef = useRef();
  const [heightByLineIndex, setHeightByLineIndex] = useState({});
  const [visible, setVisible] = useState(true);
  const { isClickOnBookImg }: any = useContext(AppContext);

  const getItemLayout = (data, index) => {
    return {
      length: heightByLineIndex[index] || 100,
      offset: heightByLineIndex[index] || 100 * index,
      index,
    };
  };
  const addToHeightByLineIndex = (index, height) => {
    // console.log('addToHeightByLineIndex', index, height);
    if (heightByLineIndex[index] === height) return;

    setHeightByLineIndex({ ...heightByLineIndex, [index]: height });
  };

  const scrollToIndexByLine = targetLineIndex => {
    const targetItem = flatChapter.find(
      item => item.lineIndex === targetLineIndex,
    );
    const targetIndex = flatChapter.indexOf(targetItem);

    setTimeout(
      () =>
        flatListRef &&
        flatListRef.current &&
        targetIndex > 0 &&
        flatListRef.current.scrollToIndex({
          index: targetIndex,
          animated: false,
        }),

      10,
    );
  };
  const scrollToIndexByCoord = (targetParagraphIndex, targetLineIndex) => {
    const targetItem = flatChapter.find(
      item =>
        item.paragraphIndex === targetParagraphIndex &&
        item.lineIndex === targetLineIndex,
    );

    const targetIndex = flatChapter.indexOf(targetItem);
    setTimeout(
      () =>
        flatListRef &&
        flatListRef.current &&
        targetIndex > 0 &&
        flatListRef.current.scrollToIndex({
          index: targetIndex,
          animated: true,
        }),
      10,
    );
  };


  function postLoading() {
    if (props.route.params && props.route.params.chapterAbbrev) {


      let book = config.book;

      const chapterByAbbrev = book.find(
        (chapter: { abbrev: any }) =>
          chapter.abbrev === props.route.params.chapterAbbrev,
      );

      book = null;

      const paragraph =
        chapterByAbbrev['chapters'][props.route.params.paragraphId];
      return paragraph;
      // setQuoteObj(props.route.params || {});
    }
  }

  const showToast = () => {
    AsyncStorage.getItem('ReaderTipShowed').then(value => {
      if (value !== 'true' || true) {
        AsyncStorage.setItem('ReaderTipShowed', 'true');
        Toast.show({
          type: 'infoToast',
          position: 'bottom',
          text1:
            localum().ReaderTip ||
            'You can tap on any paragraph to share, copy or discuss it with the AI',
          visibilityTime: 10000,
          autoHide: true,

          // bottomOffset: 120,

          onPress: () => {
            Toast.hide();
          },
        });
      } else {
      }
    });
  };

  useEffect(() => {
    showToast();

    const fetchData = () => {
      const paragraph = postLoading();
      let flatFoundChapter = [];
      paragraph.forEach((line: str, lineIndex) => {
        flatFoundChapter.push({
          text: line,
          lineIndex: lineIndex,
        });
      });

      setFlatChapter(flatFoundChapter);

      setTimeout(() => {
        setLoadinData(false);
      }, 0);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const scrollTimeout = setTimeout(() => {
      if (flatChapter.length > 0) {
        const targetItem = flatChapter.find(
          item => item.lineIndex === props.route.params.lineId,
        );
        const targetIndex = flatChapter.indexOf(targetItem);

        setTimeout(
          () =>
            flatListRef &&
            flatListRef.current &&
            targetIndex > 0 &&
            flatListRef.current.scrollToIndex({
              index: targetIndex,
              animated: false,
            }),
          setVisible(false),
          10,
        );
      } else {
      }
    }, 100);

    return () => {
      clearTimeout(scrollTimeout);
    };
  }, [flatChapter]);

  const openModal = () => {
    setShowAppearanceSettings(true);
  };

  const closeModal = () => {
    setShowAppearanceSettings(false);
  };

  const closeContextMenu = () => {
    setContextMenuIndex(-1);
  };

  const ContextMenuModal = (props: any) => {
    const navigation = props.navigation;

    const buttons = [
      {
        title: localum().Copy,
        icon: <CopySvg />,
        onPress: () => {
          Clipboard.setString(contextMenuLine);
          ToastAndroid.show('Copied to clipboard', ToastAndroid.SHORT);
          closeContextMenu();
        },
      },
      {
        title: localum().Share,
        icon: <ShareSvg />,
        onPress: () => {
          try {
            Share.share({
              message: quoteObj.bookmark + ': ' + contextMenuLine,
            }).then(result => {
            });
          } catch (error) {
            console.log(error);
          }
          closeContextMenu();
        },
      },
      {
        title: localum().Chat,
        icon: <ChatSvg />,
        onPress: () => {
          navigation.navigate({
            name: 'Chat',
            params: {
              context: contextMenuLine,
              bookmark: quoteObj.bookmark,
            },
          });
          closeContextMenu();
        },
      },
    ];
    return (
      <Modal
        transparent={true}
        visible={contextMenuIndex !== -1}
        style={styles.modal}>
        <View style={styles.modalBack}>
          <TouchableOpacity
            onPress={closeContextMenu}
            style={{
              flex: 1,
              width: '100%',
            }}>
          </TouchableOpacity>
        </View>
        <View style={styles.contextMenuModalMain}>

          {buttons.map((button, index) => (
            <TouchableOpacity
              onPress={button.onPress}
              key={index}
              style={styles.contextMenuButton}>
              {button.icon}
              <Text style={styles.contextMenuButtonText}>{button.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Modal>
    );
  };

  const toastConfig = {
    infoToast: ({ text1, props }) => (
      <View
        style={{
          backgroundColor: '#E5F1FD',
          // marginHorizontal: 10,
          width: '100%',
          padding: 10,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            paddingLeft: 10
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: normalize(18),
            }}>
            {text1}
          </Text>

          <TouchableOpacity
            onPress={() => {
              Toast.hide();
            }}
            style={styles.closeBtn}>
            <CloseSvg />
          </TouchableOpacity>
        </View>
      </View>
    ),
  };

  const loadingElement = loadingData ? (
    <View style={styles.loader}>
      <Header navigation={props.navigation} text={localum().Reader} />
      <ActivityIndicator size={'large'} color={'#2196F3'} />
    </View>
  ) : (
    <View style={styles.readerInnerContainer}>
      {visible && (
        <View
          style={{
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <ActivityIndicator size={'large'} />
        </View>
      )}

      <View style={styles.header}>
        <CustomButton
          color="white"
          renderIcon={() => <BackSvg />}
          style={{ ...styles.headerButton, width: normalize(50) }}
          onPress={() => props.navigation.goBack()}
        />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <CustomButton
            color="#056FDD"
            title={quoteObj?.chapterName}
            style={{
              ...styles.headerButton,
              borderBottomRightRadius: 2,
              borderTopRightRadius: 2,
            }}
            onPress={() => {
              props.navigation.navigate({
                name: 'Books',
              });
            }}
          />
          <CustomButton
            color="#056FDD"
            title={quoteObj?.paragraphId + 1}
            style={{
              ...styles.headerButton,
              borderBottomLeftRadius: 2,
              borderTopLeftRadius: 2,
            }}
            onPress={() => {
              props.navigation.navigate({
                name: 'Books',
              });
            }}
          />
        </View>
        <CustomButton
          color="white"
          renderIcon={() => <FontSvg />}
          onPress={openModal}
          style={{ ...styles.headerButton, width: normalize(50) }}
        />
      </View>
      <FlatList
        style={{
          // borderWidth: 1,
          paddingVertical: 20,
          paddingHorizontal: 5,
          flex: 1,
          width: '100%',
        }}
        ref={flatListRef}
        data={flatChapter}
        getItemLayout={getItemLayout}
        keyExtractor={(item, index) => index}
        renderItem={({ item: lineItem, index }) => (
          <View
            onLayout={event => {
              const { x, y, height, width } = event.nativeEvent.layout;
              addToHeightByLineIndex(index, height);
            }}
            key={index}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Text
                style={{
                  ...styles.lineIndex,
                  color: appearanceSettings.themes[selectedTheme].numberColor,
                  width: selectedFontSize + 4,
                  fontSize: normalize(selectedFontSize - 4),
                }}>
                {lineItem.lineIndex + 1}
              </Text>
              <Text
                onPress={() => {
                  setContextMenuIndex(index);
                  setContextMenuLine(lineItem.text);
                }}
                style={{
                  ...styles.lineText,
                  fontSize: selectedFontSize,
                  color: appearanceSettings.themes[selectedTheme].color,
                  backgroundColor:
                    contextMenuIndex === index
                      ? appearanceSettings.themes[selectedTheme].selectedColor
                      : 'transparent',
                }}>
                {lineItem.text}
              </Text>
            </View>
          </View>
        )}
      />
      {isClickOnBookImg && <BottomNav navigation={props.navigation} />}
    </View>
  );

  const ApearanceSettingsModal = () => {
    const increaseFontSize = () => {
      if (selectedFontSize < 46) setSelectedFontSize(selectedFontSize + 1);
    };

    const decreaseFontSize = () => {
      if (selectedFontSize > 10) setSelectedFontSize(selectedFontSize - 1);
    };

    const setTheme = (themeIndex: React.SetStateAction<number>) => {
      setSelectedTheme(themeIndex);
    };

    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={showAppearanceSettings}
        onRequestClose={closeModal}
        style={{
          flex: 1,
          width: '100%',
        }}>
        <View
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: 'rgba(0,0,0, 0.01)',
          }}>
          <TouchableOpacity
            onPress={closeModal}
            style={{
              flex: 1,
              width: '100%',
            }}></TouchableOpacity>
        </View>
        <View
          style={{
            marginTop: -20,
            borderTopWidth: 3,
            borderColor: '#E5E5E5',
            paddingTop: 30,
            width: '100%',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            backgroundColor: '#F7F7F7',
            borderTopEndRadius: 16,
            borderTopStartRadius: 16,
            paddingBottom: 20,
          }}>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: 10,
              marginBottom: 20,
            }}>
            {appearanceSettings.fontSizes.map((fontSize, index) => (
              <CustomButton
                key={index}
                color="white"
                renderIcon={() => {
                  return (
                    <FontSvgBlack
                      width={normalize(fontSize.display + 2)}
                      height={normalize(fontSize.display + 2)}
                    />
                  );
                }}
                style={{
                  ...styles.headerButton,
                  flex: 1,
                  backgroundColor: '#DCDCDC',
                  color: 'black',
                  borderRadius: 10,
                  marginHorizontal: 10,
                }}
                onPress={
                  index === 0
                    ? () => decreaseFontSize()
                    : () => increaseFontSize()
                }
              />
            ))}
          </View>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              paddingHorizontal: 10,
            }}>
            {appearanceSettings.themes.map((theme, index) => (
              <TouchableOpacity
                style={{
                  marginHorizontal: 10,
                }}
                onPress={() => setTheme(index)}
                key={index}>
                {index == selectedTheme ? theme.icon : theme.iconDisabled}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView
      style={{
        ...styles.container,
        backgroundColor:
          appearanceSettings.themes[selectedTheme].backgroundColor,
      }}>
      <StatusBar
        animated={false}
        backgroundColor={
          appearanceSettings.themes[selectedTheme].backgroundColor
        }
        barStyle={'light-content'}
        showHideTransition={'none'}
        hidden={false}
      />

      {loadingElement}
      {contextMenuIndex !== -1 && (
        <ContextMenuModal
          navigation={props.navigation}
          onClose={() => setContextMenuIndex(-1)}
        />
      )}

      {showAppearanceSettings && <ApearanceSettingsModal />}
      <Toast config={toastConfig} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  lineText: {
    borderRadius: 10,
    padding: 5,
    fontFamily: 'Times New Roman',
    lineHeight: 22,
    marginBottom: 10,
    flex: 1,
  },

  loader: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
  },

  lineIndex: {
    borderRadius: 10,
    height: 30,
    textAlign: 'center',
    textAlignVertical: 'top',
    marginRight: 5,
    paddingTop: 5,
  },

  paraIndex: {
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    width: '100%',
  },

  container: {
    flex: 1,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  readerInnerContainer: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
    backgroundColor: '#ffffff'
  },

  contextMenuModalMain: {
    marginTop: -20,
    borderTopWidth: 3,
    borderColor: '#E5E5E5',
    paddingTop: 10,
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#F7F7F7',
    borderTopEndRadius: 16,
    borderTopStartRadius: 16,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  contextMenuButtonText: {
    marginLeft: 10,
    color: 'black',
    fontSize: normalize(18),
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
  headerButton: {
    backgroundColor: '#E5F1FD',
    borderRadius: 50,
    color: '#40629C',
    marginHorizontal: 2,
    padding: 10,
    width: null,
    height: normalize(50),
  },
  modalBack: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(0,0,0, 0.1)',
  },
  modal: {
    flex: 1,
    width: '100%',
  },
  closeBtn: {
    flex: 1,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    padding: 10,
  }
});

export default ReaderScreen;
