import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { NewsDummyList } from '../../../data/DummyDataList';
import ListItem from './ListItem/ListItem';
import { ListItemProps } from './Types/types';

const NewsList = () => {
  const [listData, setListData] = useState(NewsDummyList);

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listData}
        extraData={listData}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }: ListItemProps) => <ListItem item={item} />}
      />
    </View>
  );
};
export default NewsList;
