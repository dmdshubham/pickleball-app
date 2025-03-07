import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { duplicatePickupGame } from '@apis/Services/bracketApiService';
import { useState } from 'react';
import { DeletePickupGameSuccessTypes } from '@types/common';
import { ShowGlobalToast } from '@utils/toastProvider';
import { ToastEnumType } from '@constants/common';

const useDuplicatePickupGame = () => {
  const [data, setData] = useState<DeletePickupGameSuccessTypes>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const duplicatePickupGameCall = async (gameId: string) => {
    try {
      setLoading(true);
      const response = await duplicatePickupGame(gameId);
      ShowGlobalToast(response?.message, ToastEnumType.success);
      setData(response);
      return response;
    } catch (err) {
      sentryCaptureException(error, sentryEvents.DUPLICATE_PICKUP_GAME);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return {
    duplicateGameResponse: data,
    duplicateGameLoading: loading,
    error,
    duplicatePickupGameCall,
  };
};

export default useDuplicatePickupGame;
