import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { DummyData } from '../../../data/SinglesNewsDummyList';
import SinglesDoublesNewsCard from '@components/SinglesDoublesNewsCard';
import NewsVideoView from '../NewsVideoView';
import { ListItemProps } from '@components/SinglesDoublesNewsCard/types';

const SinglesNews = () => {
  const [listData, setListData] = useState(DummyData);

  const renderNewsList = (item) => {
    return (
      <View>
        <SinglesDoublesNewsCard item={item} />
        <NewsVideoView />
      </View>
    );
  };

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listData}
        extraData={listData} 
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item } : ListItemProps) => renderNewsList(item)} />
    </View>
  );
};
export default SinglesNews;
