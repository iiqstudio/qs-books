import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import normalize from 'react-native-normalize';
import { ActivityIndicator } from 'react-native-paper';
import config from '../../config';
const initialData = [];

const calcTotalCountToFetch = (page, chapters) => {
  let result = 0;
  if (page.paragraphId === 0) {
    return page.lineId;
  }

  for (let paragraphId = 0; paragraphId < chapters.length; paragraphId++) {
    for (let lineId = 0; lineId < chapters[paragraphId].length; lineId++) {
      result++;
      if (lineId === page.lineId && paragraphId === page.paragraphId) {
        return result;
      }
    }
  }
  return result;
};

const tests = () => {
  const testPage = { paragraphId: 1, lineId: 2 };
  const testChapters = [
    ['Verse 1', 'Verse 2', 'Verse 3'],
    ['Verse 1', 'Verse 2', 'Verse 3'],
    ['Verse 1', 'Verse 2', 'Verse 3', 'Verse 4', 'Verse 5', 'Verse 6'],
  ];
  const result1 = calcTotalCountToFetch(testPage, testChapters);
  console.log(
    'test 1:',
    calcTotalCountToFetch(testPage, testChapters),
    'expected:',
    6,
    result1 === 6 ? 'OK' : 'FAIL',
  );

  const testPage2 = { paragraphId: 0, lineId: 0 };
  const result2 = calcTotalCountToFetch(testPage2, testChapters);
  console.log(
    'test 2:',
    result2,
    'expected:',
    0,
    result2 === 0 ? 'OK' : 'FAIL',
  );

  const testPage3 = { paragraphId: 3, lineId: 1 };
  const result3 = calcTotalCountToFetch(testPage3, testChapters);
  console.log(
    'test 3:',
    result3,
    'expected:',
    12,
    result3 === 12 ? 'OK' : 'FAIL',
  );
  console.log('TESTS DONE');
};

function LazyReaderScreen(props) {
  const [quoteObj, setQuoteObj] = useState(props.route.params || {});
  const [book, setBook] = useState({});
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState({ paragraph: 0, line: 0 });
  const [initCountToFetch, setInitCountToFetch] = useState(0);
  const flatListRef = useRef(null);
  const [isFlatListReady, setIsFlatListReady] = useState(false);

  const fetchBook = async () => {
    setLoading(true);
    if (props.route.params && props.route.params.chapterAbbrev) {
      let currentBook = null;

      let lineObj = null;

      lineObj = quoteObj;
      let Book = config.book;

      currentBook = Book.find(
        (chapter: { abbrev: any }) =>
          chapter.abbrev === props.route.params.chapterAbbrev,
      );
      setBook(currentBook);

      Book = null;

      const firstItem = [
        {
          name: currentBook.chapters[0][0],
          lineId: 0,
          paragraphId: 0,
        },
      ];
      setData(firstItem);
      return {
        data: firstItem,
        page: { paragraph: 0, line: 0 },
        book: currentBook,
      };
      console.log('chapter:');
      console.log(lineObj);

      const text =
        lineObj.paragraphId +
        ' ' +
        lineObj.lineId +
        ':' +
        currentBook.chapters[lineObj.paragraphId][lineObj.lineId];
      console.log('text:');
      console.log(text);

      setData([
        { name: text, lineId: lineObj.lineId, paragraphId: lineObj.paragraphId },
      ]);
      console.log('setPage:', lineObj.paragraphId, lineObj.lineId);
      setPage({ paragraph: lineObj.paragraphId, line: lineObj.lineId });
      return {
        data: [
          {
            name: text,
            lineId: lineObj.lineId,
            paragraphId: lineObj.paragraphId,
          },
        ],
        page: { paragraph: lineObj.paragraphId, line: lineObj.lineId },
      };
    }
    setLoading(false);
  };

  const fetchNext = async (count, res) => {
    console.log('fetchNext() called');
    const _init_page = res.page;
    const _init_data = res.data;
    console.log('book', book?.chapters?.length);
    console.log('res.book', res.book?.chapters?.length);
    const _book = book.chapters?.length > 0 ? book : res.book;
    console.log('_book', _book?.chapters?.length);
    console.log('fetching ', count, 'items');
    setLoading(true);
    let nextItems = [];

    if (!_init_page) {
      return;
    }

    let _page = { ..._init_page };
    for (let i = 1; i < count + 1; i++) {
      if (!_book.chapters[_page.paragraph]) {
        break;
      }

      let item = null;

      if (!_book.chapters[_page.paragraph][_page.line + 1]) {
        _page = { paragraph: _page.paragraph + 1, line: 0 };
      } else {
        _page = { paragraph: _page.paragraph, line: _page.line + 1 };
      }

      if (
        !(
          _book.chapters[_page.paragraph] &&
          _book.chapters[_page.paragraph][_page.line]
        )
      ) {
        break;
      }
      item = _book.chapters[_page.paragraph][_page.line];
      if (item) {
        nextItems.push({
          name: item,
          lineId: _page.line,
          paragraphId: _page.paragraph,
        });
      } else {
        break;
      }
    }
    if (_page) {
      setPage(_page);
    }
    if (nextItems.length !== 0) {
      console.log(
        'add nextItems',
        nextItems.length,
        'to _init_data',
        _init_data.length,
      );
      setData([..._init_data, ...nextItems]);
    }

    setLoading(false);
    return { data: [..._init_data, ...nextItems], page: _page };
  };

  useEffect(() => {
    setLoading(true);
    fetchBook().then(res => {
      const totalCountToFetch = calcTotalCountToFetch(
        quoteObj,
        res.book.chapters,
      );
      console.log('d7w3j4d: totalCountToFetch', totalCountToFetch);

      setInitCountToFetch(totalCountToFetch);
      fetchNext(totalCountToFetch, res);
    });
  }, []);

  const renderItem = ({ item }) => (
    <View style={{ padding: 16 }}>
      <Text>
        {item.paragraphId + 1}
        {' - '}
        {item.lineId + 1}
        {': '}
        {item.name}
      </Text>
    </View>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return <ActivityIndicator size="large" color="blue" />;
  };

  const handleEndReached = () => {
    if (!loading) {
      console.log('d7w3j4d: handleEndReached');
      fetchNext(10, { data, page });
    }
  };

  useEffect(() => {
    console.log('flatListRef changed: initCountToFetch', initCountToFetch);
    console.log('flatListRef changed: data.length', data?.length);
    console.log('flatListRef changed: isFlatListReady', isFlatListReady);
    console.log('flatListRef changed: flatListRef', !!flatListRef?.current);
    if (flatListRef.current && initCountToFetch > 0) {
      setTimeout(() => {
        flatListRef.current.scrollToEnd({ animated: false });
      }, 3000);
    }
  }, [flatListRef, isFlatListReady]);

  return (
    <View style={styles.container}>
      <Text style={styles.paraIndex}>{JSON.stringify(page)}</Text>
      <FlatList
        ref={flatListRef}
        style={{
          borderWidth: 5,
        }}
        data={data}
        renderItem={renderItem}
        keyExtractor={item => `${item.paragraphId}-${item.lineId}`}
        ListFooterComponent={renderFooter}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.5}
        onLayout={() => setIsFlatListReady(true)}
      />
    </View>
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
    backgroundColor: '#F7F7F7',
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
});

export default LazyReaderScreen;
