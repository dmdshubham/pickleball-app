import { InputFieldError } from '@constants/labels';
import { HandleResetPasswordProps } from '../types';
import { navigate } from '@utils/navUtils';
import { RESET_PASSWORD_SUCCESS } from '@constants/screens';

export const useHandleResetPassword = () => {
  const handleResetPassword = ({
    newPassword,
    confirmPassword,
    setNewPasswordError,
    setConfirmPasswordError,
  }: HandleResetPasswordProps) => {
    switch (true) {
      case newPassword === '':
        setNewPasswordError('InputFieldError.EMPTY_PASSWORD');
        break;
      case confirmPassword === '':
        setConfirmPasswordError('InputFieldError.EMPTY_CONFIRM_PASSWORD');
        break;
      case newPassword !== confirmPassword:
        setConfirmPasswordError('InputFieldError.PASSWORD_NOT_MATCH');
        break;
      case newPassword.length < 8:
        setNewPasswordError('InputFieldError.VALID_PASSWORD');
        break;
      default:
        navigate(RESET_PASSWORD_SUCCESS, { fromResetPassword: true });
    }
  };

  const handleOnchange = (
    val: string,
    setFieldVal: (val: string) => void,
    setFieldError: (val: string) => void,
  ) => {
    setFieldVal(val);
    setFieldError('');
  };

  return { handleResetPassword, handleOnchange };
};
