import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Send } from 'react-native-gifted-chat';
// import localum from '../utils/localum';
// import ApiMethods from '../services/ApiMethods';
// import { StorageComponent } from '../utils/StorageComponent';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
const CustomSend = (props) => {
    const [freeQuestions, setFreeQuestions] = useState(0);
    const navigation = useNavigation();
    useEffect(() => {
        fetchUserLimits();
    }, []); // Вызываем только при монтировании компонента
    const fetchUserLimits = async () => {
        try {
            //   const apiMethods = await ApiMethods();
            //   const token = await StorageComponent.get('sessionKey');
            //   const limits = await apiMethods.getUserLimits(token);
            //   console.log('Limits ', limits);
            //   if(limits.isPro === true) {
            //     setFreeQuestions(limits.messages);
            //   }else{
            setFreeQuestions(10); // поменять на 0, когда подключаем лимиты с апи
            //   }
        } catch (error) {
            console.error('Error fetching user limits:', error.message);
        }
    };
    useFocusEffect(
        React.useCallback(() => {
            fetchUserLimits();
        }, [])
    );
    const handlePress = () => {
        const inputText = props.text.trim();
        if (inputText === '') {
            if (freeQuestions <= 0) {
                navigation.navigate('UnlockScreen'); // навигация на экран с оплатой
            } else {
                // Отправка сообщения, если есть бесплатные вопросы
                props.onSend([{ text: inputText }], true);
            }
        } else {
            // Отправка сообщения, если inputText не пустой
            props.onSend([{ text: inputText }], true);
        }
    };
    const sendButtonText = freeQuestions <= 0 ? 'Buy Premium' : 'Send'; // localum().BuyPremium : localum().Send; - добавить такие текстовки в локализацю
    return (
        <Send {...props}>
            <TouchableOpacity onPress={handlePress} style={styles.chatSendButtonContainer}>
                <Text style={styles.chatSendButtonText}>{sendButtonText}</Text>
            </TouchableOpacity>
        </Send>
    );
};
export default CustomSend;
const styles = StyleSheet.create({
    chatSendButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    chatSendButtonText: {
        color: '#575FEB',
        fontSize: 14,
        paddingVertical: 30,
        textAlign: 'center',
    },
});