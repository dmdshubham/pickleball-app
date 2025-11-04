import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useLocationPermission from '@hooks/useLocationPermission';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import globalStyles from '@styles/globalStyles';
import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import NewsList from '../NewsList';
import NoDataComponent from '@components/NoDataComponent';
import { NoNewsIcon } from '@assets/images';
import { CountInt, Timeout } from '@constants/common';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { createStyles as createStylesEvent } from '@screens/EventsTourney/styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const NewsTab = ({ isRefreshing }: { isRefreshing?: boolean }) => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [pageNum, setPageNum] = useState<number>(1);
  const { hasPermission } = useLocationPermission();
  const { theme } = useTheme();
  const EventTourneyStyles = createStylesEvent(theme);

  useEffect(() => {
    fetchHomeFeedNews(CountInt.count1);
    setPageNum(CountInt.count1);
  }, [hasPermission]);

  useEffect(() => {
    if (isRefreshing) {
      fetchHomeFeedNews(CountInt.count1);
      setPageNum(CountInt.count1);
    }
  }, [isRefreshing]);

  const hasMoreDeals = () => {
    return (
      newsData?.current_page * newsData?.page_size < newsData?.total_records
    );
  };

  const _handleLoadMore = () => {
    if (!isLoadingMore) {
      if (hasMoreDeals()) {
        setIsLoadingMore(true);
        setPageNum(pageNum + 1);
        fetchHomeFeedNews(pageNum + 1);
        setTimeout(() => {
          setIsLoadingMore(false);
        }, Timeout.Timeout700);
      }
    }
  };

  return (
    <View>
      <Header
        goBack={goBack}
        title={'Buttons.BACK'}
        titleStyle={EventTourneyStyles.headerTitle}
        containerStyle={EventTourneyStyles.headerContainer}
      />
      <ScrollView
        style={globalStyles.flexGrow}
        showsVerticalScrollIndicator={false}>
        <View style={globalStyles.flexGrow}>
          {loading && !isRefreshing && !isLoadingMore ? (
            <ActivityIndicatorComponent
              visible={true}
              style={globalStyles.indicatorOverlay}
            />
          ) : (
            <>
              {newsData?.results?.newsArticles?.length ? (
                <NewsList
                  newsData={newsData?.results?.newsArticles ?? []}
                  handleLoadMore={_handleLoadMore}
                />
              ) : (
                <NoDataComponent
                  noDataIcon={<NoNewsIcon />}
                  noDataText={'Labels.homeFeed.NoNews'}
                />
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
};
export default NewsTab;
