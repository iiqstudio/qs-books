import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import normalize from 'react-native-normalize';
import { TypingAnimation } from 'react-native-typing-animation';
import API from '../../api';
import localum from '../../config/localum';
import ErrorSvg from '../../graphics/svg/error.svg';
import InfinitySvg from '../../graphics/svg/infinity.svg';
import SendSvg from '../../graphics/svg/send_blue.svg';
import BottomNav from '../components/BottomNav';
import CustomButton from '../components/Button';
import Header from '../components/Header';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
const generateId = () => {
  return Math.random().toString(36).substring(7);
};

const MessageBubble = ({ message, navigation }) => (
  <View>
    <View
      style={{
        flexDirection: 'row',
        justifyContent: message.isUser ? 'flex-end' : 'flex-start',
        alignContent: 'center',
      }}>
      <View
        style={{
          ...styles.bubble,
          backgroundColor: message.isUser ? '#056FDD' : '#E5F1FD',
          alignSelf: message.isUser ? 'flex-end' : 'flex-start',
          marginHorizontal: 10,
        }}>
        <Text
          style={{
            color: message.isUser ? 'white' : 'black',
            fontSize: normalize(20),
          }}>
          {message.failed == 'need_payment'
            ? localum()[message.failed] || 'Pay me!'
            : message.text}
        </Text>
      </View>
      {message.failed == 'need_payment' ? (
        <View
          style={{
            ...styles.bubble,
            backgroundColor: message.isUser ? '#056FDD' : '#E5F1FD',
            alignSelf: message.isUser ? 'flex-end' : 'flex-start',
            // marginLeft: message.isUser ? 50 : 0,
            // marginRight: message.isUser ? 0 : 50,
            // borderWidth: 1,
          }}>
          <TouchableOpacity
            onPress={() => {
              navigation.reset({ index: 0, routes: [{ name: 'Paywall' }] });
            }}
          // style={{
          //   justifyContent: 'center',
          //   flexDirection: 'row',
          //   alignItems: 'center',
          // }}
          >
            <InfinitySvg />
          </TouchableOpacity>
        </View>
      ) : null}

      {message.isUser && message.failed ? (
        <View>
          <TouchableOpacity
            onPress={() => {
              navigation.reset({ index: 0, routes: [{ name: 'Paywall' }] });
            }}
            style={{
              justifyContent: 'center',
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <ErrorSvg />
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
    {/* <Text
      style={{
        textAlign: message.isUser ? 'right' : 'left',
        color: 'red',
      }}>
      {localum()[message.failed]}
      
    </Text> */}
  </View>
);

const MessagesView = ({ messages, scrollViewRef, navigation, typing }) => (
  <ScrollView
    ref={scrollViewRef}
    onContentSizeChange={() =>
      scrollViewRef.current.scrollToEnd({ animated: true })
    }
    style={styles.messagesView}
    contentContainerStyle={{
      flexGrow: 1,
      justifyContent: 'flex-end',
      // alignItems: 'flex-end',
      paddingBottom: 20,
    }}>
    <MessageBubble
      key={'init-message-id'}
      message={{
        _id: 'init-message-id',
        text: localum().ChatInitMessage,
        isUser: false,
        createdAt: new Date(0, 0, 0, 0, 0, 0, 0),
      }}
      navigation={navigation}
    />
    {[...messages].reverse().map(message => (
      // <Text key={message._id}>{JSON.stringify(message)}</Text>
      <MessageBubble
        key={message._id}
        message={message}
        navigation={navigation}
      />
    ))}
    {typing ? (
      <TypingAnimation
        dotColor="#2196F3"
        dotMargin={10}
        dotAmplitude={5}
        dotSpeed={0.1}
        dotRadius={3}
        dotX={40}
        dotY={6}
      />
    ) : null}
  </ScrollView>
);

const StreamedChatScreen = props => {
  const scrollViewRef = useRef();
  const context = props.route?.params?.context;
  const backButton = props.route?.params?.backButton;
  let question = localum().ChatQuoteQuestion + '\n';
  const bookmark = props.route?.params?.bookmark;
  if (bookmark) {
    question = question + '\n' + bookmark;
  }
  const initInput = context ? `${question}\n"${context}"` : '';
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState(initInput);
  const [inputFocused, setInputFocused] = useState(false);
  const [showTabbar, setShowTabbar] = useState(true);
  const { navigation } = props;
  const showQuote = false;
  // useEffect(() => {
  //   scrollViewRef.current.scrollToEnd({ animated: true });
  // }, [messages]);

  const _keyboardDidShow = () => {
    setShowTabbar(false);
  };

  const _keyboardDidHide = () => {
    setShowTabbar(true);
  };
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      _keyboardDidShow,
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      _keyboardDidHide,
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <StatusBar
        animated={true}
        backgroundColor="white"
        barStyle={'light-content'}
        showHideTransition={'none'}
        hidden={false}
      />
      <Header
        navigation={navigation}
        text={localum().Discussion}
        extraIcon={<InfinitySvg />}
      />
      {showQuote ? (
        <View
          style={{
            padding: 10,
            marginBottom: 10,
            backgroundColor: '#2196F3',
            borderRadius: 5,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          {/* <Text>{context}</Text> */}
          {context ? (
            <MessageBubble
              key={generateId()}
              message={{
                text: JSON.stringify(context),
                createdAt: new Date(),
                isUser: false,
              }}
            />
          ) : null}
        </View>
      ) : null}
      <StreamedChat
        scrollViewRef={scrollViewRef}
        messages={messages}
        setMessages={setMessages}
        input={input}
        setInput={setInput}
        inputFocused={inputFocused}
        setInputFocused={setInputFocused}
      />

      {showTabbar ? (
        <BottomNav
          navigation={navigation}
          currentScreen="Chat"
          backButton={backButton}
        />
      ) : null}
    </SafeAreaView>
  );
};

const StreamedChat = props => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState(props.input || '');
  const [inputHeight, setInputHeight] = useState(0);
  const [typing, setTyping] = useState(false);

  const navigation = useNavigation();
  const handleContentSizeChange = event => {
    setInputHeight(event.nativeEvent.contentSize.height);
  };

  useEffect(() => {
    API.getMessages().then(res => {
      console.log('res', res);
      const messages = res?.messages || [];
      messages.forEach(message => {
        message._id = generateId();
        // message.failed = 'test';
      });
      setMessages(messages);
    });
  }, []);

  const handleSend = useCallback(() => {
    try {
      if (input.length === 0) {
        return;
      }

      setTyping(true);

      if (input.length > 0) {
        const userMessage = {
          _id: generateId(),
          text: input,
          createdAt: new Date(),
          isUser: true,
        };

        setMessages(previousMessages => [userMessage, ...previousMessages]);
        setInput('');
        API.sendMessage({
          text: input,
        })
          .then(res => {
            // userMessage.failed = res?.error;
            console.log('res', res);

            if (res?.failed) {
              setTimeout(() => {
                setTyping(false);
              }, 1);
            }


            const answerText = res?.text;

            const chunks = answerText.split(' ');
            const botMessage = {
              _id: generateId(),
              text: chunks[0],
              createdAt: new Date(),
              isUser: false,
              failed: res?.failed,
            };

            setMessages(previousMessages => [botMessage, ...previousMessages]);

            chunks.shift();
            chunks.forEach((chunk, index) => {
              setTimeout(() => {
                setMessages(previousMessages => {
                  const updatedMessages = [...previousMessages];
                  updatedMessages[0].text += ' ' + chunk;
                  return updatedMessages;
                });
              }, (index + 1) * 10);

              if (index === chunks.length - 1) {
                setTimeout(() => {
                  setTyping(false);
                }, (index + 2) * 10);
              }
            });
          })
          .catch(e => {
            console.log('e', e);
            setTimeout(() => {
              setTyping(false);
            }, 2000);
          });
      }
    } catch (e) {
      console.log('e', e);
      setTimeout(() => {
        setTyping(false);
      }, 2000);
    }
  }, [input]);

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      resetScrollToCoords={{ x: 0, y: 0 }}
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
      scrollEnabled={true}
      enableOnAndroid={true}
      extraScrollHeight={100}
    // extraHeight={Platform.select({ ios: 100, android: 120 })}
    >
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <View style={styles.messagesView}>
          <MessagesView
            messages={messages}
            scrollViewRef={props.scrollViewRef}
            navigation={navigation}
            typing={typing}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 10,
            alignItems: 'center',
            paddingVertical: 20,
          }}
        >
          <TextInput
            multiline
            autoFocus={true}
            onFocus={() => props.setInputFocused(true)}
            onBlur={() => props.setInputFocused(false)}
            style={styles.textInput}
            selectionColor={'#2196F3'}
            onChangeText={text => setInput(text)}
            value={input}
          />
          {typing ? (
            <ActivityIndicator size={'small'} color={'#2196F3'} />
          ) : (
            <CustomButton
              renderIcon={() => <SendSvg />}
              onPress={handleSend}
              style={styles.sendButton}
            />
          )}
        </View>
      </View>
    </KeyboardAwareScrollView>
    // <KeyboardAvoidingView style={{ flex: 1 }}>
    //   <MessagesView
    //     messages={messages}
    //     scrollViewRef={props.scrollViewRef}
    //     navigation={navigation}
    //     typing={typing}
    //   />
    //   {/* <View
    //     style={{
    //       flexDirection: 'row',
    //       justifyContent: 'space-between',
    //       paddingHorizontal: 10,
    //       alignItems: 'center',
    //       paddingVertical: 20,
    //     }}>
    //     <TextInput
    //       multiline
    //       onContentSizeChange={handleContentSizeChange}
    //       autoFocus={true}
    //       onFocus={() => props.setInputFocused(true)}
    //       onBlur={() => props.setInputFocused(false)}
    //       style={{
    //         borderColor: '#2196F3',
    //         backgroundColor: 'white',
    //         color: 'black',
    //         borderRadius: 18,
    //         borderWidth: 2,
    //         flex: 1,
    //         paddingHorizontal: 10,
    //         marginRight: 10,
    //         height: '100%',
    //         paddingTop: 13,
    //       }}
    //       selectionColor={'#2196F3'}
    //       onChangeText={text => setInput(text)}
    //       value={input}
    //     />
    //     {typing ? (
    //       <ActivityIndicator size={'small'} color={'#2196F3'} />
    //     ) : (
    //       <CustomButton
    //         renderIcon={() => <SendSvg />}
    //         // title="Send"
    //         onPress={handleSend}
    //         style={{
    //           backgroundColor: 'white',
    //           borderColor: '#2196F3',
    //           borderRadius: 18,
    //           borderWidth: 2,
    //           width: 50,
    //           height: 50,
    //         }}
    //       />
    //     )}
    //   </View> */}
    //   <TextInput placeholder='ffff' />
    // </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  messagesView: {
    flex: 1,
    paddingHorizontal: 10,
  },
  textInput: {
    borderColor: '#2196F3',
    backgroundColor: 'white',
    color: 'black',
    borderRadius: 18,
    borderWidth: 2,
    flex: 1,
    paddingHorizontal: 10,
    marginRight: 10,
    height: '100%',
    paddingTop: 13,
  },
  sendButton: {
    backgroundColor: 'white',
    borderColor: '#2196F3',
    borderRadius: 18,
    borderWidth: 2,
    width: 50,
    height: 50,
  },
  bubble: {
    padding: 10,
    marginVertical: 10,
    borderRadius: 15,
  }


});

export default StreamedChatScreen;
