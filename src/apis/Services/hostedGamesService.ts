// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const getHostedGameList = async () => {
  const date = new Date();
  const response = await getData(
    `${API_ENDPOINTS.HOSTED_GAME_REQUEST}${date}&page=1&limit=25`,
  );
  return response;
};
