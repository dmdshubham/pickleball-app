import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import PurchaseCard from './PurchaseCard/PurchaseCard';
import { navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import { PickleballCentral } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';

const DealsListing = ({ deals }) => {
  const [listData, setListData] = useState(deals);

  const openOfferDetails = (item) => {
    const link = item['Product URL'];
    if(!link) return 
    navigate(WEBVIEW, {
      url: link
    })
  }

  const renderListItem = ({ item }) => {
      return (
        <PurchaseCard
          item={{
            title: item.Name,
            offerTag: item.title,
            description: item['Meta Description'],
            purchaseAmount: item.originalPrice,
            image: item['Image URLs'],
          }}
          onCardPress={()=>openOfferDetails(item)}
        />
      );
  };

  const dealHeader = () => {
    if(!listData.length) return null;
    return (
    <View style={styles.header}>
      <PickleballCentral />
      <Text 
        content={'Labels.homeFeed.DealsHeader'}
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.sfProRegular}
        style={styles.headerTitle}
      />
    </View>
  )
}

  return (
    <FlatList
      data={listData}
      extraData={listData}
      contentContainerStyle={styles.flatlistStyle}
      scrollEnabled={false}
      renderItem={renderListItem}
      ListHeaderComponent={dealHeader}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};
export default DealsListing;
