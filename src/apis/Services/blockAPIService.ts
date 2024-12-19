import { patchData, putData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const blockUserAPI = async (userID: string) => {
  const response = await putData(`${API_ENDPOINTS.GET_BLOCK_LIST}/${userID}`);

  return response;
};
export const unblockUserAPI = async (userID: string) => {
  const response = await patchData(`${API_ENDPOINTS.UNBLOCK_USER}${userID}`);

  return response;
};
