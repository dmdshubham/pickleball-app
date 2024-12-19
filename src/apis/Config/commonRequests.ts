import { AxiosResponse, AxiosError } from 'axios';
import client from './axiosConfig';
import API_ENDPOINTS from './apiEndpoints';
import { Alert } from 'react-native';
import { errorMessage } from '@constants/errorMessage';
import { handleError, requestMethod } from '@apis/Utils/utils';
import { API_ERROR_RESPONSE, API_RESPONSE } from '@constants/apiResponse';
import { ErrorKey, RequestMethodsEnum } from '@enums/ENUM';
export type RequestFunction = (
  url: string,
  data?: any,
  config?: any,
) => Promise<AxiosResponse>;
const handleRequest = async (
  request: RequestFunction,
  url: string,
  data?: any,
  header?: Record<string, string>,
): Promise<AxiosResponse> => {
  let count = 0;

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

    let response;
    if (requestMethod(request) === RequestMethodsEnum.GET) {
      response = await request(url, { headers });
    } else {
      console.log('url~~~~~~~~~~~~', url);

      response = await request(url, data, { headers });
    }
    // console.log('response~~~~~~~~~~~~', response);

    return response?.data;
  } catch (error: any) {
    const apiError = error?.response?.data?.error;
    if (apiError === API_RESPONSE.INCORRECT_USERNAME_PASSWORD) {
      count += 1;
      count == 1 ? Alert.alert(errorMessage.INCORRECT_PASSWORD) : null;
    } else if (apiError) {
      count += 1;
      count == 1 ? handleError(error) : null;
    } else if (error?.error === ErrorKey.INVALID_INPUT) {
      count += 1;

      count == 1 ? Alert.alert(API_ERROR_RESPONSE.INVALID_INPUT_MESSAGE) : null;
    } else {
      count += 1;
      count == 1 ? Alert.alert(errorMessage.INTERNAL_SERVER_ERROR) : null;
    }
    throw error;
  }
};

export const getData = (url: string, headers?: Record<string, string>) => {
  return handleRequest(client.get, url, undefined, headers);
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

export const deleteData = (url: string, headers?: Record<string, string>) => {
  return handleRequest(client.delete, url, undefined, headers);
};
export const putData = (
  url: string,
  data?: any,
  headers?: Record<string, string>,
) => {
  return handleRequest(client.put, url, data, headers);
};
