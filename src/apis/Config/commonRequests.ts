import { handleError } from '@apis/Utils/utils';
import { AxiosResponse } from 'axios';
import client from './axiosConfig';

type RequestFunction = (url: string, params?: any) => Promise<AxiosResponse>;

const handleRequest = async (
  request: RequestFunction,
  url: string,
  params?: any,
): Promise<AxiosResponse> => {
  try {
    const response = await request(url, params);
    return response.data;
  } catch (error) {
    if (error) {
      handleError(error);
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
