// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData, postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const getPaddlesApi = async () => {
  const response = await getData(API_ENDPOINTS.GET_USER_PADDLES);
  return response;
};

export const getUserRecentPaddle = async () => {
  const response = await getData(API_ENDPOINTS.GET_RECENT_PADDLE);
  return response;
};
