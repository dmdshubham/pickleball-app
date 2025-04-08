import React, { useState } from 'react';
import { FlatList, Linking } from 'react-native';
import { styles } from './styles';
import PurchaseCard from './PurchaseCard/PurchaseCard';
import { PickleballCentral } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { alertBox, getImagesArrayFromStr, isValidUrl } from '@utils/commonUtils';
import { Labels } from '@constants/labels';
import TouchableOpacity from '@components/Touchable';
import { Links } from '@constants/links';

const DealsListing = ({ deals }) => {
  const [listData, setListData] = useState(deals);

  const openOfferDetails = (item) => {
    const link = item['Product URL'];
    if (!link || !isValidUrl(link)) {
      alertBox({
        title: Labels.onboarding.Open_Email_Error,
        message: Labels.homeFeed.newsError,
      });
      return;
    }
    Linking.openURL(link)
  }

  const openCentral = () => {
    Linking.openURL(Links.PICKLEBALL_CENTRAL)
  }

  const renderListItem = ({ item }) => {
      const imagesArray = getImagesArrayFromStr(item['Image URLs']);
      return (
        <PurchaseCard
          item={{
            title: item.Name,
            offerTag: item.title,
            description: item['Meta Description'],
            purchaseAmount: item.originalPrice,
            image: imagesArray,
          }}
          onCardPress={()=>openOfferDetails(item)}
        />
      );
  };

  const dealHeader = () => {
    if(!listData.length) return null;
    return (
    <TouchableOpacity onPress={openCentral} style={styles.header}>
      <Text 
        content={'Labels.homeFeed.DealsHeader'}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
        style={styles.headerTitle}
      />
      <PickleballCentral />
    </TouchableOpacity>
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
