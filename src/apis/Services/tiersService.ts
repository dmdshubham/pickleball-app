import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';

export const getTierListApi = async () => {
  const response = await getData(API_ENDPOINTS.GET_TIERS);
  console.log('response', response);

  return response;
};
