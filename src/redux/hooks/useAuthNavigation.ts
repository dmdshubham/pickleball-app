import { useEffect } from 'react';
import { BOTTOM_TAB } from '@constants/screens';
import { useDispatch } from 'react-redux';
import { getUserDetail } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
// import { navigate } from '@utils/navUtils';
import { setToken } from '@utils/storageUtils';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { useNavigation } from '@react-navigation/native';

export const useAuthNavigation = (authData: any) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  useEffect(() => {
    const handleAuthData = async () => {
      if (authData?.token) {
        await setToken(authData.token);
        dispatch(setUserToken(authData.token));
        dispatch(getUserDetail());
      }
    };
    handleAuthData();
  }, [authData]);
};
