import { useEffect } from 'react';
import { BOTTOM_TAB } from '@constants/screens';
import { Keys } from '@constants/common';
import { storeData } from '@utils/authUtils';
import { useDispatch } from 'react-redux';
import { getUserDetail } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import { navigate } from '@utils/navUtils';

export const useAuthNavigation = (authData: any) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleAuthData = async () => {
      if (authData?.token) {
        await storeData(Keys.TOKEN, authData.token);
        dispatch(getUserDetail());
        navigate(BOTTOM_TAB);
      }
    };
    handleAuthData();
  }, [authData]);
};
