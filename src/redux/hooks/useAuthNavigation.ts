import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getUserDetail } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import { setToken } from '@utils/storageUtils';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { authUser } from '@redux/reducers/authRoles';
import { useAuth } from './useAuth';
import { navigate } from '@utils/navUtils';
import { DELETED_ACCOUNT } from '@constants/screens';
import { useConnection } from '@sendbird/uikit-react-native';

export const useAuthNavigation = (authData: any) => {
  const dispatch = useDispatch();
  const { status } = useAuth();
  const { connect } = useConnection();

  useEffect(() => {
    const handleAuthData = async () => {
      if (authData?.token) {
        await connectSendbird();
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

  const connectSendbird = async () => {
    connect(`${authData?.uuid}`, {
      nickname: `${authData?.first_name} ${authData?.last_name}`,
    })
      .then(user => {})
      .catch(_err => {
        console.log('Error::', _err);
      });
  };
};
