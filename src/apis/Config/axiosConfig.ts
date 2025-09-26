import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import NetInfo from '@react-native-community/netinfo'; // For React Native
import { Alert } from 'react-native';
import Config from 'react-native-config';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { getToken } from '@utils/storageUtils';
import {
  DATA_ENDPOINT,
  FEEDS_ENDPOINT,
  LOCATION_ENDPOINT,
  USER_FEEDS_ENDPOINT,
} from './apiEndpoints';
import { Buttons } from '@constants/labels';

const alertVisibleRef = { current: false }; // Mimic useRef for alert visibility

const client: AxiosInstance = axios.create({
  baseURL: `${Config.BASE_URL}`, //https://dev-api.pbgo.io
  timeout: 30000, // TODO : Reset it to the 15 sec once api request timeout reduced by be
  headers: {
    'Content-Type': 'application/json',
    //we can add more headers
  },
});

client.interceptors.request.use(
  async config => {
    const netState = await NetInfo.fetch();
    if (!netState.isConnected) {
      // You can throw an error or reject with custom info
      return Promise.reject({
        message: 'No internet connection',
        isOffline: true,
      });
    }
    // Added condition for pbgo_deals as we got the new API for Deals, once we got all APIs, will remove feed URL
    if (
      config.url &&
      config.url?.includes(USER_FEEDS_ENDPOINT) &&
      !config.url?.includes('pbgo_deals') &&
      !config.url?.includes('pbgo_news') &&
      !config.url?.includes('pbgo_events')
    ) {
      // for home feeds API, we are using different base url
      config.baseURL = Config.FEEDS_BASE_URL;
    }
    if (config.url && config.url?.includes(DATA_ENDPOINT)) {
      config.baseURL = Config.BASE_URL;
    } else if (config.url && config.url?.includes(LOCATION_ENDPOINT)) {
      // In UAT, for feed & location API, URL is https://uat.pbgo.io/
      config.baseURL = Config.LOCATION_BASE_URL;
    }
    if (config.url && config.url.includes('v2/deep_link')) {
      config.baseURL = Config.DEEP_LINK_BASE_URL;
    }
    if (!config.headers['PB-API-TOKEN']) {
      const token = await getToken();
      if (token) {
        config.headers.token = token;
      }
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

client.interceptors.response.use((response: AxiosResponse) => response);
export default client;
