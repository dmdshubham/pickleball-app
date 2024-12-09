import { errorMessage } from '@constants/errorMessage';
import { LOGIN_SUCCESS, SIGNUP_EMAIL } from '@constants/screens';
import { authUser, unAuthUser } from '@redux/reducers/authRoles';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { emailVerification } from '@redux/reducers/emailVerificationSlice';
import { navigate } from '@utils/navUtils';
import { setToken } from '@utils/storageUtils';
import { Linking } from 'react-native';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';

export const useEmailVarification = () => {
  const { userDetails, loading, error } = useSelector(
    (state:RootState) => state.reducer.emailVerification,
  );
  const [isDeepLinkTriggered, setIsDeepLinkTriggered] = useState<boolean>(false);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const navigationSuccessScreen = async () => {
      if (userDetails?.token) {
        await setToken(userDetails?.token);
        dispatch(setUserToken(userDetails?.token));
        dispatch(authUser());
        navigate(LOGIN_SUCCESS);
      } else if (error && !isDeepLinkTriggered) {
        dispatch(unAuthUser());
        navigate(SIGNUP_EMAIL);
      }
    };

    navigationSuccessScreen();
  }, [userDetails?.token, error, isDeepLinkTriggered]);

  function extractToken(url: string): string | null {
    try {
      const queryString = url.split('?')[1];
      if (!queryString) {
        throw new Error(errorMessage.NO_QUERY_STRING);
      }
      const params = queryString.split('&');
  
      for (const param of params) {
        const [key, value] = param.split('=');
        if (key === 'secret') {
          return value;
        }
      }
  
      return null;
    } catch (error) {
      console.error(error);
      setIsDeepLinkTriggered(false);
      return null;
    }
  }

  useEffect(() => {
    const handleOpenURL = async (event) => {
      const { url } = event;   
      if (url?.includes('validate-email')) {
        const token = extractToken(url);

        dispatch(emailVerification(token));
      }   
    };
  
    Linking.addEventListener('url', handleOpenURL);
    return () => Linking.removeAllListeners('url');
  }, []);
  return { loading };
};
