import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { pickupGameGameDayDetail } from '@apis/Services/bracketApiService';
import { PickupGameDayType } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const usePickupGameDayDetail = () => {
  const [data, setData] = useState<PickupGameDayType>();
  const [loading, setLoading] = useState<boolean>(false);

  const getGameDayDetails = async (gameId: string,gameDayId: string) => {
    setLoading(true);
    try {
      const response = await pickupGameGameDayDetail({gameId,gameDayId});
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.GET_GAME_DETAIL);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, getGameDayDetails };
};

export default usePickupGameDayDetail;
