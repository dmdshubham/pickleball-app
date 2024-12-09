import { useDispatch, useSelector } from 'react-redux';
import {
  loginUser,
  postConfirmVerificationCode,
  postSendVerificationCode,
  getCoutryCodeList,
} from '../reducers/authSlice';
import { LoginEndpointParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import { useState } from 'react';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, authData, CountryCodeList } = useSelector(
    (state: RootState) => state.reducer.login,
  );
  const [countryLoading, setCountryLoading] = useState<boolean>(false);
  const login = (params: LoginEndpointParams) => {
    dispatch(loginUser(params));
  };
  const fetchCountryCodeList = () => {
    setCountryLoading(true);
    dispatch(getCoutryCodeList()).finally(() => setCountryLoading(false));
  };

  return {
    loading,
    error,
    authData,
    login,
    fetchCountryCodeList,
    postConfirmVerificationCode,
    postSendVerificationCode,
    CountryCodeList,
    countryLoading,
    dispatch,
  };
};
