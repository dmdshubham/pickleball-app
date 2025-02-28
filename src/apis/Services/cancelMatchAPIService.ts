import { postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const cancelMatchAPI = async (uuid: string) => {
  const body = { uuid }
  const response = await postData(`${API_ENDPOINTS.CANCEL_MATCH}`, body);

  return response;
};
export const uncancelMatchAPI = async (uuid: string) => {
  const body = { uuid }
  const response = await postData(`${API_ENDPOINTS.UN_CANCEL_MATCH}`, body);
  return response;
};
