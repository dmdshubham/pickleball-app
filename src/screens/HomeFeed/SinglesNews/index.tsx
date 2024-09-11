import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { SinglesNewsDummyList } from '../../../data/DummyDataList';
import GameCard from '@components/GameCard';
import { ListItemProps } from '@components/GameCard/types';

const SinglesNews = () => {
  const [listData, setListData] = useState(SinglesNewsDummyList);

  const renderNewsList = (item) => {
    return (
      <View>
        <GameCard item={item} />
      </View>
    );
  };

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listData}
        extraData={listData} 
        scrollEnabled={false}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item } : ListItemProps) => renderNewsList(item)} />
    </View>
  );
};
export default SinglesNews;
