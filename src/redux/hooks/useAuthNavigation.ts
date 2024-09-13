import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getUserDetail } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import { setToken } from '@utils/storageUtils';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { authUser } from '@redux/reducers/authRoles';

export const useAuthNavigation = (authData: any) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleAuthData = async () => {
      if (authData?.token) {
        await setToken(authData.token);
        dispatch(authUser());
        dispatch(setUserToken(authData.token));
        dispatch(getUserDetail());
      }
    };
    handleAuthData();
  }, [authData]);
};
