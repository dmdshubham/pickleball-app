import { postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { ManualInviteApiProps } from '@screens/UserProfile/types';

export const manualInviteAPI = async (params: ManualInviteApiProps) => {
  const response = await postData(API_ENDPOINTS.MANUAL_INVITE, params);
  return response;
};
