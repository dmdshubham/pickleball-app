// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData, postData } from '@apis/Config/commonRequests';
import { GameInfoEndpointParams, GameSettingParams } from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const gameInfoApi = async (credentials: GameInfoEndpointParams) => {
  const response = await postData(API_ENDPOINTS.GAME_INFO, credentials);
  return response;
};

export const getGameInfoApi = async () => {
  const response = await getData(API_ENDPOINTS.GAME_INFO);
  return response;
};

export const gameSettingApi = async (params: GameSettingParams) => {
  const response = await postData(API_ENDPOINTS.GAME_SETTING, params);
  return response;
};
