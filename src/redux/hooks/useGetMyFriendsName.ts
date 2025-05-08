import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getFriendNameApi } from '@apis/Services/userProfileService';
import { PickupGameDayType } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const useGetMyFriendsName = () => {
  const [friendsData, setData] = useState<PickupGameDayType>();
  const [loading, setLoading] = useState<boolean>(false);

  const getMyFriendsName = async () => {
    setLoading(true);
    try {
      const response = await getFriendNameApi();
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.GET_PENDING_RESULT);
    } finally {
      setLoading(false);
    }
    return null;
  };
  return { friendsData, loading, getMyFriendsName };
};

export default useGetMyFriendsName;
