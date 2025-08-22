import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { useState } from 'react';
import { getCourtMembersApi } from '@apis/Services/courtsApiService';

const useGetCourtGroupMembers = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getCourtGroupMember = async (channel_id: string) => {
    try {
      setLoading(true);
      const response = await getCourtMembersApi(channel_id);
      setData(response?.members);
      return response;
    } catch (err) {
      sentryCaptureException(error, sentryEvents.GET_COURT_GROUP_MEMBER);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return {
    membersData: data,
    loading,
    error,
    getCourtGroupMember,
  };
};

export default useGetCourtGroupMembers;
