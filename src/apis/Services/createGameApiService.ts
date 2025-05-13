import API_ENDPOINTS, { getScheduleList } from '@apis/Config/apiEndpoints';
import { getData, postData, putData } from '@apis/Config/commonRequests';
import { ScheduleListParams } from '@apis/Types';
import { CreateGamesParamsProps } from '@screens/CreateGame/CreateNewGame/types';

export const createNewGame = async (param: CreateGamesParamsProps) => {
  const response = await postData(API_ENDPOINTS.CREATE_NEW_GAME, param);
  return response;
};

export const editGameById = async (
  gameId: number,
  param: CreateGamesParamsProps,
) => {
  const url = `${API_ENDPOINTS.GET_GAME_DETAIL}/${gameId}`;
  const response = await putData(url, param);
  return response;
};

export const getScheduleListApi = async (params: ScheduleListParams) => {
  const response = await getData(getScheduleList(params));
  return response;
};
