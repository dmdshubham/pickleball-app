import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { useState } from 'react';
import { deferredLinkAPI } from '@apis/Services/deferredLinkApiService';

const useDeferredDeepLink = () => {
  const [deepLinkData, setData] = useState();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDeferredDeepLink = async (endpoint: string) => {
    setLoading(true);
    try {
      const response = await deferredLinkAPI(endpoint);
      setData(response);
      return response;
    } catch (err) {
      sentryCaptureException(error, sentryEvents.DEFERRED_DEEP_LINK);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { deepLinkData, fetchDeferredDeepLink };
};

export default useDeferredDeepLink;
