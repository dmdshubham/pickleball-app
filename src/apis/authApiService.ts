// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { postData } from './commonRequests';
import { LoginEndpointParams } from './Types';

export const loginAPI = async (url: string, params: LoginEndpointParams) => {
  const response = await postData(url, params);
  return response;
};
