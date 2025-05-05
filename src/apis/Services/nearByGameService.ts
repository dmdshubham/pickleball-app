// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { NearByGameParams } from '@apis/Types';

export const getNearByGameApi = async (params: NearByGameParams) => {
  const response = await getData(
    `${API_ENDPOINTS.NEAR_BY_GAME}?page=${params?.page}&limit=${params?.limit}&date=${params?.date}&lat=${params?.lat}&long=${params?.long}${params?.filterParam ?? ""}`,
  );
  return response;
};
