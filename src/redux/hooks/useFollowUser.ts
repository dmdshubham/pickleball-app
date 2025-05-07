import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { followService, unFollowService } from '@apis/Services/followService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { ToastEnumType } from '@constants/common';
import { ShowGlobalToast } from '@utils/toastProvider';
import { AxiosResponse } from 'axios';
import { useState } from 'react';

const useFollowUser = () => {
  const [data, setData] = useState<AxiosResponse>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const followUser = async (id: string) => {
    setLoading(true);
    try {
      const response = await followService(id);
      setData(response);
      ShowGlobalToast(
        'Labels.toast.friendRequestSentSuccessfully',
        ToastEnumType.success,
      );
      setLoading(false);
      return response;
    } catch (err) {
      setLoading(false);
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.FOLLOW_USER);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const unFollowUser = async (id: string) => {
    setLoading(true);
    try {
      const response = await unFollowService(id);
      setData(response);
      setLoading(false);
      return response;
    } catch (err) {
      setLoading(false);
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.UNFOLLOW_USER);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, error, followUser, unFollowUser };
};
export default useFollowUser;
