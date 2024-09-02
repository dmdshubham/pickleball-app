import { useState } from 'react';
import { useSignup } from '@redux/hooks/useSignup';
import { InputFieldError, Labels } from '@constants/labels';
import { UseHandleSignupProps } from '@screens/PersonalInfo/types';

export const useHandleSignup = ({
  email,
  firstName,
  surName,
}: UseHandleSignupProps) => {
  const { signup, data, loading, error } = useSignup();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [inputError, setError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleContinue = () => {
    if (password === '') {
      setPasswordError(InputFieldError.EMPTY_PASSWORD);
    } else if (confirmPassword === '') {
      setError(InputFieldError.EMPTY_CONFIRM_PASSWORD);
    } else if (password !== confirmPassword) {
      setError(Labels.authentication.Error_Message);
    } else if (password.length < 8) {
      setError(Labels.authentication.Password_Length_Error);
    } else {
      const params = {
        first_name: firstName,
        last_name: surName,
        phone: '1961961961',
        email,
        password,
        date_created: '2024-07-19T09:56:25.083Z',
        phone_country_id: 91,
        country_id: 0,
        state_id: 0,
        zip: '411220',
        gender: 'Male',
        dob: '1982-07-19T09:56:25.083Z',
        created_from_platform_id: 0,
        custom_url: '',
        force_recreation: true,
      };
      console.log('oparams', params);

      signup(params);
    }
  };
  const handleSetPassword = value => {
    setPassword('');
    setPassword(value);
  };

  const handleSetConfirmPassword = value => {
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
