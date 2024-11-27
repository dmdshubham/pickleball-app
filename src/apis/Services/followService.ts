import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { postData } from '@apis/Config/commonRequests';

export const followService = async (id: string) => {
  const params = `user_id=${id}`;
  const response = await postData(`${API_ENDPOINTS.FOLLOW_USER}?${params}`);
  return response;
};

export const unFollowService = async (id: string) => {
  const params = `user_id=${id}`;
  const response = await postData(`${API_ENDPOINTS.UNFOLLOW_USER}?${params}`);
  return response;
};
