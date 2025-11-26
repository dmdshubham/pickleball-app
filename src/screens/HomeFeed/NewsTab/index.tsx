import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useLocationPermission from '@hooks/useLocationPermission';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import globalStyles from '@styles/globalStyles';
import React, { useEffect, useRef } from 'react';
import { FlatList, Linking, View } from 'react-native';
import NoDataComponent from '@components/NoDataComponent';
import { CountInt, PointValue } from '@constants/common';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import { useTheme } from '@styles/theme/ThemeProvider';
import ListItem from '../NewsList/ListItem/ListItem';
import { alertBox, isValidUrl } from '@utils/commonUtils';
import { Labels } from '@constants/labels';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { createStyles } from '../NewsList/styles';
import { NoNewsIcon, PickleballCom } from '@assets/images';
import PaginationFooter from '@components/PaginationFooter';
import { openPickleballWebsite } from '@utils/authUtils';
import { dealHeader } from '../DealsListing';
import { HOME_FEED } from '@constants/screens';
import Config from 'react-native-config';

const NewsTab = ({ isRefreshing }: { isRefreshing?: boolean }) => {
  const {
    loading,
    newsData,
    currentPage,
    onEndReached,
    fetchHomeFeedNews,
    clearNewsData,
  } = useHomeFeedNews();
  const onEndReachedCalledDuringMomentum = useRef(false);
  const { hasPermission } = useLocationPermission();
  const { theme } = useTheme();
  const EventTourneyStyles = createStylesEvent(theme);
  const userProps = useUserTrackingProps();
  const styles = createStyles(theme);

  useEffect(() => {
    fetchHomeFeedNews({ pageNum: CountInt.count1 });
    return () => {
      console.log('clear news here');
      clearNewsData();
    };
  }, [hasPermission]);

  useEffect(() => {
    if (isRefreshing) {
      fetchHomeFeedNews({ pageNum: CountInt.count1 });
    }
  }, [isRefreshing]);

  const _handleLoadMore = () => {
    if (
      !loading &&
      !onEndReached &&
      !isRefreshing &&
      hasPermission &&
      newsData?.length > CountInt.count0
    ) {
      onEndReachedCalledDuringMomentum.current = true;
      fetchHomeFeedNews({ pageNum: currentPage });
    }
  };

  const resetMomentumFlag = () => {
    onEndReachedCalledDuringMomentum.current = false;
  };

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

  const isLargeView = (index: number) => {
    return index % 2 === 0;
  };

  const renderNewsCardUi = ({ item, index }: { item: any; index: number }) => {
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
      </>
    );
  };

  const newsHeader = () => {
    return dealHeader({
      listData: newsData ?? [],
      openCentral: openPickleballWebsite,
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
    <View style={globalStyles.flex1}>
      <Header
        goBack={goBack}
        title={'Buttons.BACK'}
        titleStyle={EventTourneyStyles.headerTitle}
        containerStyle={EventTourneyStyles.headerContainer}
      />
      <FlatList
        data={newsData ?? []}
        extraData={newsData ?? []}
        renderItem={renderNewsCardUi}
        keyExtractor={item => item?.uuid}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={newsHeader}
        onEndReached={_handleLoadMore}
        onEndReachedThreshold={PointValue.point2}
        ListEmptyComponent={() =>
          isRefreshing || loading ? (
            <ActivityIndicatorComponent
              visible={true}
              style={globalStyles.indicatorOverlay}
            />
          ) : (
            <NoDataComponent
              noDataIcon={<NoNewsIcon />}
              noDataText={'Labels.homeFeed.NoNews'}
            />
          )
        }
        initialNumToRender={10}
        scrollEnabled={true}
        onMomentumScrollBegin={resetMomentumFlag}
        style={globalStyles.flex1}
        ListFooterComponent={() =>
          loading && newsData?.length > CountInt.count0 ? (
            <PaginationFooter />
          ) : null
        }
      />
    </View>
  );
};
export default NewsTab;
