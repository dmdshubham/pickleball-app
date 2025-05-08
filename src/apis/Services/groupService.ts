import API_ENDPOINTS, { GROUP_ENDPOINT } from '@apis/Config/apiEndpoints';
import {
  deleteData,
  getData,
  postData,
  putData,
} from '@apis/Config/commonRequests';
import { GamesForGroupParams, LocationsByGroupIdParams } from '@apis/Types';

export const joinGroupApi = async (joiningCode: string) => {
  const url = `${API_ENDPOINTS.JOIN_GROUP}/${joiningCode}`;
  const response = await getData(url);
  return response;
};
export const discoverGroupList = async () => {
  const response = await getData(API_ENDPOINTS.DISCOVER_CHAT);
  return response;
};

export const requestJoinGroup = async (groupId: string) => {
  const url = `${GROUP_ENDPOINT}/${groupId}/join`;
  const response = await postData(url, {});
  return response;
};

export const getGroupGames = async (params: GamesForGroupParams) => {
  const url = `${API_ENDPOINTS.GAME_MATCHES}/group-games/${params?.groupId}?from_date=${params.fromDate}&to_date=${params.toDate}`;
  const response = await getData(url);
  return response;
};

export const getLocationsByGroupId = async (
  params: LocationsByGroupIdParams,
) => {
  const url = `${GROUP_ENDPOINT}/get-location-info/${params?.groupId}?lat=${params?.lat}&long=${params?.long}`;
  const response = await getData(url);
  return response;
};

export const addUserToChatGroup = async (groupId: string, userId: string) => {
  const url = `${GROUP_ENDPOINT}/${groupId}/friend/${userId}`;
  const response = await putData(url);
  return response;
};
export const removeUserToChatGroup = async (
  groupId: string,
  userId: string,
) => {
  const url = `${GROUP_ENDPOINT}/${groupId}/friend/${userId}`;
  const response = await deleteData(url);
  return response;
};
