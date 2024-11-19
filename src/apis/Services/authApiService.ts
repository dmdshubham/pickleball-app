// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData, patchData, postData } from '@apis/Config/commonRequests';
import { ChangePasswordParams, LoginEndpointParams } from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { UpdateUserDetailsApiPropType } from '@screens/PersonalInfo/types';

export const loginAPI = async (credentials: LoginEndpointParams) => {
  const response = await postData(API_ENDPOINTS.LOGIN, credentials);
  return response;
};

export const logoutAPI = async () => {
  const response = await postData(API_ENDPOINTS.LOGOUT, null);
  return response;
};

export const emailLookUpAPI = async (email: string) => {
  const response = await getData(`${API_ENDPOINTS.EMAIL_LOOK_UP}${email}`);
  return response;
};

export const signupAPI = async (params: Array<Object>) => {
  const response = await postData(API_ENDPOINTS.SIGNUP, params);
  return response;
};

export const getUserDetailsAPI = async () => {
  const response = await getData(API_ENDPOINTS.USERS);
  return response;
};

export const updateUserDetailsAPI = async (params: UpdateUserDetailsApiPropType) => {
  const response = await patchData(API_ENDPOINTS.USERS, params);
  return response;
};

export const getUserRatings = async () => {
  const response = await getData(API_ENDPOINTS.POST_RATINGS);
  return response;
};

export const changePasswordAPI = async (params: ChangePasswordParams) => {
  const response = await postData(API_ENDPOINTS.CHANGE_PASSWORD, params);
  return response;
};

export const emailVerificationAPI = async (tokennumber: string) => {
  const response = await getData(
    API_ENDPOINTS.EMAIL_VERIFICATION + tokennumber,
  );
  return response;
};

export const deleteAccountAPI = async () => {
  const response = await getData(API_ENDPOINTS.DELETE_ACCOUNT);
  return response;
};
