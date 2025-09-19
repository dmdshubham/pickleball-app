// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import moment from 'moment';
import { DateFormat, UnitOfTime } from '@constants/common';

export const getHostedGamesApi = async () => {
  const date = moment().startOf(UnitOfTime.day).utc().format(DateFormat.YYYY_MM_DDTHH_mm_ss_z);
  const response = await getData(
    `${API_ENDPOINTS.HOSTED_GAME_REQUEST}?date=${date}&page=1&limit=10`,
  );
  return response;
};
