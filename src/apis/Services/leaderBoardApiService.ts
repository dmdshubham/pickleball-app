// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const leaderBoardApi = async (poolId: string) => {
  const response = await getData(
    `${API_ENDPOINTS.GET_LEADER_BOARD_DATA}${poolId}`,
  );
  return response;
};
