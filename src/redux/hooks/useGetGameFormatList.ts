import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPickupGameFormat } from '@apis/Services/bracketApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { PickupGameFormatListProps } from '@screens/BracketBuilder/types';
import { useState } from 'react';

const useGetGameFormatList = () => {
  const [pickupGameFormatList, setPickupGameFormatList] = useState<
    PickupGameFormatListProps[]
  >([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getPickupGameFormatList = async () => {
    setLoading(true);
    try {
      const response = await getPickupGameFormat();
      const sortedData = response?.results?.bracket_formats.sort(
        (a, b) => Number(a.display_order) - Number(b.display_order),
      );
      setPickupGameFormatList(sortedData);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.DEFAULT_ERROR_MESSAGE);
      sentryCaptureException(error, sentryEvents.GET_PICKUP_GAME_FORMAT_LIST);
    } finally {
      setLoading(false);
    }
    return null;
  };
  return { pickupGameFormatList, loading, error, getPickupGameFormatList };
};

export default useGetGameFormatList;
