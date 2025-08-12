import React, { useEffect } from 'react';
import {
  ActivityIndicator,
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
import config from '../../config';
import localum from '../../config/localum';
import QuestionsActiveSvg from '../../graphics/svg/questions_active.svg';
import BottomNav from '../components/BottomNav';
import CustomButton from '../components/Button';
import Header from '../components/Header';
const deviceLanguage = config.language;
const tagTitles = config.tagTitles;

// console.log(arrayOfDictTitles);

function TagsScreen(props) {
  const navigation = props.navigation;
  const backButton = props.backButton;
  const [filteredData, setFilteredData] = React.useState(
    // config.topicsData.filter(topic => topic.paragraphs.length > 0),
    // config.topicsData,
    [],
  );
  const [isLoading, setIsLoading] = React.useState(false);
  const [loadingData, setLoadinData] = React.useState(true);

  useEffect(() => {
    setTimeout(() => {
      config.topicsData = config.topicsData.sort((a, b) => {
        return a.localizedTitle.localeCompare(b.localizedTitle, 'ru');
      });
      console.log(
        'origTopicsData on load 2: ' + config.topicsData[0].localizedTitle,
      );
      setFilteredData(config.topicsData);
      setLoadinData(false);
    }, 0);
  }, []);

  const searchFilterFunction = text => {
    if (text.length === 0) {
      // setFilteredData(config.topicsData.filter(topic => topic.paragraphs.length > 0));
      return;
    }
    setIsLoading(true);
    try {
      const newData = config.topicsData.filter(item => {
        const itemData = `${item.localizedTitle.toUpperCase()}`;
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredData(newData);
    } finally {
      setIsLoading(false);
    }
  };

  const loadingElement = loadingData ? (
    <SafeAreaView>
      <ScrollView style={{ paddingHorizontal: 8 }}>
        {tagTitles.map((title, index) => {
          return (
            <View
              key={index}
              style={{
                width: '100%',
                flexDirection: 'row',
                // justifyContent: 'space-between',
                paddingVertical: 10,
                alignItems: 'center',
              }}>
              {/* <QuestionsActiveSvg
                width={normalize(35)}
                height={normalize(35)}
              /> */}
              <ActivityIndicator size="large" color="#0000ff" />
              <Text
                style={{
                  fontSize: normalize(18),
                  color: 'black',
                  marginLeft: 10,
                }}>
                {title}
              </Text>
              {/* <Text>{JSON.stringify(topic.paragraphs.length)}</Text> */}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  ) : (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 10,
        }}>
        <TextInput
          style={styles.searchInput}
          placeholder={localum().SearchTopicsPlaceholder}
          onChangeText={text => searchFilterFunction(text)}
        />
        <CustomButton
          loader={isLoading}
          color="white"
          title={isLoading ? '...' : localum().Go}
          onPress={() => {
            navigation.navigate({
              name: 'Books',
              params: { book: 'Genesis' },
            });
          }}
        />
      </View>
      <ScrollView
        style={{
          flex: 1,
          width: '100%',
          marginTop: 10,
        }}
        showsVerticalScrollIndicator={false}>
        {filteredData.map((topic, index) => {
          return (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate({
                  name: 'Question',
                  params: { topic: topic },
                });
              }}
              key={index}
              style={{
                width: '100%',
                flexDirection: 'row',
                // justifyContent: 'space-between',
                paddingVertical: 10,
                alignItems: 'center',
              }}>
              <QuestionsActiveSvg
                width={normalize(35)}
                height={normalize(35)}
              />
              <Text
                style={{
                  fontSize: normalize(18),
                  color: 'black',
                  marginLeft: 10,
                }}>
                {topic.localizedTitle}
              </Text>
              {/* <Text>{JSON.stringify(topic.paragraphs.length)}</Text> */}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );

  return (
    <SafeAreaView
      style={{
        width: '100%',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 8,
      }}>
      <StatusBar
        animated={true}
        backgroundColor="white"
        barStyle={'light-content'}
        showHideTransition={'none'}
        hidden={false}
      />

      <Header
        navigation={navigation}
        text={localum().TouchPointQuestions}
        backButton={backButton}
      />

      <View style={{ paddingHorizontal: 8, flex: 1 }}>
        {loadingElement}
      </View>
      {/* <BottomNav navigation={navigation} currentScreen="Tags" /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchInput: {
    flex: 1,
    color: '#0A0A0A',
    borderRadius: 18,
    marginRight: 10,
    paddingHorizontal: normalize(20),
    backgroundColor: '#f7f7f7',
    height: '100%'
  },
});

export default TagsScreen;
