import { getData, postData } from '@apis/Config/commonRequests';
import { RemovePlayerEndpointParams } from '../Types';
import API_ENDPOINTS, { GAME_ENDPOINT } from '@apis/Config/apiEndpoints';

export const removePlayerFromGameApi = async (
  removePlayerParams: RemovePlayerEndpointParams,
) => {
  const url = `${GAME_ENDPOINT}/${removePlayerParams.gameId}${API_ENDPOINTS.REMOVE_GAME_PLAYER}${removePlayerParams.player_id}`;
  const response = await getData(url);
  return response;
};
