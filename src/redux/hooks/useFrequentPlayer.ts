import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getFrequentFriendListApi } from '@apis/Services/tiersService';
import { getPickleBallSearchUserList } from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { CountInt } from '@constants/common';
import { useState } from 'react';

const useFrequentFriendList = () => {
  const [frequentFriendData, setFrequentFriendData] = useState();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMoreData, setHasMoreData] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);

  const getFrequentFriendList = async (
    currentPage: number,
    params: {
      pageNo: Number;
      limit: Number;
    },
  ) => {
    try {
      const isFirstPage = currentPage === CountInt.count1;
      const response = await getFrequentFriendListApi(params);
      console.log('response', response);

      setFrequentFriendData(prevData =>
        isFirstPage
          ? response?.results.users
          : [...prevData, ...response?.results.users],
      );
      setHasMoreData(response?.results.users.length > 0);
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
  console.log('frequentFriendData inside', frequentFriendData);

  return {
    frequentFriendData,
    loading,
    error,
    getFrequentFriendList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
    setPage,
  };
};
export default useFrequentFriendList;
