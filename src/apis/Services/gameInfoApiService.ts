// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { postData } from '@apis/Config/commonRequests';
import { GameInfoEndpointParams } from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const gameInfoApi = async (credentials: GameInfoEndpointParams) => {
  const response = await postData(API_ENDPOINTS.GAME_INFO, credentials);
  return response;
};
