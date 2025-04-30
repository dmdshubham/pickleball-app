import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  userProfilePaddleService,
  userProfileService,
} from '@apis/Services/userProfileService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { UserDataProps, UserPaddleDataProps } from '@screens/UserProfile/types';
import { useState } from 'react';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { getUserDetailsAPI } from '@apis/Services/authApiService';

const useGetUserProfile = () => {
  const [userData, setUserData] = useState<UserDataProps>();
  const [paddleData, setPaddleData] = useState<UserPaddleDataProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { userData: loggedInUser } = useGetUserDetails();

  const getUserProfileDetails = async (id: string) => {
    setLoading(true);
    try {
      if (id === loggedInUser?.uuid) {
        const response = await getUserDetailsAPI();
        setUserData({ ...response });
        return loggedInUser;
      }
      const response = await userProfileService(id);
      setUserData({ ...response?.get_user_response, ...response });
      return { ...response?.get_user_response, ...response };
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
    userData,
    paddleData,
    loading,
    error,
    getUserProfileDetails,
    getUserPaddleDetails,
  };
};
export default useGetUserProfile;
