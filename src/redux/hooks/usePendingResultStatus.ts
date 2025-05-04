import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { pendingResultStatusApi } from '@apis/Services/bracketApiService';
import { PickupGameDayType } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const usePendingResultStatus = () => {
  const [pendingResultStatusData, setData] = useState<PickupGameDayType>();
  const [pendingResultStatusLoading, setLoading] = useState<boolean>(false);

  const pendingResultStatusChange = async (resultId, data) => {
    setLoading(true);
    try {
      const response = await pendingResultStatusApi(resultId, data);
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.PENDING_RESULT_STATUS);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return {
    pendingResultStatusData,
    pendingResultStatusLoading,
    pendingResultStatusChange,
  };
};

export default usePendingResultStatus;
