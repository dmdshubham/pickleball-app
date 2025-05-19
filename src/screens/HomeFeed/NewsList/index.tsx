/* eslint-disable complexity */
import React, { useEffect, useState } from 'react';
import { View, FlatList, Linking } from 'react-native';
import { styles } from './styles';
import ListItem from './ListItem/ListItem';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import AdView from '@components/AdView';
import { HOME_FEED } from '@constants/screens';
import { Labels } from '@constants/labels';
import { alertBox, isValidUrl } from '@utils/commonUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useGetZones } from '@redux/hooks/useGetZones';
import { removeadvertiseData } from '@redux/reducers/getAdvertiseSlice';
import { useDispatch } from 'react-redux';
import { PickleballCom } from '@assets/images';
import { Links } from '@constants/links';
import { dealHeader } from '../DealsListing';
import { EventTourneyStyles } from '@screens/EventsTourney/styles';
import { PointValue } from '@constants/common';

const NewsList = ({ newsData, handleLoadMore }) => {
  const [listData, setListData] = useState(newsData);
  const { getAd, advertiseData } = useGetAdvertise();
  const { zonesData } = useGetZones();
  const userProps = useUserTrackingProps();
  const dispatch = useDispatch();

  useEffect(() => {
    if (zonesData?.length > 0) {
      dispatch(removeadvertiseData());
      getMultipleAds();
    }
  }, [zonesData]);

  const getMultipleAds = () => {
    zonesData.forEach(zone => {
      getAd(zone.id);
    });
  };

  const openNewsDetails = item => {
    const link = item.detailsUrl;
    if (!link || !isValidUrl(link)) {
      alertBox({
        title: Labels.onboarding.Open_Email_Error,
        message: Labels.homeFeed.newsError,
      });
      return;
    }
    Linking.openURL(link);
    amplitudeTrackEvent(`${item} clicked`, userProps, {
      screenName: HOME_FEED,
    });
  };

  // Repeat ad in list
  const lesserAdCheck = (index: number) => {
    if (listData.length > advertiseData.length) {
      return (listData.length % advertiseData.length) - 1;
    }
    return index;
  };

  const renderAdView = (index: number) => {
    const lessAdIndex = lesserAdCheck(index);
    return (
      <AdView
        url={advertiseData[lessAdIndex]?.redirect_url}
        imageUrl={advertiseData[lessAdIndex]?.image_url}
        imageStyle={styles.adImg}
      />
    );
  };

  const isLargeView = index => {
    // Logic need to be discussed;
    return index % 2 === 0;
  };

  const renderNewsCardUi = ({ item, index }) => {
    return (
      <>
        <ListItem
          item={{
            title: item.title,
            desc: item.description,
            image: item.imageUrl,
            date: item.publishDateDisplayed,
            author: item.authorFullName,
          }}
          isLargeView={isLargeView(index)}
          onNewsPress={() => openNewsDetails(item)}
        />
        {/* {advertiseData && advertiseData?.length && (index+1) % 2 === 0 ? renderAdView(index) : null} */}
        {/* <NewsVideoView
          item={{
            title: item.title,
            videoUrl: item.inAppVideo,
          }}
        /> */}
      </>
    );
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
      ListFooterComponent={<View style={styles.bottomHight} />}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={PointValue.point8}
    />
  );
};
export default NewsList;
