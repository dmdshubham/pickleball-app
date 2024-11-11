import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';

export const joinGroupApi = async (joiningCode: string) => {
  const url = `${API_ENDPOINTS.JOIN_GROUP}/${joiningCode}`;
  const response = await getData(url);
  return response;
};
