import { AxiosResponse } from 'axios';
import client from './axiosConfig';
import API_ENDPOINTS from './apiEndpoints';
import NetInfo from '@react-native-community/netinfo';
import { errorMessage } from '@constants/errorMessage';
import { handleError, requestMethod } from '@apis/Utils/utils';
import { API_ERROR_RESPONSE, API_RESPONSE } from '@constants/apiResponse';
import { ErrorKey, RequestMethodsEnum } from '@enums/ENUM';
import { ShowGlobalToast } from '@utils/toastProvider';
import {
  CountInt,
  DeletedAccountDate,
  TimeInSeconds,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { logoutUser } from '@utils/navUtils';

export type RequestFunction = (
  url: string,
  data?: any,
  config?: any,
) => Promise<AxiosResponse>;
let count = CountInt.count0;
const handleRequest = async (
  request: RequestFunction,
  url: string,
  data?: any,
  header?: Record<string, string>,
  additionalConfig?: any,
): Promise<AxiosResponse> => {
  try {
    // Default headers based on URL conditions
    const defaultHeaders: Record<string, string> = {};

    if (
      url === API_ENDPOINTS.UPLOAD_PROFILE_IMAGE ||
      url === API_ENDPOINTS.UPLOAD_COURT_IMAGE ||
      url === API_ENDPOINTS.UPLOAD_GROUP_IMAGE
    ) {
      defaultHeaders['Content-Type'] = 'multipart/form-data';
    } else if (url.includes(API_ENDPOINTS.EMAIL_VERIFICATION)) {
      defaultHeaders['exclude-token'] = 'true';
    }

    const headers = { ...defaultHeaders, ...header };
    const config = { headers, ...additionalConfig };

    let response;
    if (requestMethod(request) === RequestMethodsEnum.GET) {
      response = await request(url, config);
    } else if (requestMethod(request) === RequestMethodsEnum.DELETE) {
      response = await request(url, { data, headers });
    } else {
      response = await request(url, data, config);
    }
    count = CountInt.count0;
    return response?.data;
  } catch (error: any) {
    const apiError = error?.response?.data?.error;
    const netState = await NetInfo.fetch();
    const isOffline = !netState.isConnected;

    if (isOffline) {
      return { data: null } as AxiosResponse<any, any>;
    }
    count += CountInt.count1;
    if (error?.response?.data?.date_removed) {
      DeletedAccountDate.date_removed = error?.response?.data?.date_removed;
    } else if (error?.response?.data?.error.includes(API_RESPONSE.ERROR_404)) {
      return { data: null } as AxiosResponse<any, any>;
    } else if (apiError === API_RESPONSE.INCORRECT_USERNAME_PASSWORD) {
      count === CountInt.count1
        ? ShowGlobalToast(
            errorMessage.INCORRECT_PASSWORD,
            ToastEnumType.error,
            TimeInSeconds.TIME_1000,
            ToastEnumType.modal,
            false,
            () => {
              count = CountInt.count0;
            },
          )
        : null;
    } else if (error?.error === ErrorKey.INVALID_INPUT) {
      count === CountInt.count1
        ? ShowGlobalToast(
            API_ERROR_RESPONSE.INVALID_INPUT_MESSAGE,
            ToastEnumType.error,
            TimeInSeconds.TIME_1000,
            ToastEnumType.modal,
            false,
            () => {
              count = CountInt.count0;
            },
          )
        : null;
    } else if (
      error?.config?.url?.includes(API_ERROR_RESPONSE.GET_GAME_DETAILS_ERROR) ||
      error?.config?.url?.includes(API_ERROR_RESPONSE.PROFILE)
    ) {
      count === CountInt.count1
        ? ShowGlobalToast(
            apiError,
            ToastEnumType.error,
            TimeInSeconds.TIME_1000,
            ToastEnumType.modal,
            true,
            () => {
              count = CountInt.count0;
            },
          )
        : null;
    } else if (apiError) {
      let toastErrorMesssage = apiError;
      if (apiError === API_ERROR_RESPONSE.TOKEN_REQUIRED) {
        toastErrorMesssage = API_ERROR_RESPONSE.PLEASE_LOGIN;
        count === CountInt.count1
          ? setTimeout(() => {
              ShowGlobalSignUpModal();
            }, Timeout.timeout100)
          : null;
      } else {
        if (count === CountInt.count1) {
          count = CountInt.count0;
          setTimeout(
            () => {
              ShowGlobalToast(
                toastErrorMesssage,
                ToastEnumType.error,
                TimeInSeconds.TIME_1000,
                ToastEnumType.modal,
                false,
                () => {
                  if (
                    apiError === API_ERROR_RESPONSE.Unauthorized ||
                    apiError === API_ERROR_RESPONSE.UserAccountDeleted
                  ) {
                    logoutUser();
                  }
                },
              );
            },
            url.includes(API_ENDPOINTS.POST_RATINGS)
              ? Timeout.timeout2Sec
              : Timeout.timeout100,
          );
        }
      }
    } else {
      // Don't handle cancelled errors
      if (
        !(
          error?.name === 'CanceledError' ||
          error?.code === 'ERR_CANCELED' ||
          error?.message?.includes('canceled')
        )
      ) {
        count === CountInt.count1 ? handleError(error) : null;
      }
    }
    throw error;
  }
};

export const getData = (
  url: string,
  headers?: Record<string, string>,
  config?: any,
) => {
  return handleRequest(client.get, url, undefined, headers, config);
};

export const postData = (
  url: string,
  data: any,
  headers?: Record<string, string>,
) => {
  return handleRequest(client.post, url, data, headers);
};

export const patchData = (
  url: string,
  data?: any,
  headers?: Record<string, string>,
) => {
  return handleRequest(client.patch, url, data, headers);
};

export const deleteData = (
  url: string,
  headers?: Record<string, string>,
  data?: any,
) => {
  return handleRequest(client.delete, url, data, headers);
};
export const putData = (
  url: string,
  data?: any,
  headers?: Record<string, string>,
) => {
  return handleRequest(client.put, url, data, headers);
};
