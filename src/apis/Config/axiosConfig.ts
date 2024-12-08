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
} from './apiEndpoints';
import { Buttons } from '@constants/labels';

const alertVisibleRef = { current: false }; // Mimic useRef for alert visibility
const alertRef = { current: false }; // Mimic useRef for alert visibility

const client: AxiosInstance = axios.create({
  baseURL: `${Config.BASE_URL}`, //https://dev-api.pbgo.io
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    //we can add more headers
  },
});

client.interceptors.request.use(
  async config => {
    if (config.url && config.url?.includes(FEEDS_ENDPOINT)) {
      // for home feeds API, we are using different base url
      config.baseURL = Config.FEEDS_BASE_URL;
    }
    if (config.url && config.url?.includes(DATA_ENDPOINT)) {
      config.baseURL = Config.PICKELBALL_BASE_URL;
    } else if (config.url && config.url?.includes(LOCATION_ENDPOINT)) {
      // In UAT, for feed & location API, URL is https://uat.pbgo.io/
      config.baseURL = Config.LOCATION_BASE_URL;
    }

    const state = await NetInfo.fetch();
    if (!state.isConnected && !alertVisibleRef.current) {
      alertVisibleRef.current = true; // Set the flag to true
      Alert.alert(
        API_ERROR_RESPONSE.NO_INTERNET_TITLE,
        API_ERROR_RESPONSE.NO_INTERNET,
        [
          {
            text: Buttons.OK,
            onPress: () => {
              alertVisibleRef.current = false; // Reset the flag when dismissed
            },
          },
        ],
        { cancelable: false },
      );
      return Promise.reject(API_ERROR_RESPONSE.NO_INTERNET);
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
let count = 0;

client.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response) {
      // Extract the detailed error message
      const { data, status, headers } = error.response;
      console.error('Response Error Details:', {
        message: data, // Error message from the server
        status, // HTTP status code
        headers, // Response headers
      });

      // You can also handle specific status codes if needed
      if (status === 400) {
        console.error('Bad Request:', data);
      }
      const firstErrorMatch = data.match(/({.*?})/);

      const firstError = JSON.parse(firstErrorMatch[1]);
      // Optionally return the error response for further handling
      return Promise.reject(firstError);
    } else {
      if (count === 0) {
        // Handle errors that don't have a response (e.g., network errors)
        alertRef.current = true;
        Alert.alert(
          API_ERROR_RESPONSE.NO_INTERNET_TITLE,
          API_ERROR_RESPONSE.NO_INTERNET,
          [
            {
              text: Buttons.OK,
              onPress: () => {
                count = 0;
                alertRef.current = false; // Reset the flag when dismissed
              },
            },
          ],
          { cancelable: false },
        );
      }

      count += 1;
      console.error('Network or Axios error:', error.message);
      return Promise.reject(error.message);
    }
  },
);
export default client;
