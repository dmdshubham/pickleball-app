import { useEffect, useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getMyPickupGameCall } from '@apis/Services/bracketApiService';
import { MyPickupGamesResponseType } from '@screens/BracketBuilder/types';
import { CountInt } from '@constants/common';

const useGetMyPickupGames = (isShowhostedGames: boolean) => {
  const [myPickupGames, setMyPickupGames] =
    useState<MyPickupGamesResponseType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);
  const [hasMoreData, setHasMoreData] = useState<boolean>(false);
  const [isOrganized, setIsOrganized] = useState(false);
  const fetchMyGames = async (
    currentPage: number,
    gameListType: string,
    isMainLoading = false,
  ) => {
    setLoading(isMainLoading);
    setPage(currentPage);
    try {
      const response = await getMyPickupGameCall(currentPage, gameListType);
      const isFirstPage = currentPage === CountInt.count1;
      if (isShowhostedGames || isOrganized) {
        const filteredData = response.data.filter(item => item?.is_organizer);

        setMyPickupGames(prevData => ({
          ...response,
          data: isFirstPage
            ? filteredData
            : [...(prevData?.data || []), ...filteredData],
        }));
      } else {
        setMyPickupGames(prevData => ({
          ...response,
          data: 1
            ? response?.data
            : [...(prevData?.data || []), ...response?.data],
        }));

        setHasMoreData(currentPage < response?.total_pages);
      }
    } catch (err) {
      sentryCaptureException(err, sentryEvents.GET_MY_PICKUP_GAMES);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadMoreUser = () => {
    if (hasMoreData && !loadingMore) {
      setLoadingMore(true);
      setPage(prevPage => prevPage + CountInt.count1);
    }
  };
  const handleHostedGames = (isHosted, selectedGameTab) => {
    setIsOrganized(isHosted);
    fetchMyGames(page, selectedGameTab);
  };

  return {
    myPickupGames,
    loading,
    loadMoreUser,
    loadingMore,
    hasMoreData,
    page,
    fetchMyGames,
    handleHostedGames,
  };
};

export default useGetMyPickupGames;
