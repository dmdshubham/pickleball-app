import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData, postData } from '@apis/Config/commonRequests';

export const updateUserStatusAPI = async params => {
  const response = await postData(`${API_ENDPOINTS.SET_STATUS}`, params);
  return response;
};

export const getUserStatusAPI = async () => {
  const response = await getData(`${API_ENDPOINTS.SET_STATUS}`);
  return response;
};
