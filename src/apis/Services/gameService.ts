// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData, putData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { ReplaceGameInviteParams } from '@apis/Types';

export const joinGameApi = async (joiningCode: string) => {
  const url = `${API_ENDPOINTS.JOIN_GAME}/${joiningCode}`;
  const response = await getData(url);
  return response;
};

export const getCalendarEvents = async (from_date: string, to_date: string) => {
  const url = `${API_ENDPOINTS.CALENDAR_EVENTS}from_date=${from_date}&to_date=${to_date}`;
  const response = await getData(url);
  return response;
};

export const getGameDetailApi = async (gameId: number) => {
  const url = `${API_ENDPOINTS.GET_GAME_DETAIL}/${gameId}`;
  const response = await getData(url);
  return response;
};

export const replaceGameInviteSliceApi = async (
  data: ReplaceGameInviteParams,
) => {
  const url = `${API_ENDPOINTS.REPLACE_GAME_INVITE}`;
  const response = await putData(url, data);
  return response;
};
