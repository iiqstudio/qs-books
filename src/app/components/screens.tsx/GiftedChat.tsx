import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import React, { useState, useCallback, useEffect, useContext } from 'react';
import { SafeAreaView, Dimensions, KeyboardAvoidingView, Linking, Platform, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Bubble, Composer, GiftedChat, MessageText } from 'react-native-gifted-chat';
import normalize from 'react-native-normalize';
import { HeaderContext } from '../HeaderContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CopyIconSVG from '../../../assets/svg/CopyIconSvg';
import ShareIconSVG from '../../../assets/svg/ShareIconSvg';
import localum from '../../../config/localum';

const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;
import HtmlView from 'react-native-htmlview';
import { CustomModal } from '../CustomModal';
import CustomSend from '../CustomSend';
import Clipboard from '@react-native-clipboard/clipboard';
import ApiMethods from '../../../services/ApiMethods';
import { StorageComponent } from '../../../utils/StorageComponent';
import { AppContext } from '../../context/AppProvider';
import { TypingAnimation } from 'react-native-typing-animation';
// import { SafeAreaView } from 'react-native-safe-area-context';

const mockApiMessages = [
    {
        "createdAt": "2024-08-30T07:40:26.364000",
        "failed": null,
        "isUser": false,
        "text": "Когда мы говорим о Боге, часто имеется в виду понятие о высшем или всеведущем существе, которое играет важную роль в религиозных и философских убеждениях. Бог часто рассматривается как творец всего сущего, обладающий всевластием, всемогуществом, всезнанием и вселюбовью. В различных религиях и духовных традициях могут существовать различные представления о Боге, его атрибутах и отношениях с человечеством. Бог может быть представлен как личность, с которой можно общаться и устанавливать связь через молитву и духовные практики. Вера в Бога часто служит источником духовной силы, надежды, утешения и морального руководства для многих людей. Если у вас есть конкретные вопросы о Боге или если вы хотите узнать больше о различных представлениях о Боге в различных религиях, я буду рад обсудить эту тему с вами."
    },
    {
        "createdAt": "2024-08-30T07:40:25.977000",
        "failed": null,
        "isUser": false,
        "text": "Как искусственный интеллект, я знаю о Боге как о понятии, присутствующем во многих верованиях и философских доктринах. Бог обычно рассматривается как высшее духовное существо, которое считается творцом вселенной и источником мудрости, любви и всемогущества. Различные религии и культуры имеют различные представления о Боге и его атрибутах, включая всезнание, всемогущество, милосердие и справедливость. Вера в Бога часто служит источником утешения, морального руководства и вдохновения для миллионов людей по всему миру. Эта тема служит объектом оживленных дискуссий и изучений в рамках религиозной и философской мысли. Если у вас есть какие-то конкретные вопросы о Боге или если вы хотели бы обсудить эту тему подробнее, я готов помочь."
    },
    {
        "createdAt": "2024-08-30T07:40:25.853000",
        "failed": null,
        "isUser": false,
        "text": "Как искусственный интеллект, я обладаю информацией о понятии Бога из текстов и источников, но не имею собственных убеждений или вероисповедания. Обычно Бог рассматривается как высшее духовное существо, творец всего сущего, обладающий всемогуществом и всемогуществом, а также качествами милосердия, справедливости и любви. Религиозные тексты и философские трактаты разных культур содержат различные представления о Боге и его роли в мире и жизни людей. Вера в Бога может служить источником утешения, надежды, мудрости и морального руководства для многих верующих. Если у вас есть конкретные вопросы или темы, которые вас интересуют по поводу Бога или религии в целом, не стесняйтесь задавать. Я постараюсь помочь вам найти информацию или размышлению об этих вопросах."
    }, {
        "createdAt": "2024-08-30T07:40:25.531000",
        "failed": null,
        "isUser": false,
        "text": "Бог - это понятие о Высшем Существе, которое широко представлено в различных религиозных учениях и философии. В различных верованиях и культурах Бог рассматривается как творец всего сущего, всемогущий и вселюбящий существо, которое играет ключевую роль в мироздании и жизни людей. Представление о Боге может включать атрибуты, такие как всезнание, всемогущество, милосердие и любовь. Вера в Бога может быть источником духовной силы, надежды и морального руководства для верующих. Богословие и философия занимаются изучением природы Бога, его характеристик и роли в мире. Как искусственный интеллект, я обладаю информацией о понятии Бога из различных источников и могу обсудить эту тему с вами, если вам интересно узнать больше."
    },
    {
        "createdAt": "2024-08-30T07:40:24.872000",
        "failed": null,
        "isUser": false,
        "text": "Понятие о Боге - это одно из наиболее обсуждаемых и загадочных вопросов в истории человечества. В различных религиозных и философских учениях Бог представлен как высшее духовное существо, которое является творцом и управителем вселенной. Бог обычно ассоциируется с атрибутами всемогущего, всеведущего, вселюбящего и всепрощающего. Вера в Бога может служить источником духовной силы, моральных норм и вдохновения для многих людей. Представления о Боге могут различаться в разных религиях и культурах, и у каждого человека могут быть свои уникальные представления о том, что такое Бог и как связан он с миром и человечеством."
    },
    {
        "createdAt": "2024-08-30T07:40:21.370000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    },
    {
        "createdAt": "2024-08-30T07:40:21.251000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    },
    {
        "createdAt": "2024-08-30T07:40:21.097000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    },
    {
        "createdAt": "2024-08-30T07:40:21.030000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    }, {
        "createdAt": "2024-08-30T07:40:20.983000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    },
    {
        "createdAt": "2024-08-30T07:40:18.389000",
        "failed": null,
        "isUser": false,
        "text": "Бог - это понятие о Высшем Существе, которое широко распространено в различных религиозных и философских традициях. Описание Бога может варьироваться в зависимости от вероучения: в христианстве Бог рассматривается как Творец всего сущего, Отец Небесный, в исламе - как Аллах, в иудаизме - как Господь Бог Авраама, Исаака и Иакова. Бог обычно приписывают атрибуты всемогущего, всеведущего, всемилосердного и всепрощающего. Вера в Бога может быть источником надежды, утешения, мудрости и моральных ценностей для многих людей. Представление о Боге может также подразумевать духовное общение через молитву, богослужения и духовные практики. Если у вас есть конкретные вопросы о Боге или его роли в мире, буду рад помочь дать дополнительную информацию."
    },
    {
        "createdAt": "2024-08-30T07:40:17.536000",
        "failed": null,
        "isUser": false,
        "text": "Бог – это понятие о Высшем Существе, которое широко представлено в различных религиозных и философских традициях. В различных верованиях и культурах Бог рассматривается как творец всего сущего, всемогущий и вселюбящий существо, которое играет ключевую роль в мироздании и жизни людей. Представление о Боге может включать атрибуты, такие как всезнание, всемогущество, милосердие и любовь. Вера в Бога может быть источником духовной силы, надежды и морального руководства для верующих. Богословие и философия занимаются изучением природы Бога, его характеристик и роли в мире. Как искусственный интеллект, я обладаю информацией о понятии Бога из различных источников и могу обсудить эту тему с вами, если вам интересно узнать больше."
    },
    {
        "createdAt": "2024-08-30T07:40:16.888000",
        "failed": null,
        "isUser": false,
        "text": "Бог - это понятие о Высшем Существе, которое широко представлено в различных религиозных учениях и философии. В разных религиях Богом считается творец всего сущего, всемогущий и всеведущий духовный существо, которое наблюдает за каждым из нас и управляет вселенной. Религиозные учения также приписывают Богу такие качества как справедливость, милосердие, любовь и мудрость. Для многих людей вера в Бога служит основой для духовного роста, моральных убеждений и поиска смысла жизни. Вера в Бога может быть источником вдохновения, утешения и надежды, а также ориентиром для моральных принципов и нравственного поведения. Если у вас есть какие-то конкретные вопросы о Боге или если вы хотите обсудить эту тему более подробно, я готов помочь."
    },
    {
        "createdAt": "2024-08-30T07:40:16.803000",
        "failed": null,
        "isUser": false,
        "text": "Бог - это понятие о Высшем Существе, которое широко представлено в различных религиозных культурах и философских системах. В различных религиях Бог часто рассматривается как творец мира, всесильный и всемогущий, обладающий атрибутами любви, милосердия, мудрости и справедливости. Вера в Бога может играть важную роль в духовной жизни верующих, предоставляя им опору, надежду и направление. Представления о Боге и его роли в мире могут различаться в зависимости от вероучения и культурного контекста. Это очень глубокая и сложная тема, которая исследуется и обсуждается в различных философских и религиозных текстах. Если у вас есть конкретные вопросы о Боге или если вас интересует какой-то определенный аспект этой темы, не стесняйтесь спрашивать, и я постараюсь помочь."
    },
    {
        "createdAt": "2024-08-30T07:40:16.391000",
        "failed": null,
        "isUser": false,
        "text": "Бог - это одно из наиболее обсуждаемых и загадочных понятий, и его трактовка различается в различных религиозных и философских учениях. Бог обычно представлен как высшее духовное существо, творец всего сущего, всемогущий и всеведущий. В различных верованиях Бог воспринимается как источник милосердия, любви и мудрости, который управляет судьбой вселенной и человечества. Вера в Бога может служить источником духовной силы, надежды и утешения для многих людей. Представления о Боге могут быть индивидуальными и формироваться под воздействием культуры, общества и личного опыта. Если у вас есть интерес к конкретным аспектам или учениям о Боге, я могу поделиться более подробной информацией на эту тему."
    },
    {
        "createdAt": "2024-08-30T07:40:16.213000",
        "failed": null,
        "isUser": false,
        "text": "Бог - это понятие о высшем духовном существе, которое присутствует во многих религиозных традициях и убеждениях. В различных религиях и философских системах Бог рассматривается как творец вселенной, источник добра и мудрости. Описание Бога может включать атрибуты всемогущего, всеведущего и вселюбящего существа. Вера в Бога часто служит основой духовной практики, моральных установок и поиска смысла жизни для многих людей. Представление о Боге может отличаться в различных культурах и религиях, и каждый человек может иметь свое собственное представление о том, что такое Бог и как он связан с миром и человечеством."
    },
    {
        "createdAt": "2024-08-30T07:40:12.776000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    },
    {
        "createdAt": "2024-08-30T07:40:12.583000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    },
    {
        "createdAt": "2024-08-30T07:40:12.480000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    },
    {
        "createdAt": "2024-08-30T07:40:12.355000",
        "failed": null,
        "isUser": true,
        "text": "Что ты знаешь о Боге?"
    }]

export function Chat() {
    const [messages, setMessages] = useState([]);
    const navigation = useNavigation();
    const { setTitleHeader, setBackBtn } = useContext(HeaderContext);
    const { setIsclickedFrom, setClickedFromChatId }: any = useContext(AppContext);
    const [inputText, setInputText] = useState('');
    const [isLoadingEarlier, setIsLoadingEarlier] = useState(false);
    const [offset, setOffset] = useState(0);
    const [resendModalVisible, setResendModalVisible] = useState(false);
    const [messageToResend, setMessageToResend] = useState(null);
    const [freeQuestions, setFreeQuestions] = useState(0);
    const [errorBubbleText, setErrorBubbleText] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isTyping, setIsTyping] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const [messagesTest, setMessagesTest] = useState([]);
    console.log('isTyping ===>>>>', isTyping)
    const route = useRoute();


    // ApiMethods({ text: inputText }).sendMessage
    //     .then(response => console.log('response', response))
    //     .catch(err => console.log('err', err));

    // ApiMethods().getMessages
    //     .then(response => console.log('response get', response))
    //     .catch(err => console.log('err', err));

    const linkToScreenMap = { // Отвечает за переход на экран оплаты или на экран с контентом по клику на триггер (кнопка, ссылка и тд) сообщения в чате
        'Ideas': {
            screen: 'IdeasScreen',
            categoryKey: 'initialCategory', // Key to pass the category ID
        },
        'Buying': {
            screen: 'UnlockScreen',
        },
    };

    useEffect(() => {
        setBackBtn(false); // Выключаем кнопку назад из хедера
    }, []);

    useFocusEffect(
        useCallback(() => {
            initializeChat(); // Инициализация чата (подгрузка сообщений)
        }, [])
    );

    const initializeChat = async () => {
        try {
            setIsInitialized(false);  // Устанавливаем false в начале инициализации
            await fetchUserLimits(); // Добавить запрос с сервера на лимиты бесплатных сообщений
            await fetchAndSaveMessages(); // Запрос n сообщений и их кеширование
            // setTitleHeader(localum().AppName);
            const storedMessages = await loadMessagesFromStorage();
            const undeliveredMessages = await getUndeliveredMessages();
            const allMessages = [...undeliveredMessages, ...storedMessages];
            allMessages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
            await saveMessagesToStorage(allMessages);
            setMessages(allMessages);
        } catch (error) {
            console.error('Error in initializing chat:', error);
            const storedMessages = await loadMessagesFromStorage();
            setMessages(storedMessages);
        } finally {
            setIsInitialized(true);  // Устанавливаем true после завершения инициализации
        }
    };
    const fetchAndSaveMessages = async () => {
        // ToDo: добавить методы запроса сообщений на сервер
        try {
            // const storedMessages = await loadMessagesFromStorage();
            // setMessages(storedMessages);
            // const limit = 10;
            // const apiMethods = ApiMethods().getMessages
            //     .then(response => setMessagesTest(response))
            //     .catch(err => console.log('err', err));
            // const token = await StorageComponent.get('sessionKey');
            // const fetchedMessages = await apiMethods.getAllMessages(token, limit, offset);

            // const fetchedMessages = messagesTest;
            // const formattedNewMessages = formatMessages(messagesTest?.messages);
            // console.log('fetchedMessages', fetchedMessages.messages)
            // await saveMessagesToStorage(formattedNewMessages);
            // setMessages(formattedNewMessages);
        } catch (error) {
            console.error('Error fetching messages:', error);
            const storedMessages = await loadMessagesFromStorage();
            setMessages(storedMessages);
        }
    };

    const fetchUserLimits = async () => {
        try {
            // const apiMethods = await ApiMethods();
            // const token = await StorageComponent.get('sessionKey');
            // console.log('Token', token);
            // const limits = await apiMethods.getUserLimits(token);
            // console.log('Limits ', limits);
            // if (limits.isPro) {
            //     setFreeQuestions(limits.messages);
            // } else {
            //     setFreeQuestions(0);
            //     setErrorBubbleText(limits.alertText || localum().notPaid);//TODO: локализация not paid
            // }
        } catch (error) {
            console.error('Error fetching user limits:', error.message);
        } finally {
            // setIsLoading(false);
        }
    };


    const onSend = useCallback(async (newMessages = []) => {
        if (inputText.trim() === '') {
            console.log('Cannot send message: input is empty');
            return;
        }

        const userMessage = {
            _id: Math.round(Math.random() * 1000000),
            text: inputText,
            user: {
                _id: 1,
                name: 'User',
            },
            createdAt: new Date()
        };

        setMessages(previousMessages => GiftedChat.append(previousMessages, [userMessage]));
        setInputText('');
        setIsTyping(true);

        try {
            const response = await ApiMethods({ text: inputText }).sendMessage;
            const botMessage = {
                _id: Math.round(Math.random() * 1000000),
                text: response.text,
                user: {
                    _id: 2,
                    name: 'Bot',
                },
                createdAt: new Date()
            };

            setMessages(previousMessages => GiftedChat.append(previousMessages, [botMessage]));
        } catch (err) {
            console.log('err', err);
        }
        finally {
            setIsTyping(false)
        }
    }, [inputText]);

    const formatMessages = (apiMessages: any[]) => {
        return mockApiMessages.map(msg => ({
            _id: msg.createdAt,
            // text: `<div>${msg.text}</div>`,
            text: msg.text,
            user: {
                _id: msg.isUser ? 1 : 2,
                avatar: null,
            },
        }));
    };

    const copyToClipboard = (text: string) => {
        const cleanedText = text.replace(/<[^>]*>/g, '');
        Clipboard.setString(cleanedText);//TODO: Clipboard заменить на библиотеку
    };
    const shareMessage = async (text: any) => {
        try {
            await Share.share({
                message: text,
            });
        } catch (error) {
            if (error && error.message) {
                console.error(error.message);
            }
        }
    };
    // eslint-disable-next-line @typescript-eslint/no-shadow
    const saveMessagesToStorage = async (messages: any[]) => {
        try {
            const sortedMessages = messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            const latestMessages = sortedMessages.slice(0, 10);
            const finalMessages = latestMessages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
            const jsonString = JSON.stringify(finalMessages);
            await AsyncStorage.setItem('chatHistory', jsonString);
            console.log('Latest 10 messages saved to storage');
        } catch (error) {
            console.error('Error saving messages to storage:', error);
        }
    };
    const saveUndeliveredMessage = async (message: { _id?: number; text?: any; user?: { _id: number; name: string; }; status: any; createdAt?: Date; }) => {
        try {
            const undeliveredMessages = await AsyncStorage.getItem('undeliveredMessages');
            let messages = undeliveredMessages ? JSON.parse(undeliveredMessages) : [];
            message.status = 'not_sent';
            messages.push(message);
            await AsyncStorage.setItem('undeliveredMessages', JSON.stringify(messages));
            console.log('Undelivered message saved:', message);
        } catch (error) {
            console.error('Error saving undelivered message:', error);
        }
    };
    const getUndeliveredMessages = async () => {
        try {
            const undeliveredMessages = await AsyncStorage.getItem('undeliveredMessages');
            return undeliveredMessages ? JSON.parse(undeliveredMessages) : [];
        } catch (error) {
            console.error('Error getting undelivered messages:', error);
            return [];
        }
    };
    const removeUndeliveredMessage = async (messageId: any) => {
        try {
            const undeliveredMessages = await AsyncStorage.getItem('undeliveredMessages');
            if (undeliveredMessages) {
                let messages = JSON.parse(undeliveredMessages);
                messages = messages.filter(msg => msg._id !== messageId);
                await AsyncStorage.setItem('undeliveredMessages', JSON.stringify(messages));
            }
        } catch (error) {
            console.error('Error removing undelivered message:', error);
        }
    };
    const loadEarlierMessages = async () => {
        setIsLoadingEarlier(true);
        try {
            // const newOffset = offset + 10;
            // const limit = 10;
            // const apiMethods = await ApiMethods();
            // const token = await StorageComponent.get('sessionKey');
            // const fetchedMessages = await apiMethods.getAllMessages(token, limit, newOffset);
            // const formattedNewMessages = formatMessages(fetchedMessages);
            // setMessages(previousMessages => GiftedChat.prepend(previousMessages, formattedNewMessages));
            // setOffset(newOffset);
        } catch (error) {
            console.error('Error loading earlier messages:', error);
        } finally {
            setIsLoadingEarlier(false);
        }
    };
    const loadMessagesFromStorage = async () => {
        try {
            const storedMessages = await AsyncStorage.getItem('chatHistory');
            if (storedMessages) {
                return JSON.parse(storedMessages);
            }
            return [];
        } catch (error) {
            console.error('Error loading messages from storage:', error);
            await AsyncStorage.removeItem('chatHistory');
            return [];
        }
    };
    const handleResend = async () => {
        console.log('Resending message:', messageToResend);
        if (messageToResend) {
            setResendModalVisible(false);
            try {
                // Создаем новое сообщение с обновленным ID и временем
                const newMessage = {
                    ...messageToResend,
                    _id: Math.round(Math.random() * 1000000), // Генерируем новый ID
                    status: 'sending', // Устанавливаем статус 'sending'
                    createdAt: new Date(), // Обновляем время отправки
                };
                // Удаляем старое сообщение и добавляем новое
                setMessages(prevMessages => [
                    newMessage,
                    ...prevMessages.filter(msg => msg._id !== messageToResend._id),
                ]);
                setIsTyping(true);
                // Отправляем сообщение на сервер
                // const apiMethods = await ApiMethods();
                // const token = await StorageComponent.get('sessionKey');
                // const messageResult = await apiMethods.sendMessage(token, newMessage.text);
                // // Обновляем сообщение после успешной отправки
                // if (messageResult.userMessageId && messageResult.id) {
                //     setMessages(prevMessages => prevMessages.map(msg =>
                //         msg._id === newMessage._id
                //             ? { ...msg, _id: messageResult.userMessageId, status: 'sent' }
                //             : msg
                //     ));
                //     // Добавляем ответ бота
                //     const botMessage = {
                //         _id: messageResult.id,
                //         text: `<div>${messageResult.text}</div>`,
                //         user: {
                //             _id: 2,
                //             avatar: null,
                //         },
                //         userMessageId: messageResult.userMessageId,
                //         createdAt: new Date(),
                //     };
                //     setMessages(prevMessages => [botMessage, ...prevMessages]);
                // }
                setIsTyping(false);
                // Удаляем сообщение из недоставленных
                await removeUndeliveredMessage(messageToResend._id);
            } catch (error) {
                console.error('Error resending message:', error);
                // Обновляем статус сообщения на 'not_sent' в случае ошибки
                setMessages(prevMessages => prevMessages.map(msg =>
                    msg._id === newMessage._id
                        ? { ...msg, status: 'not_sent' }
                        : msg
                ));
            }
        }
    };
    const handleDelete = async () => {
        if (messageToResend) {
            setMessages(prevMessages => prevMessages.filter(msg => msg._id !== messageToResend._id));
            await removeUndeliveredMessage(messageToResend._id);
            setResendModalVisible(false);
        }
    };
    const renderTime = () => {
        return null;  // Скрываем время сообщения
    };

    const RenderTyping = () => {
        return (
            <View style={styles.typingContainer}>
                <Text style={styles.typingText}>...</Text>
            </View>
        );
    };

    const renderMessage = (props: any) => {
        const { currentMessage } = props;
        let messageText = currentMessage.text;
        // console.log('messageText', messageText)

        const isBotMessage = currentMessage.user._id === 2;
        const containsLink = /<a\s+href="([^"]*)">/i.test(messageText);

        if (containsLink) {
            // извлечения ID из ссылки
            const linkRegex = /<a\s+href="([^"]*)">([^<]*)<\/a>/gi;
            const matches = [...messageText.matchAll(linkRegex)];

            matches.forEach(match => {
                const id = match[1]; // ID из ссылки
                setIsclickedFrom('Chat')
                setClickedFromChatId(id)
            });

            return (
                <HtmlView
                    value={messageText}
                    stylesheet={{
                        a: { color: 'blue', fontSize: 15, padding: 10, textDecorationLine: 'underline', display: 'inline' },
                        b: { fontWeight: 'bold', fontSize: 15, padding: 10, display: 'inline' },
                        h1: { fontWeight: 'bold', display: 'inline' },
                        p: { fontSize: 15, padding: 10, display: 'inline' },
                        span: { fontSize: 15, padding: 0, margin: 0 },
                        div: {
                            fontSize: 15,
                            padding: 10,
                            display: 'inline',
                            color: isBotMessage ? 'black' : 'white', // условие для изменения цвета
                        },
                        br: { display: 'none' },
                    }}
                    onLinkPress={(url) => {
                        if (url.startsWith('inside:')) {
                            const [linkKeyWithParams, queryParams] = url.split('?');
                            const linkKey = linkKeyWithParams.replace('inside:', '');
                            const { screen: screenName, categoryKey } = linkToScreenMap[linkKey] || {};

                            const params = {};
                            if (queryParams) {
                                queryParams.split('&').forEach((param) => {
                                    const [key, value] = param.split('=');
                                    params[key] = decodeURIComponent(value);
                                });
                            }
                            const categoryId = params.categoryId;
                            if (screenName) {
                                setIsTyping(false);
                            } else {
                                console.warn(`No screen mapped for key: ${linkKey}`);
                            }
                        } else {
                            // Обрабатываем обычные ссылки с ID
                            const id = url; // Здесь предполагается, что url содержит ID
                            console.log('Navigating to ID:', id);
                            navigation.navigate('TestScreen')
                        }
                    }}
                />
            );
        }

        return <MessageText {...props} currentMessage={{ ...currentMessage, text: messageText }} />;
    };


    // const renderMessage = (props: any) => {
    //     const { currentMessage } = props;
    //     let messageText = currentMessage.text;
    //     console.log('messageText', messageText)
    //     const isBotMessage = currentMessage.user._id === 2;
    //     if (messageText.includes('<n>')) {
    //         messageText = messageText.split('<n>').join('\n');
    //     }
    //     const containsHtml = /<\/?[a-z][\s\S]*>/i.test(messageText);
    //     if (containsHtml) {
    //         return (
    //             <HtmlView
    //                 value={messageText}
    //                 stylesheet={{
    //                     a: { color: 'blue', fontSize: 15, padding: 10, textDecorationLine: 'underline', display: 'inline' },
    //                     b: { fontWeight: 'bold', fontSize: 15, padding: 10, display: 'inline' },
    //                     h1: { fontWeight: 'bold', display: 'inline' },
    //                     p: { fontSize: 15, padding: 10, display: 'inline' },
    //                     span: { fontSize: 15, padding: 10, display: 'inline' },
    //                     div: {
    //                         fontSize: 15,
    //                         padding: 10,
    //                         display: 'inline',
    //                         color: isBotMessage ? 'black' : 'white', // условие для изменения цвета
    //                     },
    //                     br: { display: 'none' },
    //                 }}
    //                 onLinkPress={(url) => {
    //                     if (url.startsWith('inside:')) {
    //                         const [linkKeyWithParams, queryParams] = url.split('?');
    //                         const linkKey = linkKeyWithParams.replace('inside:', '');
    //                         const { screen: screenName, categoryKey } = linkToScreenMap[linkKey] || {};
    //                         // Manual parsing of query parameters
    //                         const params = {};
    //                         if (queryParams) {
    //                             queryParams.split('&').forEach((param) => {
    //                                 const [key, value] = param.split('=');
    //                                 params[key] = decodeURIComponent(value);
    //                             });
    //                         }
    //                         const categoryId = params.categoryId;
    //                         if (screenName) {
    //                             // navigation.navigate(screenName, { [categoryKey]: categoryId });
    //                             setIsTyping(false);
    //                         } else {
    //                             console.warn(`No screen mapped for key: ${linkKey}`);
    //                         }
    //                     } else {
    //                         Linking.openURL(url);
    //                     }
    //                 }}
    //             />
    //         );
    //     }
    //     return <MessageText {...props} currentMessage={{ ...currentMessage, text: messageText }} />;
    // };

    const renderBubble = (props: any) => {
        const { currentMessage, position } = props;
        const { status, text } = currentMessage;
        const isBotMessage = position === 'left';
        let bubbleStyle = {};
        if (status === 'not_sent') {
            bubbleStyle = styles.notDeliveredText;
        }
        return (
            <View style={styles.container}>
                <View style={styles.bubbleWrapper}>
                    <Bubble
                        {...props}
                        wrapperStyle={{
                            left: {
                                backgroundColor: '#F0F0F0',
                                marginLeft: 0,
                                padding: 5,
                            },
                            right: {
                                backgroundColor: '#575FEB',
                                marginRight: 0,
                                padding: 5,
                                ...(status === 'not_sent' && styles.redBorder),
                                ...bubbleStyle,
                            },
                        }}
                        textStyle={{
                            left: {
                                color: '#000',
                                ...styles.messageText,
                            },
                            right: {
                                color: '#FFF',
                                ...styles.messageText,
                            },
                        }}
                        textProps={{
                            onPress: () => {
                                if (status === 'not_sent') {
                                    setMessageToResend(currentMessage);
                                    setResendModalVisible(true);
                                }
                            },
                        }}
                    />
                </View>
                {status === 'not_sent' && (
                    // <Text style={styles.notDeliveredText}>{localum().Resend}</Text>
                    <Text style={styles.notDeliveredText}>{'Resend'}</Text>
                )}
                <View
                    style={[
                        isBotMessage ? styles.botButtonAlignment : styles.userButtonAlignment,
                    ]}
                >
                    <TouchableOpacity onPress={() => copyToClipboard(text)} style={[styles.iconButton, { marginRight: 5 }]}>
                        <CopyIconSVG />
                        <Text style={styles.iconButtonText}>{localum().Copy}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => shareMessage(text)} style={styles.iconButton}>
                        <ShareIconSVG />
                        <Text style={styles.iconButtonText}>{localum().Share}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView style={styles.keyboardAvoidingView}>
                <GiftedChat
                    messages={messages.filter((message, index, self) =>
                        index === self.findIndex((t) => t._id === message._id)
                    )}
                    onSend={newMessages => onSend(newMessages)}
                    user={{ _id: 1 }}
                    minInputToolbarHeight={40}
                    messagesContainerStyle={{ backgroundColor: 'white' }}
                    text={inputText}
                    onInputTextChanged={text => setInputText(text)}
                    // placeholder={isInitialized ? (localum().Placeholder) : localum().Loading}
                    placeholder={isInitialized ? 'Тестовый placeholder' : 'loading...'}
                    isTyping={isTyping}
                    renderSend={props => <CustomSend {...props} disabled={!isInitialized || isLoading || isTyping} />}
                    renderComposer={props => (
                        <Composer
                            {...props}
                            text={inputText}
                            textInputStyle={styles.textInputCentered}
                            onTextChanged={text => setInputText(text)}
                            disabled={!isInitialized || isLoading}
                        />
                    )}
                    alwaysShowSend={true}
                    renderBubble={renderBubble}
                    renderTime={renderTime}
                    renderMessageText={renderMessage}
                    renderFooter={() => (
                        <View style={{ marginBottom: 35 }}>
                            {isTyping && (
                                <View style={styles.typingAnimation}>
                                    <TypingAnimation
                                        dotColor="#000"
                                    />
                                </View>
                            )}
                            {/* <View style={styles.chatFooterWrapper}>
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={styles.chatCustomFooterContainer}>
                                </ScrollView>
                            </View> */}
                        </View>
                    )}
                    loadEarlier={true}
                    onLoadEarlier={loadEarlierMessages}
                    isLoadingEarlier={isLoadingEarlier}
                    infiniteScroll
                />
                <CustomModal
                    isVisible={resendModalVisible}
                    onClose={() => setResendModalVisible(false)}
                    position="bottom"
                    // text={localum().Resend}
                    text={'Resend'}
                    // description={localum().NotSentDesc}
                    description={'NotSentDesc'}
                    onConfirm={handleResend}
                    // btnText={localum().ResendBtnText}
                    // btnText='ResendBtnText'
                    onDelete={handleDelete}
                    // deleteBtnText={localum().DeleteBtnText}
                    deleteBtnText={'DeleteBtnText'}
                />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );

}

export default Chat;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    keyboardAvoidingView: {
        flex: 1,
        backgroundColor: '#fff',
        paddingBottom: 30,
    },
    chatFooterWrapper: {
        width: '100%',
        backgroundColor: '#fff',
    },
    chatCustomFooterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: screenWidth > 800 ? 10 : 0,
    },
    botButtonAlignment: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginTop: 5,
        flexDirection: 'row',
        marginBottom: 10,
    },
    userButtonAlignment: {
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginTop: 5,
        flexDirection: 'row',
        marginBottom: 10,
    },
    typingContainer: {
        padding: 10,
        backgroundColor: 'white',
        borderRadius: 15,
        marginLeft: 10,
        marginBottom: 10,
    },
    typingText: {
        color: '#000',
        fontSize: 16,
    },
    iconButton: {
        borderColor: '#575FEB',
        borderWidth: 1,
        borderRadius: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 5,
        paddingVertical: 3,
    },
    iconButtonImage: {
        width: screenWidth > 800 ? 24 : 7,
        height: screenWidth > 800 ? 24 : 10,
        backgroundColor: 'red',
        // Другие стили по необходимости
    },
    iconButtonText: {
        color: '#575FEB',
        fontSize: screenWidth > 800 ? 13 : 11,
        textAlign: 'center',
        paddingLeft: 5,
    },
    chatInputButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    chatCustomButton: {
        width: 'auto',
        height: screenWidth > 800 ? 30 : 37,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        borderColor: '#575FEB',
        borderWidth: 1,
        marginHorizontal: screenWidth > 800 ? 10 : 5,
        marginVertical: screenWidth > 800 ? 0 : 5,
        paddingHorizontal: 15,
        paddingVertical: screenWidth > 800 ? 0 : 5,
        marginBottom: screenWidth > 800 ? 0 : 10,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.4,
                shadowRadius: 4,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    chatCustomButtonText: {
        color: '#575feb',
        fontSize: screenWidth > 800 ? normalize(8) : normalize(16),
        textAlign: 'center',
    },
    chatSendButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    textInputCentered: {
        textAlignVertical: 'center', // Вертикальное центрирование текста
    },
    chatSendButtonText: {
        color: '#575FEB',
        fontSize: 14,
        paddingVertical: 30,
        textAlign: 'center',
    },
    chatInputToolbarContainer: {
        backgroundColor: 'white',
        borderTopColor: '#000',
        borderTopWidth: 1,
        borderRadius: 20,
        marginHorizontal: screenWidth > 375 ? 15 : 5,
        borderWidth: 1,
        borderColor: '#000',
        paddingVertical: 5,
        minHeight: screenWidth > 375 ? screenHeight * 0.06 : screenHeight * 0.07,
        maxHeight: screenHeight * 0.15, // Ограничиваем максимальную высоту
        width: screenWidth > 375 ? screenWidth * 0.82 : screenWidth * 0.82,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: screenWidth > 375 ? 10 : 15,
    },
    chatWrapper: {
        justifyContent: 'space-between',
        backgroundColor: 'white',
        paddingTop: 5,
        height: screenWidth > 375 ? screenHeight * 0.06 : screenHeight * 0.07,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: screenWidth > 375 ? 10 : 15,
    },
    chatComposer: {
        borderRadius: 20,
        paddingLeft: 10,
        paddingRight: 10,
    },
    chatUserNameText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
        paddingHorizontal: 10,
    },
    chatTimeStamp: {
        fontSize: 12,
        color: '#aaa',
        textAlign: 'center',
    },
    bubbleWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',// Для выравнивания сообщений пользователя вправ
        maxWidth: '100%',
    },
    notPaidIconContainer: {
        position: 'absolute',
        zIndex: 1,
    },
    notDeliveredText: {
        color: 'red',
        fontSize: 14,
        alignSelf: 'flex-end',
        marginBottom: 10,
    },
    sendingText: {
        color: '#D6D6D6',
        fontSize: 14,
        alignSelf: 'flex-end',
        marginBottom: 10,
    },
    deliveredText: {
        color: '#575FEB',
        fontSize: 14,
        alignSelf: 'flex-end',
        marginBottom: 10,
    },
    errorTip: {
        color: 'red',
        fontSize: 12,
        alignSelf: 'flex-end', // Выравнивание текста ошибки вправо
        marginTop: 4, // Отступ от иконки/сообщения
    },
    redBorder: {
        backgroundColor: 'red',
        borderRadius: 15,
    },
    redText: {
        backgroundColor: 'red',
    },
    messageText: {
        fontSize: 16,
        lineHeight: 20,
        marginHorizontal: 10,
        marginVertical: 5,
    },
    leftText: {
        color: '#000',
    },
    rightText: {
        color: '#FFF',
    },
    typingAnimation: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginRight: 25
    }
});

