// TODO: APIs related to Auth like login, logout, password change, forget password etc

import { getData, patchData, postData } from '@apis/Config/commonRequests';
import {
  ChangePasswordParams,
  ContactSupportProps,
  LoginEndpointParams,
  SsoForgotPasswordProps,
} from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { PBGO_TOKEN_VALUE } from '@constants/common';
import { UpdateUserDetailsApiPropType } from '@screens/PersonalInfo/types';

export const loginAPI = async (credentials: LoginEndpointParams) => {
  const response = await postData(API_ENDPOINTS.LOGIN, credentials);
  return response;
};

export const loginAuthAPI = async (pbUserToken: string) => {
  const response = await getData(API_ENDPOINTS.AUTH, {
    'PB-USER-TOKEN': pbUserToken,
  });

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

export const updateUserDetailsAPI = async (
  params: UpdateUserDetailsApiPropType,
) => {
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

export const countryCodeList = async () => {
  const response = await getData(API_ENDPOINTS.COUNTRY_CODES, {
    'PB-API-TOKEN': PBGO_TOKEN_VALUE,
  });
  return response;
};

export const sendVerificationCode = async (params: {
  phone: string;
  calling_code: string;
}) => {
  const response = await postData(API_ENDPOINTS.SEND_OTP, params);
  return response;
};

export const confirmVerificationCode = async (params: {
  phone: string;
  calling_code: string;
  code: string;
  phone_country_id: number;
}) => {
  const response = await postData(API_ENDPOINTS.CONFRIM_OTP, params);
  return response;
};

export const ssoForgotPasswordAPI = async (params: SsoForgotPasswordProps) => {
  const response = await postData(API_ENDPOINTS.SSO_FORGOT_PASSWORD, params);
  return response;
};

export const ContactSupportAPI = async (params: ContactSupportProps) => {
  const response = await postData(API_ENDPOINTS.CONTACT_SUPPORT, params);
  return response;
};

export const lookupRatingsAPI = async () => {
  const response = await getData(API_ENDPOINTS.LOOKUP_RATINGS);
  return response;
};

export const lookupTimezonesAPI = async () => {
  const response = await getData(API_ENDPOINTS.LOOKUP_TIMEZONES);
  return response;
};

export const getUserLocationsAPI = async params => {
  const response = await getData(
    `${API_ENDPOINTS.USER_LOCATIONS}?location_ids=${params}`,
  );
  return response;
};
