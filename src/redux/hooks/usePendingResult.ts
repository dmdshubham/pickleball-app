import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPendingResultApi } from '@apis/Services/bracketApiService';
import { PickupGameDayType } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const usePendingResult = () => {
  const [pendingResultData, setData] = useState<PickupGameDayType>();
  const [pendingResultLoading, setLoading] = useState<boolean>(false);

  const getPendingResult = async () => {
    setLoading(true);
    try {
      const response = await getPendingResultApi();
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.GET_PENDING_RESULT);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { pendingResultData, pendingResultLoading, getPendingResult };
};

export default usePendingResult;
