import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { optOutPlayerCall } from '@apis/Services/bracketApiService';
import { postOptOutMatchBenchPlayer } from '@redux/reducers/bracketsSlice';
import { OptOutBodyTypes } from '@screens/BracketBuilder/BracketPools/types';
import { useState } from 'react';

const useOptOutPlayerPool = () => {
  const [optOutResponse, setOptOutResponse] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const optOutPlayer = async (params: OptOutBodyTypes) => {
    setLoading(true);
    try {
      const response = await optOutPlayerCall(params);
      setOptOutResponse(true);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.OPT_IN_GAME_DAY);
      setOptOutResponse(false);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return {
    optOutResponse,
    setOptOutResponse,
    loading,
    optOutPlayer,
    postOptOutMatchBenchPlayer,
  };
};

export default useOptOutPlayerPool;
