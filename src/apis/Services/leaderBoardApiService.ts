// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData, patchData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const leaderBoardApi = async (gameDayId: string) => {
  const response = await getData(
    `${API_ENDPOINTS.GET_LEADER_BOARD_DATA}${gameDayId}`,
  );
  return response;
};

export const gameCompleteApi = async (gameDayId: string) => {
  const response = await patchData(
    API_ENDPOINTS.GAME_COMPLETE.replace('<game_day_id>', gameDayId),
  );
  return response;
};
