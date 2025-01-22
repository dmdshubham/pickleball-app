import { useDispatch, useSelector } from 'react-redux';
import { gameInfo } from '@redux/reducers/gameInfoSlice';
import { GameInfoEndpointParams } from '@apis/Types';
import { useEffect } from 'react';
import { AppDispatch, RootState } from '@redux/store';
import { useUpdateUserDetails } from '@screens/PersonalInfo/hooks/useUpdateUserDetails';
import { Steps } from '@constants/common';
import { PostForgotPasswordProps } from '../types';
import {
  callForgotPassword,
  clearForgotPasswordData,
} from '../reducers/forgotPasswordSlice';

export const useForgotPassword = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, forgotPasswordData } = useSelector(
    (state: RootState) => state.reducer.forgotPasswordSlice,
  );

  const postForgotPassword = (params: PostForgotPasswordProps) => {
    dispatch(callForgotPassword(params));
  };

  const callClearForgotPasswordData = () => {
    dispatch(clearForgotPasswordData());
  };

  return {
    loading,
    error,
    forgotPasswordData,
    postForgotPassword,
    callClearForgotPasswordData,
  };
};
