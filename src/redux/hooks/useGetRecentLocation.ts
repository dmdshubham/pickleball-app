import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getRecentLocationCall } from '@apis/Services/bracketApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { useState } from 'react';

export interface LastLocation {
  system_location_id: number;
  location_description: string;
}

export interface ApiResponse {
  last_locations: LastLocation[];
  user_id: string;
}

const useGetRecentLocation = () => {
  const [recentLocationData, setData] = useState<ApiResponse>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getRecentLocation = async () => {
    setLoading(true);
    try {
      const response = await getRecentLocationCall();
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.RECENT_LOCATION_ERROR);
      sentryCaptureException(error, sentryEvents.GET_RECENT_LOCATION);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { recentLocationData, loading, error, getRecentLocation };
};

export default useGetRecentLocation;
