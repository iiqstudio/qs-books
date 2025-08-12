import React, { useContext, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import HomeActiveSvg from '../../graphics/svg/home_active.svg';
import HomeInactiveSvg from '../../graphics/svg/home_inactive.svg'
import ChatActiveSvg from '../../graphics/svg/chat_active.svg';
import ChatInactiveSvg from '../../graphics/svg/chat_inactive.svg';
import BookSvg from '../../graphics/svg/book.svg';
import BookActiveSvg from '../../graphics/svg/book_active';
import normalize from 'react-native-normalize';
import { AppContext } from '../context/AppProvider';

const BottomNav = (props: any) => {
  const { currentScreen, navigation, isFocused, bookBgColor } = props;
  const { setIsclickedFrom }: any = useContext(AppContext);

  const navigate = (screenTo: any) => {
    if (currentScreen !== screenTo)
      navigation.navigate({
        name: screenTo,
        params: { backButton: false },
      });
  };

  const onBookIconPressHandler = () => {
    console.log(setIsclickedFrom(currentScreen))
    navigate('TestScreen');
  };


  return (
    <View style={[navStyles.bottomNav, bookBgColor ? { backgroundColor: bookBgColor } : { backgroundColor: '#ffff' }]}>
      <TouchableOpacity onPress={() => navigate('Home')}>
        {currentScreen === 'Home' ? (
          <HomeActiveSvg style={navStyles.bottomNavButtonIcon} />
        ) : (
          <HomeInactiveSvg style={navStyles.bottomNavButtonIcon} />
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigate('Chat')}>
        {props.currentScreen === 'Chat' ? (
          <ChatActiveSvg style={navStyles.bottomNavButtonIcon} />
        ) : (
          <ChatInactiveSvg style={navStyles.bottomNavButtonIcon} />
        )}
      </TouchableOpacity>

      {isFocused ? (<TouchableOpacity onPress={onBookIconPressHandler}>
        <BookActiveSvg style={navStyles.bottomNavButtonIcon} />
      </TouchableOpacity>) : (<TouchableOpacity onPress={onBookIconPressHandler}>
        <BookSvg style={navStyles.bottomNavButtonIcon} />
      </TouchableOpacity>)}

    </View>
  );
};

const navStyles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: normalize(10),

  },
  bottomNavButton: {
    flex: 1,
    alignItems: 'center',
  },

  bottomNavButtonIcon: {
    width: normalize(30),
    height: normalize(30),
  },
});

export default BottomNav;
