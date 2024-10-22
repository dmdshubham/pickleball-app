import { InputFieldError } from '@constants/labels';
import { LOGIN_WITH_PASSWORD } from '@constants/screens';
import { isEmailValid } from '@utils/authUtils';

export const loginWithPassword = ({ navigation, emailVal, setError }) => {
  if (emailVal === '') {
    setError('InputFieldError.EMPTY_EMAIL');
  } else if (!isEmailValid(emailVal)) {
    setError('InputFieldError.VALID_EMAIL');
  } else {
    navigation.navigate(LOGIN_WITH_PASSWORD, { email: emailVal });
  }
};
