import { Alert } from 'react-native';
import { AxiosError } from 'axios';

import client from '@apis/Config/axiosConfig';
import { RequestFunction } from '@apis/Config/commonRequests';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { Status } from '@enums/ENUM';
import { logoutUser, reset } from '@utils/navUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Height, Timeout, ToastEnumType } from '@constants/common';
import { isiOS } from '@constants/platform';

const alertRef = { current: false };
// Utility function to handle errors in the request
export const handleError = (error: AxiosError): Promise<AxiosError> => {
  // Don't show toast for cancelled requests
  if (error?.name === 'CanceledError' || error?.code === 'ERR_CANCELED' || error?.message?.includes('canceled')) {
    return Promise.reject(error);
  }
  
  if (error?.message === API_ERROR_RESPONSE.NO_INTERNET_CONNECTION) {
    return Promise.reject(error);
  }
  
  if (!error?.response) {
    ShowGlobalToast(
      API_ERROR_RESPONSE.SERVER_ERROR,
      ToastEnumType.error,
      Timeout.timeout10Sec,
    );
  } else {
    const errorMessage = error?.response?.data?.error;
    if (errorMessage === API_ERROR_RESPONSE.FAV_COURT_SERVER_ERROR) {
      ShowGlobalToast(
        API_ERROR_RESPONSE.FAV_COURT_ERROR,
        ToastEnumType.error,
        Timeout.timeout3Sec,
        ToastEnumType.modal,
      );
    }

    const _handleError500 = () => {
      if (errorMessage?.includes(Status.Status400)) {
        ShowGlobalToast(
          API_ERROR_RESPONSE.PHONE_NUMBER_NOT_VALID,
          ToastEnumType.error,
          Timeout.timeout3Sec,
          ToastEnumType.modal,
        );
      } else {
        ShowGlobalToast(
          API_ERROR_RESPONSE.ERROR_500,
          ToastEnumType.error,
          Timeout.timeout3Sec,
          ToastEnumType.modal,
        );
      }
    };

    switch (error?.response?.status) {
      case 400:
        ShowGlobalToast(
          errorMessage,
          ToastEnumType.error,
          Timeout.timeout3Sec,
          ToastEnumType.modal,
        );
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
        ShowGlobalToast(
          API_ERROR_RESPONSE.ERROR_404,
          ToastEnumType.error,
          Timeout.timeout3Sec,
          ToastEnumType.modal,
        );
        break;
      case 500:
        _handleError500();
        break;
      case 412:
        ShowGlobalToast(
          API_ERROR_RESPONSE.ERROR_412,
          ToastEnumType.error,
          Timeout.timeout3Sec,
          ToastEnumType.modal,
        );
        break;
      case 409:
        ShowGlobalToast(
          errorMessage,
          ToastEnumType.error,
          Timeout.timeout3Sec,
          ToastEnumType.modal,
        );
        break;
      case 403:
        if (error?.response?.status && error?.response?.data?.date_removed) {
          break;
        }
      default:
        ShowGlobalToast(
          API_ERROR_RESPONSE.DEFAULT_ERROR_MESSAGE,
          ToastEnumType.error,
          Timeout.timeout3Sec,
          ToastEnumType.modal,
        );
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
export const getDropdownHeight = () => {
  return isiOS ? Height.height185 : Height.height198;
};  