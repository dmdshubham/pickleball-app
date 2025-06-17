import { getData, postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { NotificationPreferenceProps } from '../Types';

export const notificationPreferenceAPI = async (params: NotificationPreferenceProps) => {
  const response = await postData(API_ENDPOINTS.NOTIFICATION_PREFERENCE, params);
  return response;
};

export const getNotificationPreferences = async () => {
  const response = await getData(API_ENDPOINTS.NOTIFICATION_PREFERENCE);
  return response;
};