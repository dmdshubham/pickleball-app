import client from '@apis/Config/axiosConfig';
import { RequestFunction } from '@apis/Config/commonRequests';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { Status } from '@enums/ENUM';
import { logoutUser, reset } from '@utils/navUtils';
import { AxiosError } from 'axios';
import { Alert } from 'react-native';
const alertRef = { current: false };
// Utility function to handle errors in the request
export const handleError = (error: AxiosError): Promise<AxiosError> => {
  if (error?.message === API_ERROR_RESPONSE.NO_INTERNET_CONNECTION) {
    return Promise.reject(error);
  }

  if (!error?.response) {
    Alert.alert(API_ERROR_RESPONSE.SERVER_ERROR);
  } else {
    const errorMessage = error?.response?.data?.error;

    if (errorMessage === API_ERROR_RESPONSE.FAV_COURT_SERVER_ERROR) {
      Alert.alert(API_ERROR_RESPONSE.FAV_COURT_ERROR);
      return;
    }

    const _handleError500 = () => {
      if (errorMessage?.includes(Status.Status400)) {
        Alert.alert(
          API_ERROR_RESPONSE.PHONE_NUMBER_ERROR,
          API_ERROR_RESPONSE.PHONE_NUMBER_NOT_VALID,
        );
      } else {
        Alert.alert(API_ERROR_RESPONSE.ERROR_500);
      }
    };

    switch (error?.response?.status) {
      case 400:
        Alert.alert(errorMessage);
        break;
      case 401:
        if (!alertRef.current) {
          alertRef.current = true; // Set the flag to true

          Alert.alert(API_ERROR_RESPONSE.ERROR_401, '', [
            {
              onPress: () => {
                logoutUser();
                alertRef.current = false;
              },
            },
          ]);
        }
        break;
      case 404:
        Alert.alert(API_ERROR_RESPONSE.ERROR_404);
        break;
      case 500:
        _handleError500();
        break;
      case 412:
        Alert.alert(API_ERROR_RESPONSE.ERROR_412);
        break;
      case 409:
        Alert.alert(errorMessage);
        break;
      default:
        Alert.alert(API_ERROR_RESPONSE.DEFAULT_ERROR_MESSAGE);
    }
  }

  return Promise.reject(error);
};

export const openPGAppHandle = () => {
  //will handle in upcoming PR
};

export const requestMethod = (request: RequestFunction) => {
  let method;
  request === client.get
    ? (method = 'GET')
    : request === client.post
      ? (method = 'POST')
      : request === client.patch
        ? (method = 'PATCH')
        : request === client.delete
          ? (method = 'DELETE')
          : (method = 'UNKNOWN');
  return method;
};

export const formattedPhoneNumber = (number: string) => {
  return number.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
};
