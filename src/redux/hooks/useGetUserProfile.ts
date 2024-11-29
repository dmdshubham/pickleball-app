import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  userProfilePaddleService,
  userProfileService,
} from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { UserDataProps } from '@screens/UserProfile/types';
import { useState } from 'react';

const useGetUserProfile = () => {
  const [data, setData] = useState<UserDataProps>();
  const [paddleData, setPaddleData] = useState();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getUserProfileDetails = async (id: string) => {
    setLoading(true);
    try {
      const response = await userProfileService(id);
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.GET_USER_PROFILE);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const getUserPaddleDetails = async (id: string) => {
    setLoading(true);
    try {
      const response = await userProfilePaddleService(id);
      setPaddleData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.GET_USER_PROFILE_PADDLE);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return {
    data,
    paddleData,
    loading,
    error,
    getUserProfileDetails,
    getUserPaddleDetails,
  };
};
export default useGetUserProfile;
