import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { DealsDummyList } from '../../../data/DummyDataList';
import ListItem from './ListItem/ListItem';
import PurchaseCard from './PurchaseCard/PurchaseCard';
import { ListItemProps } from './Types/types';

const DealsListing = () => {
  const [listData, setListData] = useState(DealsDummyList);

  const renderListItem = (item) => {
    return (
      <View>
        <ListItem item={item} />
        <PurchaseCard item={item} />
      </View>
    );
  };

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listData}
        extraData={listData} 
        contentContainerStyle={styles.flatlistStyle}
        renderItem={({ item }: ListItemProps) => renderListItem(item)}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};
export default DealsListing;
