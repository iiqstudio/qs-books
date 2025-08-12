import React from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import normalize from 'react-native-normalize';
import config from '../../config';
const randomBook = config.book;

const Quote = props => {
  //       {
  //         full_name: 'Jeremiah',
  //         short_name: 'jr',
  //         bookmark: '1:5',
  //         original: 'Jeremiah 1:5',
  //       },

  const paragraph = props.paragraph;

  const chapterId = parseInt(paragraph.bookmark.split(':')[0]) - 1;
  const verseId = parseInt(paragraph.bookmark.split(':')[1].split('-')[0]) - 1;

  const book = randomBook.find(book => book.abbrev === paragraph.short_name);

  const screenWidth = Dimensions.get('window').width;
  const lineHeight = screenWidth >= 768 ? 35 : 20;

  if (!book) {
    return (
      <View>
        <Text>{paragraph.short_name} not found</Text>
      </View>
    );
  }

  const chapter = book.chapters[chapterId];

  const verse = chapter[verseId];
  return (
    <TouchableOpacity
      onPress={() => {
        props.navigation.navigate('Reader', {
          chapterName: book.name,
          paragraphId: chapterId,
          chapterAbbrev: book.abbrev,
          lineId: verseId,
          bookName: 'BBE',
          bookmark: paragraph.original,
        });
      }}>
      <Text
        style={{
          fontSize: normalize(15),
          fontWeight: 'bold',
          color: '#2196F3',
          marginBottom: 5,
        }}>
        {config.titles[paragraph.full_name] + ' ' + paragraph.bookmark}
      </Text>

      <Text
        style={{
          fontSize: normalize(17),
          color: '#0A0A0A',
          marginBottom: 20,
          paddingTop: 15,
          lineHeight: lineHeight,
        }}>
        {verse}
      </Text>
    </TouchableOpacity>
  );
};

export default Quote;
