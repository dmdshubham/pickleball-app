import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData, putData } from '@apis/Config/commonRequests';
import { AddTimeInviteProps } from '@screens/BracketBuilder/types';

export const getTierListApi = async () => {
  const response = await getData(API_ENDPOINTS.GET_TIERS);
  return response;
};

export const addTimeInviteApi = async (params: AddTimeInviteProps) => {
  const response = await putData(API_ENDPOINTS.GET_TIERS, params);
  return response;
};
