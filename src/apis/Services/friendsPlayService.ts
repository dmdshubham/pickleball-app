import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const friendsLookingToPlayApi = async (pageNum: number) => {
  const url = `${API_ENDPOINTS.GET_FRIENDS_LOOKING_TO_PLAY}?page=${pageNum}&limit=10`;
  const response = await getData(url);
  return response;
};