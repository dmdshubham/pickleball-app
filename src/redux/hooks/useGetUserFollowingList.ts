import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  getFollowersList,
  getFollowingList,
} from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { UserDataProps } from '@screens/UserProfile/types';
import { useState } from 'react';

const useGetUserFollowingList = () => {
  const [followingData, setFollowingData] = useState<UserDataProps>();
  const [followersData, setFollowersData] = useState<UserDataProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getUserFollowingList = async (id: string, searchQuery?: string ) => {
    setLoading(true);
    try {
      const response = await getFollowingList(id,searchQuery);
      setFollowingData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.GET_USER_PROFILE);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const getUserFollowersList = async (id: string) => {
    setLoading(true);
    try {
      const response = await getFollowersList(id);
      setFollowersData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.GET_USER_PROFILE);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return {
    followingData,
    followersData,
    loading,
    error,
    getUserFollowingList,
    getUserFollowersList,
  };
};
export default useGetUserFollowingList;
