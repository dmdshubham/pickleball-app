import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { DealsDummyList } from '../../../data/DummyDataList';
import ListItem from './ListItem/ListItem';
import PurchaseCard from './PurchaseCard/PurchaseCard';
import { ListItemProps } from './Types/types';

const DealsListing = ({deals}) => {
  const [listData, setListData] = useState(deals);

  const renderListItem = ({item}) => {
    if(item.isSlider){ // Have multiple sliding images.
      return(
        <ListItem item={{
          visitCount: "Visit 5 times", // To be calculated
          discount: item.discount,
          description: item.description
        }} />
      )
    }
    else{
      return(
        <PurchaseCard item={{
          offerTag: item.title,
          description: item.description,
          purchaseAmount: item.originalPrice
        }} />

      )
    }
  };

  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listData}
        extraData={listData} 
        contentContainerStyle={styles.flatlistStyle}
        renderItem={renderListItem}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
};
export default DealsListing;
