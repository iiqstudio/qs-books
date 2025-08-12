import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import normalize from 'react-native-normalize';
import BottomNav from '../components/BottomNav';
import Header from '../components/Header';
import Quote from '../components/Quote';

function QuestionScreen(props) {
  const navigation = useNavigation();
  const topic = props.route.params.topic;

  return (
    <SafeAreaView
      style={styles.wrapper}>
      <StatusBar
        animated={true}
        backgroundColor="white"
        barStyle={'light-content'}
        showHideTransition={'none'}
        hidden={false}
      />

      <Header navigation={navigation} text={topic.title} />

      <ScrollView
        style={{
          flex: 1,
          width: '100%',
          marginTop: 10,
          paddingHorizontal: 8,
        }}
        showsVerticalScrollIndicator={false}>
        {topic.paragraphs.map((paragraph: any, index: number) => {
          return (
            <View key={index} style={styles.block}>
              <Quote paragraph={paragraph} navigation={navigation} />
            </View>
          );
        })}
      </ScrollView>
      <BottomNav navigation={navigation} currentScreen="Question" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    flex: 1,
    backgroundColor: 'white',
  },
  searchInput: {
    flex: 1,
    color: '#0A0A0A',
    borderRadius: 18,
    marginRight: 10,
    paddingHorizontal: normalize(20),
    backgroundColor: '#f7f7f7',
  },
  block: {
    marginBottom: 0
  }
});

export default QuestionScreen;
