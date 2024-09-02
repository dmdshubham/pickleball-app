import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import NetInfo from '@react-native-community/netinfo'; // For React Native
import { Alert } from 'react-native';
import { handleError } from '../Utils/utils';
import Config from 'react-native-config';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { retrieveData } from '@utils/authUtils';
import { Keys } from '@constants/common';

const client: AxiosInstance = axios.create({
  baseURL: `${Config.BASE_URL}`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    //we can add more headers
  },
});

client.interceptors.request.use(
  async config => {
    const state = await NetInfo.fetch();
    if (!state.isConnected) {
      Alert.alert(API_ERROR_RESPONSE.NO_INTERNET);
      return Promise.reject(API_ERROR_RESPONSE.NO_INTERNET);
    }
    const token =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InJhamVldjE4LnNoYXJtYUBwaWNrbGViYWxsLmNvbSIsInV1aWQiOiJkOTEwOTkxZS0wMWY2LTQzY2UtODRjOC04YTcxNjA2MjJhNTIiLCJ0b2tlbiI6ImU3ZWViZWYzLTA5NmQtNDI4NS04YzUwLTIzMTY0NjIyYzYzMiIsImV4cCI6MTc1NjU1MTg4NSwibmJmIjoxNzI1MDE1ODg1LCJpYXQiOjE3MjUwMTU4ODV9.fVd80yY_p1Djksj1vrFw7VoQp6QKrBK-yNFb-7LY2qI'; // await retrieveData(Keys.TOKEN);

    if (token) {
      config.headers.token = token;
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
