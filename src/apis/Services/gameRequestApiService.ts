import { getData, putData } from '@apis/Config/commonRequests';
import { GameRequestEndpointParams } from '../Types';
import API_ENDPOINTS, { GAME_ENDPOINT } from '@apis/Config/apiEndpoints';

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

export const gameRequestRejectApi = async (
  gameId: number,
) => {
  const url = `${GAME_ENDPOINT}/${gameId}/${API_ENDPOINTS.GAME_REQUEST_REJECT}`;
  const response = await putData(url);
  return response;
};
