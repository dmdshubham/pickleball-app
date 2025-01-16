import { useState } from 'react';
import { useSignup } from '@redux/hooks/useSignup';
import { InputFieldError, Labels } from '@constants/labels';
import { UseHandleSignupProps } from '@screens/PersonalInfo/types';
import { useChangePassword } from './useChangePassword';
import { isPasswordValid } from '@utils/authUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { SIGNUP_PASSWORD } from '@constants/screens';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useSsoForgotPassword } from './useSsoForgotPassword';

export const useHandleSignup = ({
  email,
  firstName,
  surName,
  isResend = false,
  resendPassword,
  changePassword,
  secret,
}: UseHandleSignupProps) => {
  const { signup, data, loading, error } = useSignup();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [inputError, setError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const { callChangeUserPassword } = useSsoForgotPassword();
  const userProps = useUserTrackingProps();

  const handleContinue = () => {
    if (isResend) {
      const params = {
        first_name: firstName,
        last_name: surName,
        phone: '1961961961',
        email,
        password: resendPassword,
        date_created: '2024-07-19T09:56:25.083Z',
        phone_country_id: 0,
        country_id: 231,
        state_id: 3956,
        zip: '00000',
        gender: 'M',
        dob: '1982-07-19T09:56:25.083Z',
        created_from_platform_id: 0,
        custom_url: '',
        force_recreation: true,
      };
      signup(params);
    }
    if (password === '') {
      setPasswordError('InputFieldError.EMPTY_PASSWORD');
    } else if (!isPasswordValid(password)) {
      setPasswordError('InputFieldError.VALID_PASSWORD');
    } else if (confirmPassword === '') {
      setError('InputFieldError.EMPTY_CONFIRM_PASSWORD');
    } else if (password !== confirmPassword) {
      setError('Labels.authentication.Error_Message');
    } else if (password.length < 8) {
      setError('Labels.authentication.Password_Length_Error');
    } else if (changePassword) {
      const params = {
        url: secret,
        password: password,
      };

      callChangeUserPassword(params);
    } else {
      const params = {
        first_name: firstName,
        last_name: surName,
        phone: '1961961961',
        email,
        password,
        date_created: '2024-07-19T09:56:25.083Z',
        phone_country_id: 0,
        country_id: 231,
        state_id: 3956,
        zip: '00000',
        gender: 'M',
        dob: '1982-07-19T09:56:25.083Z',
        created_from_platform_id: 0,
        custom_url: '',
        force_recreation: true,
      };
      signup(params);
      amplitudeTrackEvent(amplitudeEvents.CONTINUE, userProps, {
        screenName: SIGNUP_PASSWORD,
      });
    }
  };
  const handleSetPassword = (value: string) => {
    setPasswordError('');
    setPassword(value);
  };

  const handleSetConfirmPassword = (value: string) => {
    setError('');
    setConfirmPassword(value);
  };

  return {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    inputError,
    handleContinue,
    loading,
    error,
    data,
    setError,
    passwordError,
    handleSetPassword,
    handleSetConfirmPassword,
  };
};
