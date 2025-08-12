import React from 'react';
import { StyleSheet, View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../Header';
import topicData from '../../../data/topics.json';

export default function IIQuestionsScreen() {
    const navigation = useNavigation();
    const route = useRoute();

    const { topic }: any = route.params;
    const incomeTopic = topicData.find(item => item.topc_name === topic);
    const questions = incomeTopic?.topic_questions;

    const onQuestionBlockClick = (question: string) => {
        navigation.navigate({
            name: 'Chat',
            params: {
                context: question,
                bookmark: '',
            },
        });
    }

    return (
        <SafeAreaView style={styles.wrapper}>
            <Header navigation={navigation} />
            <ScrollView style={styles.content}>
                <View style={styles.questionsBlock}>
                    {questions?.map((question: any) => (
                        <TouchableOpacity
                            key={question.q_id}
                            style={styles.question}
                            onPress={() => onQuestionBlockClick(question.question)}
                        >
                            <Text style={styles.questionText}>{question.question}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    scrollViewContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    content: {
        padding: 10,
        backgroundColor: '#ffffff',
    },
    question: {
        borderBottomColor: '#2F80ED',
        borderBottomWidth: 1,
        marginBottom: 10,
        paddingVertical: 15
    },
    questionText: {
        fontSize: 15,
        lineHeight: 18.15,
        fontWeight: '400',
        paddingVertical: 10
    },
    questionsBlock: {
        padding: 10,
    }
});