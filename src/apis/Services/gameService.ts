// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const joinGameApi = async (joiningCode: string) => {
  const url = `${API_ENDPOINTS.JOIN_GAME}/${joiningCode}`;
  const response = await getData(url);
  return response;
};