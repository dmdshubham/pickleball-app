import { postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { ManualInviteApiProps, ManualFriendInviteLinkApiProps } from '@screens/UserProfile/types';

export const manualInviteAPI = async (params: ManualInviteApiProps) => {
  const response = await postData(API_ENDPOINTS.MANUAL_INVITE, params);
  return response;
};

export const manualFriendInviteLinkAPI = async (params: ManualFriendInviteLinkApiProps) => {
  const response = await postData(API_ENDPOINTS.MANUAL_FRIEND_INVITE_LINK, params);
  return response;
};
