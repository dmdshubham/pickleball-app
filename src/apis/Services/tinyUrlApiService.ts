import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { postData } from '@apis/Config/commonRequests';
import { TinyUrlApiParams } from '@apis/Types';

export const getTinyUrlAPI = async (params: TinyUrlApiParams) => {
  const response = await postData(`${API_ENDPOINTS.TINY_URL}`, params);
  return response;
};
