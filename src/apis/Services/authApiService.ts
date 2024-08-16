// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { postData } from '@apis/Config/commonRequests';
import { LoginEndpointParams } from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const loginAPI = async (credentials: LoginEndpointParams) => {
  const response = await postData(API_ENDPOINTS.LOGIN, credentials);
  return response;
};
