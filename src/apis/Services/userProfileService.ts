import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';

export const userProfileService = async (id: string) => {
  const response = await getData(API_ENDPOINTS.GET_USER_PROFILE + id);
  return response;
};

export const userProfilePaddleService = async (id: string) => {
  const response = await getData(API_ENDPOINTS.GET_USER_PROFILE_PADDLE + id);
  return response;
};
