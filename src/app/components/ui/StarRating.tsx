import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import StarGold from '../../../graphics/svg/star_gold.svg';
import StarGrey from '../../../graphics/svg/star_grey.svg';


export function StarRating() {
  const [rating, setRating] = useState(0);

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => {
      const starIndex = index + 1;
      const isGold = starIndex <= rating;

      return (
        <TouchableOpacity key={starIndex} onPress={() => handleStarPress(starIndex)}>
          {isGold ? <StarGold /> : <StarGrey />}
        </TouchableOpacity>
      );
    });
  };

  const handleStarPress = (starIndex) => {
    if (rating === starIndex) {
      setRating(starIndex - 1);
    } else {
      setRating(starIndex);
    }
  };

  return (
    <View style={styles.container}>
      {renderStars()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  ratingText: {
    marginLeft: 10,
    fontSize: 18,
  },
})