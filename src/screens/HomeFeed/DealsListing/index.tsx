import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import PurchaseCard from './PurchaseCard/PurchaseCard';

const DealsListing = ({ deals }) => {
  const [listData, setListData] = useState(deals);

  const getImageUrlList = item => {
    const externalImages = item?.externalMediaFileUrls?.blocks;
    const imageArray = externalImages.map(
      image => image?.data?.file?.url ?? '',
    );
    return imageArray;
  };
  const renderListItem = ({ item }) => {
    if (item.isSlider) {
      // Have multiple sliding images.
      const images = getImageUrlList(item);
      return (
        <ListItem
          item={{
            visitCount: 'Visit 5 times', // To be calculated
            discount: item.discount,
            description: item.description,
            images: images,
          }}
        />
      );
    } else {
      return (
        <PurchaseCard
          item={{
            offerTag: item.title,
            description: item.description,
            purchaseAmount: item.originalPrice,
            image: item.inAppImage,
          }}
        />
      );
    }
  };

  return (
    <FlatList
      data={listData}
      extraData={listData}
      contentContainerStyle={styles.flatlistStyle}
      scrollEnabled={false}
      renderItem={renderListItem}
      keyExtractor={(item, index) => index.toString()}
    />
  );
};
export default DealsListing;
