import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { createNewPickupGame } from '@apis/Services/bracketApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const useCreateNewPickupGame = () => {
  const [data, setData] = useState<NewPickupGameDetailsTypes>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sendNewPickupGameDetails = async (data: NewPickupGameDetailsTypes) => {
    setLoading(true);
    try {
      const response = await createNewPickupGame(data);
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.POST_CREATE_GAME_API_ERROR);
      sentryCaptureException(error, sentryEvents.CREATE_NEW_PICKUP_GAME);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, error, sendNewPickupGameDetails, setLoading };
};

export default useCreateNewPickupGame;
