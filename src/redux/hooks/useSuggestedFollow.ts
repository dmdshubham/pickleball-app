import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { suggestedFollow } from '@apis/Services/suggestedFollowService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { SuggestedContact } from '@screens/Followers/components/types';
import { useState } from 'react';

const useSuggestedFollow = () => {
  const [data, setData] = useState<SuggestedContact>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // This API is deleted from BE.
  const getSuggestedFollowList = async () => {
    setLoading(true);
    try {
      const response = await suggestedFollow();
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(err, sentryEvents.GET_SUGGETED_FOLLOW);
    } finally {
      setLoading(false);
    }
    return null;
  };
  return { data, loading, error, getSuggestedFollowList };
};
export default useSuggestedFollow;
