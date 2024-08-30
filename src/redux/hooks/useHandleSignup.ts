import { useState } from 'react';
import { useSignup } from '@redux/hooks/useSignup';
import { Labels } from '@constants/labels';

export const useHandleSignup = (email: string) => {
  const { signup, data, loading, error } = useSignup();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [inputError, setError] = useState('');

  const handleContinue = () => {
    if (password !== confirmPassword) {
      setError(Labels.authentication.Error_Message);
    } else if (password.length < 8) {
      setError(Labels.authentication.Password_Length_Error);
    } else {
      const params = {
        first_name: 'Rajeev',
        last_name: 'S',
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
      signup(params);
    }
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
  };
};
