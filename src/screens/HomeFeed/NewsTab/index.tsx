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

const NewsTab = ({ isRefreshing }: { isRefreshing: boolean }) => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [pageNum, setPageNum] = useState<number>(1);
  const { hasPermission } = useLocationPermission();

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
    <View style={globalStyles.flexGrow}>
      {loading && !isRefreshing && !isLoadingMore ? (
        <ActivityIndicatorComponent
          visible={true}
          style={globalStyles.indicatorOverlay}
        />
      ) : (
        <>
          {newsData?.results?.length ? (
            <NewsList
              newsData={newsData?.results ?? []}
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
  );
};
export default NewsTab;
