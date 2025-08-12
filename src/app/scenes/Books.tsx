import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import Collapsible from 'react-native-collapsible';

import normalize from 'react-native-normalize';
import config from '../../config';
import localum from '../../config/localum';
import DownSvg from '../../graphics/svg/down_black.svg';
import UpSvg from '../../graphics/svg/up_black.svg';
import Header from '../components/Header';
import Quote from '../components/Quote';

function TopicItem(props: any) {
  const { collapsed, lines, onClick, header, currentHeader, isLoading = false } = props;
  const [isCollapsed, setIsCollapsed] = useState(collapsed);

  return (
    <View style={styles.topicItemView}>
      <TouchableOpacity
        onPress={() => {
          setIsCollapsed(!isCollapsed);
        }}>
        <View style={styles.topicTitle}>
          <Text style={styles.topicTitleText}>{header}</Text>

          {isLoading ? (
            <ActivityIndicator size="small" color="#2196F3" />
          ) : isCollapsed ? (
            <DownSvg />
          ) : (
            <UpSvg />
          )}
        </View>
      </TouchableOpacity>

      {!isCollapsed && (
        <View style={styles.container}>
          {lines.map((line: string, index: number) => {
            return (
              <Collapsible collapsed={isCollapsed} key={index}>
                <TouchableOpacity
                  onPress={onClick ? onClick : () => console.log('line', line)}>
                  <View style={styles.topicItemLineView}>
                    <View style={styles.square}>
                      <Text style={styles.squareText}>{index + 1}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Collapsible>
            );
          })}
        </View>
      )}
    </View>
  );
}


function BooksScreen(props: any) {
  const [books, setBooks] = useState([]);

  const trySearch = (searchQuery: any) => {
    if (searchQuery.trim() === '') return false;

    const filteredBooks = config.book
      .map((book: any) => {
        if (
          book.name?.toLowerCase().includes(searchQuery) ||
          book.abbrev?.toLowerCase().includes(searchQuery)
        ) {
          return book;
        } else {
          let filteredChapters = book.chapters.map(chapter =>
            chapter.filter(verse => verse.toLowerCase().includes(searchQuery)),
          );

          // Remove chapters with no matching verses
          filteredChapters = filteredChapters.filter(
            chapter => chapter.length > 0,
          );

          // Only return the book if there is at least one chapter with matching verses
          if (filteredChapters.length > 0) {
            return { ...book, chapters: filteredChapters };
          }
        }
      })
      .filter(Boolean); // Remove null/undefined entries
    setBooks(filteredBooks);

    return filteredBooks.length > 0;
  };

  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const searchQuery = (props.route.params?.searchQuery ?? '').toLowerCase();

    const fetchData = () => {
      setTimeout(() => {
        if (searchQuery.trim() !== '') {
          if (!!trySearch(searchQuery)) {
            // ...
            console.log('books', books.length);
          }
        } else {
          setBooks(config.book);
        }
        setIsLoading(false);
      }, 1000);
    };
    fetchData();

  }, []);


  const BookQuote = (props: any) => {
    // random:

    const paragraph = Math.floor(Math.random() * props.book.chapters.length);
    const line = Math.floor(
      Math.random() * props.book.chapters[paragraph].length,
    );
    const bookmark = paragraph + 1 + ':' + (line + 1);
    return (
      <View>
        <Quote
          navigation={props.navigation}
          paragraph={{
            bookmark: bookmark,
            short_name: props.book.abbrev,
            full_name: props.book.name,
            original: props.book.name + ' ' + bookmark,
          }}
        />
      </View>
    );
  };

  const loadingElement = isLoading ? (
    <ScrollView
      style={{ paddingHorizontal: 20, marginTop: 20, flex: 1 }}
      scrollEnabled={true}
      horizontal={false}
      showsVerticalScrollIndicator={false}>
      <View>
        {
          // map the dict values:
          Object.values(config.titles).map((title, index) => {
            return (
              <TopicItem
                collapsed={index !== 0}
                key={index}
                isLoading={true}
                header={title}
                lines={[]}
              />
            );
          })
        }
      </View>
    </ScrollView>
  ) : books.length == 0 ? (
    <View
      style={{
        flex: 1,
        width: '100%',
        flexDirection: 'column',
      }}>
      <Text style={{ textAlign: 'center', color: 'black' }}>
        {localum().NoBooksFound}
      </Text>
      <ScrollView
        style={{ paddingHorizontal: 20, marginTop: 20, flex: 1 }}
        scrollEnabled={true}
        horizontal={false}
        showsVerticalScrollIndicator={false}>
        {config.book
          .sort(() => Math.random() - Math.random())
          .slice(0, 7)
          .map((book, index: number) => {
            return (
              <BookQuote
                book={book}
                navigation={props.navigation}
                key={index}
              />
            );
          })}
      </ScrollView>
    </View>
  ) : (
    <ScrollView
      style={{ paddingHorizontal: 20, marginTop: 20, flex: 1 }}
      scrollEnabled={true}
      horizontal={false}
      showsVerticalScrollIndicator={false}>
      <View>
        {books.map((book, index) => {
          return (
            <TopicItem
              collapsed={index !== 0}
              key={index}
              header={config.titles[book.name]}
              lines={book.chapters.map((chapter, index: number) => {
                return chapter[0];
              })}
              icon={'icon'}
              onClick={() => {
                props.navigation.navigate('Reader', {
                  chapterName: book.name,
                  paragraphId: index,
                  chapterAbbrev: book.abbrev,
                  lineId: 0,
                  bookName: 'BBE',
                });
              }}
            />
          );
        })}
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView
      style={{
        flex: 1,
        width: '100%',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white', //appearanceSettings.themes[selectedTheme].backgroundColor,
      }}>
      <StatusBar
        animated={true}
        backgroundColor="white"
        barStyle={'light-content'}
        showHideTransition={'none'}
        hidden={false}
      />
      <Header navigation={props.navigation} text={localum().Books} />
      <View
        style={{
          width: '100%',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
        }}>
        {loadingElement}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginLeft: 15,
    marginBottom: 15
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
  topicItemView: {
    backgroundColor: '#ffffff',
    marginBottom: 0,
    width: '100%',
    borderWidth: 2,
    borderBottomWidth: 0,
    borderColor: '#2196F3',
  },
  wrapperCollapsibleList: {
    backgroundColor: '#1E1E1E',
    borderRadius: 20,
    padding: 10,
    marginTop: normalize(10),
  },
  topicTitle: {
    height: 50,
    paddingHorizontal: normalize(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  topicItemLineText: {
    flex: 1,
    flexWrap: 'wrap',
    color: '#0A0A0A',
    marginLeft: normalize(15),
    paddingRight: 10,
  },
  topicItemLineView: {
  },
  iconText: {
    color: '#0A0A0A',
    textAlign: 'left',
    marginRight: normalize(15),
  },
  topicTitleText: {
    color: '#0A0A0A',
    textAlign: 'left',
    flex: 1,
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
  }
});

export default BooksScreen;
