import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPickleBallSearchUserList } from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { CountInt } from '@constants/common';
import { pickleballUserDataProps } from '@screens/UserProfile/types';
import { useState } from 'react';

const usePickleballSearchUser = () => {
  const [pickleballUserData, setPickleballUserData] =
    useState<pickleballUserDataProps>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMoreData, setHasMoreData] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);

  const getPickleballUserList = async (
    currentPage: number,
    searchQuery?: string,
    params?: {
      lat?: number;
      long?: number;
      game_id?: number | string;
      game_day_id?: number | string;
    },
  ) => {
    try {
      const isFirstPage = currentPage === CountInt.count1;
      const response = await getPickleBallSearchUserList(
        searchQuery,
        currentPage,
        params,
      );
      setPickleballUserData(prevData =>
        isFirstPage ? response?.data : [...prevData, ...response?.data],
      );
      setHasMoreData(
        currentPage < response?.total_records / response?.page_size,
      );
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.GET_USER_PROFILE);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
    return null;
  };

  const loadMoreUser = () => {
    if (hasMoreData && !loadingMore) {
      setLoadingMore(true);
      setPage(prevPage => prevPage + CountInt.count1);
    }
  };

  return {
    pickleballUserData,
    loading,
    error,
    getPickleballUserList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setPage,
  };
};
export default usePickleballSearchUser;
