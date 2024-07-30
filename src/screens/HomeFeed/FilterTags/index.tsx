import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import { DummyData } from '../../../data/FilterDummyList';
import { ListItemProps } from './Types/types';

const FilterTags = () => {
  const [listData, setListData] = useState(DummyData);

  return (
    <View style={styles.container}>
      <FlatList
        data={listData}
        extraData={listData} 
        keyExtractor={(item, index) => index.toString()}
        horizontal
        contentContainerStyle={styles.flatlistStyle}
        renderItem={({ item, index } : ListItemProps ) => (
          <ListItem
            setListData={setListData}
            data={listData}
            index={index}
            item={item}
          />
        )} />
    </View>
  );
};
export default FilterTags;
