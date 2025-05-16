import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useLocationPermission from '@hooks/useLocationPermission';
import { useGetZones } from '@redux/hooks/useGetZones';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import globalStyles from '@styles/globalStyles';
import React, { useEffect } from 'react';
import { ScrollView } from 'react-native';
import NewsList from '../NewsList';
import NoDataComponent from '@components/NoDataComponent';
import { NoNewsIcon } from '@assets/images';

const NewsTab = ({ isRefreshing }: { isRefreshing: boolean }) => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const { fetchZones } = useGetZones();
  const hasPermission = useLocationPermission();

  useEffect(() => {
    fetchHomeFeedNews();
    fetchZones();
  }, [hasPermission]);

  useEffect(() => {
    if (isRefreshing) {
      fetchHomeFeedNews();
    }
  }, [isRefreshing]);
  return (
    <ScrollView style={globalStyles.flexGrow} nestedScrollEnabled>
      {loading && !isRefreshing ? (
        <ActivityIndicatorComponent
          visible={true}
          style={globalStyles.indicatorOverlay}
        />
      ) : (
        <>
        {
            newsData?.results?.length ? 
            <NewsList newsData={newsData?.results ?? []} /> :
            <NoDataComponent noDataIcon={<NoNewsIcon />} noDataText={'Labels.homeFeed.NoNews'} />
        }
        </>
      )}
    </ScrollView>
  );
};
export default NewsTab;
