import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import NetInfo from '@react-native-community/netinfo'; // For React Native
import { Alert } from 'react-native';
import { handleError } from '../Utils/utils';
import Config from 'react-native-config';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { Keys } from '@constants/common';
import { retrieveData } from '@utils/authUtils';

const client: AxiosInstance = axios.create({
  baseURL: `${Config.BASE_URL}`, 
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    //we can add more headers
  },
});

client.interceptors.request.use(
  async (config) => {
    const state = await NetInfo.fetch();
    if (!state.isConnected) {
      Alert.alert(API_ERROR_RESPONSE.NO_INTERNET);
      return Promise.reject(API_ERROR_RESPONSE.NO_INTERNET);
    }

    const token = await retrieveData(Keys.TOKEN);
    if (token) {
      config.headers['token'] = token;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

client.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => handleError(error),
);

export default client;
