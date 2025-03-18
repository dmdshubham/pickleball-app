import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useLocationPermission from '@hooks/useLocationPermission';
import { useGetZones } from '@redux/hooks/useGetZones';
import { useHomeFeedNews } from '@redux/hooks/useHomeFeedNews';
import globalStyles from '@styles/globalStyles';
import React, { useEffect } from 'react';
import { ScrollView } from 'react-native';
import NewsList from '../NewsList';
import { CountInt, pickupGameViewType } from '@constants/common';
import useUpcomingGame from './hooks/useUpcomingGame';
import { usePickupInvites } from '@redux/hooks/usePickupInvites';
import { useGetPaddles } from '@redux/hooks/useGetPaddles';
import NoDataComponent from '@components/NoDataComponent';
import { NoNewsIcon } from '@assets/images';

const NewsTab = ({ isRefreshing }: { isRefreshing: boolean }) => {
  const { newsData, loading, fetchHomeFeedNews } = useHomeFeedNews();
  const { fetchZones } = useGetZones();
  const { fetchPickupInvitations } = usePickupInvites();
  const { getUserRecentPaddle } = useGetPaddles();

  const hasPermission = useLocationPermission();
  const { getPickupUpcomingGameData, handleUpcomingGame } = useUpcomingGame();

  useEffect(() => {
    fetchHomeFeedNews();
    fetchZones();
  }, [hasPermission]);

  useEffect(() => {
    if (isRefreshing) {
      fetchHomeFeedNews();
      const pickupParams = {
        page: CountInt.count1,
        limit: CountInt.count1,
        view: pickupGameViewType.upcomingGames,
      };
      getPickupUpcomingGameData(pickupParams);
      fetchPickupInvitations(CountInt.count1, CountInt.count2);
      getUserRecentPaddle();
        const UpcomingGameParams = {
          page: CountInt.count0,
          limit: CountInt.count2,
        };
        handleUpcomingGame(UpcomingGameParams);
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
            !newsData?.results?.length ? 
            <NewsList newsData={newsData?.results ?? []} /> :
            <NoDataComponent noDataIcon={<NoNewsIcon />} noDataText={'Labels.homeFeed.NoNews'} />
        }
        </>
      )}
    </ScrollView>
  );
};
export default NewsTab;
