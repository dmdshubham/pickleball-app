import { AxiosError } from 'axios';
import { Alert } from 'react-native';

// Utility function to handle errors in the request
export const handleError = (error: AxiosError): Promise<AxiosError> => {
  if (error.message === 'No internet connection') {
    return Promise.reject(error);
  }

  if (!error.response) {
    Alert.alert(
      'We had trouble connecting to the server. Please try again later.',
    );
  } else {
    switch (error.response.status) {
    case 401:
      Alert.alert(
        'Unauthorized',
        'You are not authorized. Please log in again.',
      );
      break;
    case 404:
      Alert.alert('Requested resource not found.');
      break;
    case 500:
      Alert.alert('Server error. Please try again later.');
      break;
    default:
      Alert.alert('An unexpected error occurred.');
    }
  }
  return Promise.reject(error);
};
