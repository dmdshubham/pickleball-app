import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { optInGameDayCall } from '@apis/Services/bracketApiService';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const useOptInGameDay = () => {
  const [optInGameDayResponse, setData] = useState<NewPickupGameDetailsTypes>();
  const [loading, setLoading] = useState<boolean>(false);
  const [checkLockSwitch, setCheckLockSwitch] = useState<boolean>(false);

  const optInGameDay = async (gameDayId: string, status: boolean) => {
    setLoading(true);
    try {
      const response = await optInGameDayCall(gameDayId, status);
      setCheckLockSwitch(status);
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.OPT_IN_GAME_DAY);
      setCheckLockSwitch(false);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return {
    optInGameDayResponse,
    loading,
    optInGameDay,
    setCheckLockSwitch,
    checkLockSwitch,
  };
};

export default useOptInGameDay;
