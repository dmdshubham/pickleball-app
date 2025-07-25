import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import {
  deleteData,
  getData,
  postData,
  putData,
} from '@apis/Config/commonRequests';
import { AddTimeInviteProps } from '@screens/BracketBuilder/types';

export const getTierListApi = async () => {
  const response = await getData(API_ENDPOINTS.GET_TIERS);
  return response;
};

export const addTimeInviteApi = async (params: AddTimeInviteProps) => {
  const response = await putData(API_ENDPOINTS.GET_TIERS, params);
  return response;
};

export const inviteMembersApi = async (params: string) => {
  const response = await postData(
    `${API_ENDPOINTS.GET_TIERS}/${params?.tierId}/members`,
    params,
  );
  return response;
};
export const deleteMembersApi = async (params: string) => {
  const response = await deleteData(
    `${API_ENDPOINTS.GET_TIERS}/${params?.tierId}/members/${params.memberId}`,
  );
  return response;
};

export const getInvitePlayerAndGroupApi = async (tierId: string) => {
  const response = await getData(`${API_ENDPOINTS.GET_TIERS}/${tierId}`);
  return response;
};

export const intiveTier1Api = async (gameId: string) => {
  const response = await putData(
    API_ENDPOINTS.INVITE_TIER1.replace('{{gameId}}', gameId),
  );
  return response;
};

export const getFrequentFriendListApi = async (params: {
  pageNo: Number;
  limit: Number;
}) => {
  const response = await getData(
    `${API_ENDPOINTS.FREQUENT_FRIEND}?page=${params?.pageNo}&limit=${params?.limit}`,
  );
  return response;
};
