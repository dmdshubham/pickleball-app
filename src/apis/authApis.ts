// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { postData } from './commonRequests';
import { loginEndpointParams } from './Types';

export const loginAPI = async (url: string, params: loginEndpointParams) => {
  const response = await postData(url, params);
  return response;
};
