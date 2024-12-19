import { patchData, putData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const blockUserAPI = async (userID: string) => {
  console.log(userID, '================');

  const response = await putData(`${API_ENDPOINTS.GET_BLOCK_LIST}/${userID}`);
  console.log(response, '================');

  return response;
};
export const unblockUserAPI = async (userID: string) => {
  console.log(userID, '================');

  const response = await patchData(`${API_ENDPOINTS.UNBLOCK_USER}/${userID}`);
  console.log(response, '================');

  return response;
};
