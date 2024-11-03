import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { postData } from '@apis/Config/commonRequests';
import { CreateGamesParamsProps } from '@screens/CreateGame/CreateNewGame/types';

export const createNewGame = async (param: CreateGamesParamsProps) => {
  const response = await postData(API_ENDPOINTS.CREATE_NEW_GAME, param);
  return response;
};
