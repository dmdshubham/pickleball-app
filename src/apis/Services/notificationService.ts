// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { GetNotificationListProps } from '@apis/Types';

export const getNotificationApi = async (params: GetNotificationListProps) => {
  const response = await getData(
    `${API_ENDPOINTS.NOTIFICATIONS_LIST}?limit=${params?.limit}&page=${params?.page}`,
  );
  return response;
};
