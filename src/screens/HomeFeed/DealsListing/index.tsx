import React, { ReactNode, useState } from 'react';
import { FlatList, Linking, TextStyle, View, ViewStyle } from 'react-native';
import { createStyles } from './styles';
import PurchaseCard from './PurchaseCard/PurchaseCard';
import { PickleballCentral } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes, PointValue } from '@constants/common';
import {
  alertBox,
  getImagesArrayFromStr,
  isValidUrl,
} from '@utils/commonUtils';
import { Labels } from '@constants/labels';
import TouchableOpacity from '@components/Touchable';
import { Links } from '@constants/links';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const DealsListing = ({ deals, handleLoadMore }) => {
  const [listData, setListData] = useState(deals);

  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvent(theme);

  const openOfferDetails = item => {
    const link = item['Product URL'];
    if (!link || !isValidUrl(link)) {
      alertBox({
        title: Labels.onboarding.Open_Email_Error,
        message: Labels.homeFeed.newsError,
      });
      return;
    }
    Linking.openURL(link);
  };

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
        onCardPress={() => openOfferDetails(item)}
      />
    );
  };

  return (
    <FlatList
      data={listData}
      extraData={listData}
      contentContainerStyle={styles.flatlistStyle}
      scrollEnabled={false}
      renderItem={renderListItem}
      ListHeaderComponent={() =>
        dealHeader({
          listData: listData,
          style: {
            ...EventTourneyStyles.bottomSpace,
            ...EventTourneyStyles.orangeColorLogo,
            ...EventTourneyStyles.noSpaceDeals,
          },
          titleStyle: EventTourneyStyles.bannerTitleStyle,
        })
      }
      ListFooterComponent={() => <View style={styles.footerHeight} />}
      keyExtractor={(item, index) => index.toString()}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={PointValue.point8}
    />
  );
};
export const dealHeader = ({
  icon = <PickleballCentral />,
  title = 'Labels.homeFeed.DealsHeader',
  listData = [],
  openCentral = () => Linking.openURL(Links.PICKLEBALL_CENTRAL),
  style = {},
  titleStyle = {},
}: {
  icon?: ReactNode;
  title?: string;
  listData?: Array<any>;
  openCentral?: () => void;
  style?: ViewStyle;
  titleStyle?: TextStyle;
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  if (!listData.length) {
    return null;
  }
  return (
    <TouchableOpacity onPress={openCentral} style={[styles.header, style]}>
      <Text
        content={title}
        fontSize={FontSizes.fontSmall4}
        fontFamily={Fonts.sfProRegular}
        style={[styles.headerTitle, titleStyle]}
      />
      {icon}
    </TouchableOpacity>
  );
};
export default DealsListing;
