import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getUserDetail } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import { setToken } from '@utils/storageUtils';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { authUser } from '@redux/reducers/authRoles';
import { useAuth } from './useAuth';
import { navigate } from '@utils/navUtils';
import { DELETED_ACCOUNT } from '@constants/screens';

export const useAuthNavigation = (authData: any) => {
  const dispatch = useDispatch();
  const { status } = useAuth();

  useEffect(() => {
    const handleAuthData = async () => {
      if (authData?.token) {
        await setToken(authData.token);
        dispatch(authUser());
        dispatch(setUserToken(authData.token));
        dispatch(getUserDetail());
      } else if (status === 403) {
        navigate(DELETED_ACCOUNT);
      }
    };
    handleAuthData();
  }, [authData, status]);
};
