import React, { useEffect, useRef, useState } from 'react';
import TouchableOpacity, { FlatList, StyleSheet, Text, View } from 'react-native';
import normalize from 'react-native-normalize';
import { ActivityIndicator } from 'react-native-paper';
import config from '../../config';
import CloseSvg from '../../graphics/svg/close.svg';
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

function InitScrollReaderScreen(props) {
  const [quoteObj, setQuoteObj] = useState(props.route.params || {});
  const [book, setBook] = useState({});
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState({ paragraph: 0, line: 0 });
  const [initCountToFetch, setInitCountToFetch] = useState(0);
  const flatListRef = useRef(null);
  const [isFlatListReady, setIsFlatListReady] = useState(false);
  const [initialScrollIndex, setInitialScrollIndex] = useState(0);

  const fetchBook = async () => {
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

      //   const firstItem = [
      //     {
      //       name: currentBook.chapters[0][0],
      //       lineId: 0,
      //       paragraphId: 0,
      //     },
      //   ];
      //   setData(firstItem);
      const allItems = [];
      for (
        let paragraphId = 0;
        paragraphId < currentBook.chapters.length;
        paragraphId++
      ) {
        for (
          let lineId = 0;
          lineId < currentBook.chapters[paragraphId].length;
          lineId++
        ) {
          allItems.push({
            name: currentBook.chapters[paragraphId][lineId],
            lineId: lineId,
            paragraphId: paragraphId,
          });
        }
      }
      console.log('allItems', allItems.length);
      setData(allItems);
      //   return {
      //     data: firstItem,
      //     page: {paragraph: 0, line: 0},
      //     book: currentBook,
      //   };
    }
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
    fetchBook();
  }, []);

  const renderItem = ({ item }) => (
    <View style={{ padding: 16 }}>
      <Text style={styles.lineText}>{JSON.stringify(item)}</Text>
      {/* <Text style={styles.lineText}>
        {item.paragraphId + 1}
        {' - '}
        {item.lineId + 1}
        {': '}
        {item.name}
      </Text> */}
    </View>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return <ActivityIndicator size="large" color="blue" />;
  };

  useEffect(() => {
    console.log('data', data?.length);
    if (data.length > 0) {
      const itemIndex = data.findIndex(item => {
        return (
          item.paragraphId === quoteObj.paragraphId &&
          item.lineId === quoteObj.lineId
        );
      });
      console.log('itemIndex', itemIndex);
      if (itemIndex !== -1) {
        setInitialScrollIndex(itemIndex);
        setLoading(false);
      }
    }
  }, [data]);

  if (loading && !(data.length > 0 && initialScrollIndex !== -1)) {
    return (
      <View style={styles.loader}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => {
              navigation.goBack();
            }}>
            <CloseSvg width={normalize(20)} height={normalize(20)} />
          </TouchableOpacity>
        </View>

        <View style={styles.readerInnerContainer}>
          <View style={styles.contextMenuModalMain}>
            <View style={styles.contextMenuButton}>
              <ActivityIndicator size="large" color="blue" />
            </View>
          </View>
        </View>
      </View>
    );
  } else {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: 'white',
        }}>
        <Text style={styles.paraIndex}>{data?.length}</Text>
        <Text style={styles.paraIndex}>{initialScrollIndex}</Text>

        <FlatList
          style={{
            borderWidth: 5,
          }}
          data={data}
          renderItem={renderItem}
          keyExtractor={item => `${item.paragraphId}-${item.lineId}`}
          ListFooterComponent={renderFooter}
          initialScrollIndex={initialScrollIndex}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  lineText: {
    color: 'black',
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

export default InitScrollReaderScreen;
