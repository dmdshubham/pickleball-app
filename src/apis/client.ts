import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import NetInfo from '@react-native-community/netinfo'; // For React Native
import { Alert } from 'react-native';
import { handleError } from './utils';
import Config from 'react-native-config';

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
      Alert.alert('No internet connection. Please check your network settings.');
      return Promise.reject('No internet connection');
    }

    const token = 'auth token need to retrive'; // auth token saved in local storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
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
