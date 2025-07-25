// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import moment from 'moment';

export const getHostedGamesApi = async () => {
  const date = moment.utc().startOf('day').format('YYYY-MM-DDTHH:mm:ss[Z]');
  const response = await getData(
    `${API_ENDPOINTS.HOSTED_GAME_REQUEST}?date=${date}&page=1&limit=10`,
  );
  return response;
};
