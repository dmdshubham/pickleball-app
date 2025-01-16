import { getData } from '@apis/Config/commonRequests';
import { GameRequestEndpointParams } from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const gameRequestApi = async (
  gameRequestParam: GameRequestEndpointParams,
) => {
  const url = `${API_ENDPOINTS.GAME_REQUEST}?page=${gameRequestParam.page}&limit=10`;
  const response = await getData(url);
  return response;
};
