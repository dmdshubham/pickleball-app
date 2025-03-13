import { 
  CLUB_IMAGE, 
  GAME_IMAGE, 
  COURT_IMAGE, 
  LOOKING_IMAGE, 
  INVITE_IMAGE, 
  EVENT_IMAGE 
} from '@assets/images';
import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { styles } from './styles';
import { paddlesCountData } from '../../../data/DummyDataList';
import { PaddleCards } from '@enums/ENUM';

export const getImageForHeading = (heading: string) => {
  switch (heading) {
  case PaddleCards.GAMES:
    return GAME_IMAGE;
  case PaddleCards.COURTS:
    return COURT_IMAGE;
  case PaddleCards.LOOKING:
    return LOOKING_IMAGE;
  case PaddleCards.GAME:
    return INVITE_IMAGE;
  case PaddleCards.EVENTS:
    return EVENT_IMAGE;
  case PaddleCards.CLUBS:
    return CLUB_IMAGE;
  }
};

const CardGrid = ({ handleOnPress }) => {
  const CardItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleOnPress(item)}>
      <ImageBackground
        source={getImageForHeading(item?.heading)}
        style={styles.card}
        imageStyle={styles.bgImage}>
        <View style={styles.textContainer}>
          <Text style={styles.count}>{item?.count}</Text>
          <Text style={styles.heading}>{item?.heading}</Text>
          <Text style={styles.subheading}>{item?.subheading}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
  return (
    <FlatList
      data={paddlesCountData}
      renderItem={({ item }) => <CardItem item={item} />}
      keyExtractor={item => item.id}
      numColumns={3}
      contentContainerStyle={styles.container}
    />
  );
};

export default CardGrid;
