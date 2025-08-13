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
import { authorize } from 'react-native-app-auth';
import { decodeJWTPayload } from '@utils/commonUtils';
import { setAccessToken } from '@utils/storageUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { LOGIN_SSO } from '@constants/screens';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { ssoLoginConfig } from '../../config/ssoConfig';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, authData, CountryCodeList, status } = useSelector(
    (state: RootState) => state.reducer.login,
  );
  const userProps = useUserTrackingProps();
  const [countryLoading, setCountryLoading] = useState<boolean>(false);
  const [ssoLoading, setSSOLoading] = useState<boolean>(false);
  const login = (params: LoginEndpointParams | string) => {
    dispatch(loginUser(params));
  };
  const fetchCountryCodeList = () => {
    setCountryLoading(true);
    dispatch(getCoutryCodeList()).finally(() => setCountryLoading(false));
  };
  console.log('authData~~~', authData);
  console.log('error~~~', error);

  const ssoLogin = async () => {
    setSSOLoading(true);
    try {
      const authState = await authorize(ssoLoginConfig);
      if (authState.idToken && authState.accessToken) {
        const userData = decodeJWTPayload(
          authState.idToken,
          authState.accessToken,
        );
        if (userData) {
          console.log('pb_user_token', userData.accessToken.ext.pb_user_token);
          setAccessToken(authState.accessToken);
          await login(userData.accessToken.ext.pb_user_token);
          amplitudeTrackEvent(amplitudeEvents.CONTINUE, userProps, {
            screenName: LOGIN_SSO,
            email: userData.idToken.email,
          });
        }
      }
    } catch (error) {
      console.error(API_ERROR_RESPONSE.SSO_LOGIN_ERROR, error);
    } finally {
      setSSOLoading(false);
    }
  };

  return {
    loading,
    error,
    authData,
    login,
    fetchCountryCodeList,
    ssoLogin,
    ssoLoading,
    postConfirmVerificationCode,
    postSendVerificationCode,
    CountryCodeList,
    countryLoading,
    dispatch,
    status,
  };
};
