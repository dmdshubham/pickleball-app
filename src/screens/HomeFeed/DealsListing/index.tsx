import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import PurchaseCard from './PurchaseCard/PurchaseCard';
import { navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import { PickleballCentral } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';

const DealsListing = ({ deals }) => {
  const [listData, setListData] = useState(deals);

  const getImageUrlList = item => {
    const externalImages = item?.externalMediaFileUrls?.blocks;
    const imageArray = externalImages.map(
      image => image?.data?.file?.url ?? '',
    );
    return imageArray;
  };

  const openOfferDetails = (item) => {
    const links = item?.externalLink?.blocks ?? []
    const link = links[0]?.data?.text;
    if(!link) return 
    navigate(WEBVIEW, {
      url: link
    })
  }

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
          onCardPress={()=>openOfferDetails(item)}
        />
      );
    } else {
      return (
        <PurchaseCard
          item={{
            title: item.title,
            offerTag: item.title,
            description: item.description,
            purchaseAmount: item.originalPrice,
            image: item.inAppImage,
          }}
          onCardPress={()=>openOfferDetails(item)}
        />
      );
    }
  };

  const dealHeader = () => (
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
