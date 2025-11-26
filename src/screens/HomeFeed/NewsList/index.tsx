/* eslint-disable complexity */
import React, { useEffect, useRef, useState } from 'react';
import { View, FlatList, Linking } from 'react-native';
import { createStyles } from './styles';
import ListItem from './ListItem/ListItem';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import AdView from '@components/AdView';
import { HOME_FEED } from '@constants/screens';
import { Labels } from '@constants/labels';
import { alertBox, decodeBase64, isValidUrl } from '@utils/commonUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { PickleballCom } from '@assets/images';
import { Links } from '@constants/links';
import { dealHeader } from '../DealsListing';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import { NewsAdZoneId, PointValue } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import globalStyles from '@styles/globalStyles';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
import Config from 'react-native-config';

const NewsList = ({ newsData, handleLoadMore }) => {
  const [listData, setListData] = useState(newsData);
  const { newsFeedAds } = useGetAdvertise();
  const userProps = useUserTrackingProps();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const EventTourneyStyles = createStylesEvent(theme);
  const NewsAdRepeateCount = 3; // How many times we want to repeat the ad in the news feed.
  const adRefs = useRef({});
  const { userData } = useSelector(
    (state: RootState) => state.reducer.getUserDetails,
  );
  const hasUnlimitedAccess =
    userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;

  const openNewsDetails = (item: any) => {
    const link = item.slug;
    const openLink = `${Config.OPEN_NEWS_DETAILS}${link}`;
    if (!openLink || !isValidUrl(openLink)) {
      alertBox({
        title: Labels.onboarding.Open_Email_Error,
        message: Labels.homeFeed.newsError,
      });
      return;
    }
    Linking.openURL(openLink);
    amplitudeTrackEvent(`${item} clicked`, userProps, {
      screenName: HOME_FEED,
    });
  };

  // Repeat ad in list
  const lesserAdCheck = (index: number) => {
    if (index < newsFeedAds.length) {
      return index;
    }
    return index % newsFeedAds.length;
  };

  const renderAdView = (index: number) => {
    const lessAdIndex = lesserAdCheck(index);
    if (!adRefs.current[index]) {
      adRefs.current[index] = React.createRef();
    }
    return (
      <View ref={adRefs.current[index]} style={styles.topMargin}>
        {!hasUnlimitedAccess ? (
          <AdView zoneId={NewsAdZoneId} imageStyle={globalStyles.newsStripAd} />
        ) : null}
      </View>
    );
  };

  const isLargeView = index => {
    // Logic need to be discussed;
    return index % 2 === 0;
  };

  const checkAdRendering = (index: number) => {
    if (index > 0 && (index + 1) % NewsAdRepeateCount === 0) {
      return true;
    }
    return false;
  };

  const renderNewsCardUi = ({ item, index }) => {
    return (
      <>
        <ListItem
          item={{
            title: item?.title ?? '',
            desc: item.description,
            image: item.imageUrl,
            date: item.dateCreated,
            author: item.authorFullName,
          }}
          isLargeView={isLargeView(index)}
          onNewsPress={() => openNewsDetails(item)}
        />
        {/** uncomment when it required */}
        {/* {checkAdRendering(index) ? renderAdView(index) : null} */}
        {/* <NewsVideoView
          item={{
            title: item.title,
            videoUrl: item.inAppVideo,
          }}
        /> */}
      </>
    );
  };

  const handleScroll = event => {
    const offsetY = event.nativeEvent.contentOffset.y;
  };

  const openPickleballWeb = () => {
    Linking.openURL(Links.Pickleball_Url);
  };

  const newsHeader = () => {
    return dealHeader({
      listData: listData,
      openCentral: openPickleballWeb,
      icon: <PickleballCom />,
      title: 'Labels.homeFeed.DealsHeader',
      style: {
        ...EventTourneyStyles.bottomSpace,
        ...EventTourneyStyles.purpleColorLogo,
        ...EventTourneyStyles.noSpaceNews,
      },
      titleStyle: EventTourneyStyles.bannerTitleStyle,
    });
  };
  return (
    <FlatList
      data={listData}
      extraData={listData}
      scrollEnabled={false}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderNewsCardUi}
      contentContainerStyle={styles.listContainer}
      ListHeaderComponent={newsHeader}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={PointValue.point8}
      onScroll={handleScroll}
    />
  );
};
export default NewsList;
