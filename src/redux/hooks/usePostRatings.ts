import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { postRatings } from '@apis/Services/ratingApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { useState } from 'react';

const usePostRatings = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sendRatings = async (data: any) => {
    setLoading(true);
    try {
      const response = await postRatings(data);
      setData(response);
    } catch (err) {
      setError(API_ERROR_RESPONSE.POST_RATINGS_API_ERROR);
      sentryCaptureException(err, sentryEvents.ADD_USER_RATINGS);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, sendRatings };
};

export default usePostRatings;
