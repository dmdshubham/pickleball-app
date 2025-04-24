import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPickupOptimalGroup } from '@apis/Services/bracketApiService';
import { useState } from 'react';
import { GetPickupOptimalGroupResponseTypes } from '@types/common';

const useGetOptimalGroup = () => {
  const [pickupOptimalGroupData, setData] =
    useState<GetPickupOptimalGroupResponseTypes>();
  const [gameDayLoading, setLoading] = useState<boolean>(false);

  const GetOptimalGroupData = async (
    gameId: string,
    maxCourts: number,
    isScramble: boolean,
  ) => {
    setLoading(true);
    try {
      const response = await getPickupOptimalGroup(
        gameId,
        maxCourts,
        isScramble,
      );
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.GET_PICKUP_OPTIMAL_GROUP_LIST);
    } finally {
      setLoading(false);
    }
    return null;
  };
  return { pickupOptimalGroupData, gameDayLoading, GetOptimalGroupData };
};

export default useGetOptimalGroup;
