import { getData, postData, putData } from '@apis/Config/commonRequests';
import { GameInviteEndpointParams, GameInviteQREndpointParams, pickupGameInviteEndpointParams } from '../Types';
import API_ENDPOINTS, { GAME_ENDPOINT, PICKUP_GAME_ENDPOINT } from '@apis/Config/apiEndpoints';

export const inviteFriendsToGameApi = async (
  inviteToGameParam: GameInviteEndpointParams,
) => {
  const url = `${GAME_ENDPOINT}/${inviteToGameParam.gameId}/${API_ENDPOINTS.GAME_INVITE_FRIENDS}`;
  const body = {
    friends_ids: inviteToGameParam.friends_ids
  }
  const response = await postData(url, body);
  return response;
};

export const inviteGroupToGameApi = async (
  inviteToGameParam: GameInviteEndpointParams,
) => {
  const url = `${API_ENDPOINTS.GAME_INVITE_GROUPS}`;
  const body = {
    game_id: inviteToGameParam.gameId,
    group_id: inviteToGameParam.group_id,
  };
  const response = await postData(url, body);
  return response;
};

export const inviteFriendsToPickupGameApi = async (
  inviteToGameParam: GameInviteEndpointParams,
) => {
  const url = `${PICKUP_GAME_ENDPOINT}/${inviteToGameParam.gameId}/${API_ENDPOINTS.GAME_INVITE_FRIENDS}`;
  const body = {
    friends_ids: inviteToGameParam.friends_ids,
    game_day_id:inviteToGameParam?.game_day_id
    
  };
  const response = await postData(url, body);
  return response;
};
export const inviteGroupToPickupGameApi = async (
  inviteToGameParam: GameInviteEndpointParams,
) => {
  const url = `${API_ENDPOINTS.PICKUP_GAME_INVITE_GROUPS}`;
  const body = {
    game_id: inviteToGameParam.gameId,
    group_id: inviteToGameParam.group_id,
    game_day_id: inviteToGameParam.gameDayId
  };
  const response = await postData(url, body);
  return response;
};

export const pickupGameInvitesApi = async (
  inviteToGameParam: pickupGameInviteEndpointParams,
) => {
  const url = `${API_ENDPOINTS.PICKUP_GAME_INVITES}?page=${inviteToGameParam?.page}&limit=${inviteToGameParam?.limit}`;
  const response = await getData(url);
  return response;
};

export const getUserGroupsApi = async () => {
  const response = await getData(API_ENDPOINTS.USERS_GROUPS);
  return response;
};

export const invitePickupFriendWithQRApi = async (
  inviteToGameParam: GameInviteQREndpointParams,
) => {
  const url = `${API_ENDPOINTS.JOIN_PICKUP_GAMES_QR}`;
  const body = {
    friend_id: inviteToGameParam.friends_id,
    game_day_id:inviteToGameParam?.gameDayId,
    game_id:inviteToGameParam?.gameId
    
  };
  const response = await putData(url, body);
  return response;
};