// TODO: APIs related to Auth like login, logout, password change, forget password etc

import {
  deleteData,
  getData,
  patchData,
  putData,
} from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { GetNotificationListProps } from '@apis/Types';

export const getNotificationApi = async (params: GetNotificationListProps) => {
  const response = await getData(
    `${API_ENDPOINTS.NOTIFICATIONS_LIST}?limit=${params?.limit}&page=${params?.page}&is_saved=${params?.is_saved}&status=${params?.status}`,
  );
  return response;
};

export const getUnreadNotificationApi = async (
  params: GetNotificationListProps,
) => {
  const response = await getData(
    `${API_ENDPOINTS.NOTIFICATIONS_LIST}?limit=${params?.limit}&page=${params?.page}&is_saved=${params?.is_saved}&status=${params?.status}`,
  );
  return response;
};

export const getUnreadNotificationCountApi = async () => {
  const response = await getData(API_ENDPOINTS.UNREAD_NOTIFICATION);
  return response;
};

export const saveNotificationApi = async (id: string) => {
  const response = await putData(`${API_ENDPOINTS.SAVE_NOTIFICATION}/${id}`);
  return response;
};

export const readNotificationApi = async (id: string) => {
  const response = await putData(`${API_ENDPOINTS.READ_NOTIFICATION}/${id}`);
  return response;
};

export const readAllNotificationApi = async () => {
  const response = await patchData(`${API_ENDPOINTS.READ_NOTIFICATION}`);
  return response;
};

export const deleteNotificationApi = async (id: string) => {
  const response = await deleteData(
    `${API_ENDPOINTS.NOTIFICATIONS_LIST}/${id}`,
  );
  return response;
};

export const deleteAllNotificationApi = async () => {
  const response = await deleteData(`${API_ENDPOINTS.READ_NOTIFICATION}`);
  return response;
};
