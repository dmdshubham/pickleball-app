import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';

export const suggestedFollow = async () => {
  const response = await getData(API_ENDPOINTS.SUGGESTED_FOLLOWS);
  return response;
};
