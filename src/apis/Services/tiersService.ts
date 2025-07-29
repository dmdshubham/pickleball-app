import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import {
  deleteData,
  getData,
  postData,
  putData,
} from '@apis/Config/commonRequests';
import { AddTimeInviteProps } from '@screens/BracketBuilder/types';

export const getTierListApi = async params => {
  const response = await getData(
    `${API_ENDPOINTS.GET_TIERS}/game/${params?.gameId}`,
  );
  return response;
};

export const addTimeInviteApi = async (params: AddTimeInviteProps) => {
  const response = await putData(
    `${API_ENDPOINTS.GET_TIERS}/game/${params?.gameId}`,
    params,
  );
  return response;
};

export const inviteMembersApi = async (params: string) => {
  const param = {
    group_ids: params?.group_ids,
    member_ids: params?.member_ids,
    game_id: params?.gameId,
  };
  const response = await postData(
    `${API_ENDPOINTS.GET_TIERS}/${params?.tierId}/members`,
    param,
  );
  return response;
};
export const deleteMembersApi = async (params: string) => {
  const response = await deleteData(
    `${API_ENDPOINTS.GET_TIERS}/${params?.tierId}/game/${params?.gameId}/members/${params.memberId}`,
  );
  return response;
};

export const getInvitePlayerAndGroupApi = async params => {
  const response = await getData(
    `${API_ENDPOINTS.GET_TIERS}/${params?.tierId}/game/${params?.gameId}`,
  );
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
