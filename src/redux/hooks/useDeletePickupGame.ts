import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { deletePickupGame } from '@apis/Services/bracketApiService';
import { useState } from 'react';
import { DeletePickupGameSuccessTypes } from '@types/common';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Durations, Timeout, ToastEnumType } from '@constants/common';

const useDeletePickupGame = () => {
  const [data, setData] = useState<DeletePickupGameSuccessTypes>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const deletePickupGameCall = async (gameId: string) => {
    setLoading(true);
    try {
      const response = await deletePickupGame(gameId);
      setData(response);
      if (response) {
        setTimeout(() => {
          ShowGlobalToast(
            response?.message,
            ToastEnumType.success,
            Durations.VeryHigh,
            ToastEnumType.modal,
          );
        }, Timeout.timeout2Sec);
      }
      return response;
    } catch (err) {
      sentryCaptureException(error, sentryEvents.DELETE_PICKUP_GAME);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { deleteGameResponse: data, loading, error, deletePickupGameCall };
};

export default useDeletePickupGame;
