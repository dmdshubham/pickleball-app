import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { removeUserToChatGroup } from '@apis/Services/groupService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const useRemoveMemberToChatGroup = () => {
  const [data, setData] = useState<NewPickupGameDetailsTypes>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const removeUserToGroup = async (groupId: string, userId: string) => {
    setLoading(true);
    try {
      const response = await removeUserToChatGroup(groupId, userId);
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.REMOVE_USER_TO_CHAT_GROUP);
      sentryCaptureException(error, sentryEvents.REMOVE_USER_TO_CHAT_GROUP);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, error, removeUserToGroup };
};

export default useRemoveMemberToChatGroup;
