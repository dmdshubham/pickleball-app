import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { errorMessage } from '@constants/errorMessage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define a constant for the key used in AsyncStorage
const TOKEN_KEY = 'authToken';

export const setToken = async (token: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.SAVE_TOKEN_ON_LOGIN);
    throw new Error(errorMessage.FAILED_TO_SAVE_TOKEN);
  }
};

export const getToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.RETRIVE_TOKEN);
    throw new Error(errorMessage.FAILED_TO_RETRIVE_TOKEN);
  }
};

export const removeToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.REWOKE_TOKEN_ON_LOGOUT);
    throw new Error(errorMessage.FAILED_TO_REMOVE_TOKEN);
  }
};

// Define a constant for the key used in AsyncStorage
const ACCESS_TOKEN_KEY = 'accessToken';
const SUB_TOKEN = 'subToken';
export const setAccessToken = async (token: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(ACCESS_TOKEN_KEY, token);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.SAVE_ACCESS_TOKEN_ON_LOGIN);
    throw new Error(errorMessage.FAILED_TO_SAVE_TOKEN);
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(ACCESS_TOKEN_KEY);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.RETRIVE_ACCESS_TOKEN);
    throw new Error(errorMessage.FAILED_TO_RETRIVE_TOKEN);
  }
};

export const removeAccessToken = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(ACCESS_TOKEN_KEY);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.REWOKE_ACCESS_TOKEN_ON_LOGOUT);
    throw new Error(errorMessage.FAILED_TO_REMOVE_TOKEN);
  }
};

export const setSub = async (subToken: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(SUB_TOKEN, subToken);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.SUB_TOKEN);
    throw new Error(errorMessage.FAILED_TO_SAVE_SUB_TOKEN);
  }
};

export const getSub = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(SUB_TOKEN);
  } catch (error) {
    sentryCaptureException(error, sentryEvents.SUB_TOKEN);
    throw new Error(errorMessage.FAILED_TO_RETRIVE_SUB_TOKEN);
  }
};
