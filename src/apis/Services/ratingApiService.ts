import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { postData } from '@apis/Config/commonRequests';

export const postRatings = async params => {
  const response = await postData(API_ENDPOINTS.POST_RATINGS, params);
  return response;
};
