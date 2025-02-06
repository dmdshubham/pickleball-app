import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  getFollowersList,
  getFollowingList,
} from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { CountInt } from '@constants/common';
import { UserDataProps } from '@screens/UserProfile/types';
import { useEffect, useState } from 'react';

const useGetUserFollowingList = () => {
  const [followingData, setFollowingData] = useState<UserDataProps>();
  const [followersData, setFollowersData] = useState<UserDataProps>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMoreData, setHasMoreData] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [page, setPage] = useState<number>(CountInt.count1);

  const getUserFollowingList = async (
    id: string,
    currentPage: number,
    searchQuery?: string,
  ) => {
    try {
      const isFirstPage = currentPage === CountInt.count1;
      const response = await getFollowingList(id, currentPage, searchQuery);
      setFollowingData(prevData =>
        isFirstPage ? response.data : [...prevData, ...response.data],
      );
      setHasMoreData(currentPage < response?.total_pages);
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.GET_USER_PROFILE);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
    return null;
  };

  const getUserFollowersList = async (id: string, currentPage: number) => {
    try {
      const isFirstPage = currentPage === CountInt.count1;
      const response = await getFollowersList(id, currentPage);
      setFollowersData(prevData =>
        isFirstPage
          ? (response?.data ?? [])
          : [...(prevData ?? []), ...(response?.data ?? [])],
      );

      setHasMoreData(currentPage < response?.total_pages);
      // return response;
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
    followingData,
    followersData,
    loading,
    error,
    getUserFollowingList,
    getUserFollowersList,
    hasMoreData,
    loadingMore,
    loadMoreUser,
    page,
  };
};
export default useGetUserFollowingList;
