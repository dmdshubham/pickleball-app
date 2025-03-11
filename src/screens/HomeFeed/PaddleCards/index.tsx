import { CLUB_IMAGE } from '@assets/images';
import React from 'react';
import { View, Text, ImageBackground, FlatList } from 'react-native';
import { styles } from './styles';
import { paddlesCountData } from '../../../data/DummyDataList';

const CardItem = ({ item }) => (
  <ImageBackground
    source={CLUB_IMAGE}
    style={styles.card}
    imageStyle={styles.bgImage}
  >
    <View style={styles.textContainer}>
      <Text style={styles.count}>{item?.count}</Text>
      <Text style={styles.heading}>{item?.heading}</Text>
      <Text style={styles.subheading}>{item?.subheading}</Text>
    </View>
  </ImageBackground>
);

const CardGrid = () => {
  return (
    <FlatList
      data={paddlesCountData}
      renderItem={({ item }) => <CardItem item={item} />}
      keyExtractor={(item) => item.id}
      numColumns={3}
      contentContainerStyle={styles.container}
    />
  );
};

export default CardGrid;
