import { useDispatch, useSelector } from 'react-redux';
import { SsoForgotPasswordProps } from '@apis/Types';
import {
  resetData,
  ssoForgotPassword,
} from '@redux/reducers/ssoForgotPasswordSlice';
import { AppDispatch, RootState } from '@redux/store';

export const useSsoForgotPassword = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, ssoForgotPasswordData } = useSelector(
    (state: RootState) => state.reducer.ssoForgotPasswordSlice,
  );

  const callChangeUserPassword = (params: SsoForgotPasswordProps) => {
    dispatch(ssoForgotPassword(params));
  };

  const callResetChangeUserPassword = () => {
    dispatch(resetData());
  };

  return {
    loading,
    error,
    ssoForgotPasswordData,
    callChangeUserPassword,
    callResetChangeUserPassword,
  };
};
