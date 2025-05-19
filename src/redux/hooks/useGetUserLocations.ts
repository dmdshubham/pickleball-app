import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getUserLocationsAPI } from '@apis/Services/authApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { UserDataProps } from '@screens/UserProfile/types';
import { useState } from 'react';

const useGetUserLocations = () => {
  const [locationData, setLocationData] = useState<UserDataProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getUserLocations = async (ids: []) => {
    const queryString = ids.join(','); 
    setLoading(true);
    try {
      const response = await getUserLocationsAPI(queryString);
      setLocationData(response);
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
    locationData,
    loading,
    error,
    getUserLocations,
  };
};
export default useGetUserLocations;
