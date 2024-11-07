import { AxiosResponse } from 'axios';
import client from './axiosConfig';
import API_ENDPOINTS from './apiEndpoints';
import { Alert } from 'react-native';
import { errorMessage } from '@constants/errorMessage';
import { handleError } from '@apis/Utils/utils';
import { API_RESPONSE } from '@constants/apiResponse';

type RequestFunction = (url: string, params?: any) => Promise<AxiosResponse>;

const handleRequest = async (
  request: RequestFunction,
  url: string,
  params?: any,
): Promise<AxiosResponse> => {
  try {
    let response = {};

    if (
      url === API_ENDPOINTS.UPLOAD_PROFILE_IMAGE ||
      url === API_ENDPOINTS.UPLOAD_COURT_IMAGE || 
      url === API_ENDPOINTS.UPLOAD_GROUP_IMAGE
    ) {
      response = await request(url, params, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    } else if (url.includes(API_ENDPOINTS.EMAIL_VERIFICATION)) {
      response = await request(url, params, {
        headers: {
          'exclude-token': true,
        },
      });
    } else {
      response = await request(url, params);
    }
    return response.data;
  } catch (error) {
    if (error) {
      if(error?.response?.data?.error === API_RESPONSE.INCORRECT_USERNAME_PASSWORD) {
        Alert.alert(errorMessage.INCORRECT_PASSWORD);
      }
      else if (error?.response?.data?.error) {
        handleError(error);
      } else {
        Alert.alert(errorMessage.INTERNAL_SERVER_ERROR);
      }
    }
    throw error;
  }
};

export const getData = (url: string) => {
  return handleRequest(client.get, url);
};

export const postData = (url: string, params: any) => {
  return handleRequest(client.post, url, params);
};

export const patchData = (url: string, params: any) => {
  return handleRequest(client.patch, url, params);
};

export const deleteData = (url: string) => {
  return handleRequest(client.delete, url);
};
