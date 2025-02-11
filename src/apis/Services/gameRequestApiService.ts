import { getData, putData } from '@apis/Config/commonRequests';
import { GameRequestEndpointParams, PickupGameInvitationParams } from '../Types';
import API_ENDPOINTS, { GAME_ENDPOINT, PICKUP_GAME_ENDPOINT } from '@apis/Config/apiEndpoints';

export const gameRequestApi = async (
  gameRequestParam: GameRequestEndpointParams,
) => {
  const url = `${API_ENDPOINTS.GAME_REQUEST}?page=${gameRequestParam.page}&limit=10`;
  const response = await getData(url);
  return response;
};

export const gameRequestAcceptApi = async (
  gameId: number,
) => {
  const url = `${GAME_ENDPOINT}/${gameId}/${API_ENDPOINTS.GAME_REQUEST_ACCEPT}`;
  const response = await putData(url);
  return response;
};

export const pickupGameRequestRejectApi = async (
  params: PickupGameInvitationParams,
) => {
  const url = `${PICKUP_GAME_ENDPOINT}/${API_ENDPOINTS.GAME_DAY}/${params.gameId}/${params.gameDayId}/${API_ENDPOINTS.PICKUP_GAME_REQUEST_REJECT}`;
  const response = await putData(url);
  return response;
};

export const pickupGameRequestAcceptApi = async (
  params: PickupGameInvitationParams,
) => {
  const url = `${PICKUP_GAME_ENDPOINT}/${API_ENDPOINTS.GAME_DAY}/${params.gameId}/${params.gameDayId}/${API_ENDPOINTS.PICKUP_GAME_REQUEST_ACCEPT}`;
  const response = await putData(url);
  return response;
};

export const gameRequestRejectApi = async (
  gameId: number,
) => {
  const url = `${GAME_ENDPOINT}/${gameId}/${API_ENDPOINTS.PICKUP_GAME_REQUEST_REJECT}`;
  const response = await putData(url);
  return response;
};

export const pickupGameInvitationsApi = async (
  params: PickupGameInvitationParams,
) => {
  const url = `${PICKUP_GAME_ENDPOINT}/${API_ENDPOINTS.GAME_DAY}/${params?.gameId}/${params?.gameDayId}/${API_ENDPOINTS.GAME_INVITATIONS}`;
  const response = await getData(url);
  return response;
};
