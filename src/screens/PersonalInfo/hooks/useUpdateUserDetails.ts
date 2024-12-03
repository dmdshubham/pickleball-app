import { useDispatch, useSelector } from 'react-redux';
import {
  clearUserState,
  updateUserDetail,
} from '../reducers/updateUserDetailsSlice';
import { AppDispatch, RootState } from '@redux/store';
import { UpdateUserDetailsApiPropType } from '../types';

export const useUpdateUserDetails = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, state } = useSelector(
    (state: RootState) => state.reducer.updateUserDetails,
  );

  let data = state ?? {};

  const updateUserDetailAPI = (params: UpdateUserDetailsApiPropType) => {
    dispatch(updateUserDetail(params));
  };

  const clearUserStateData = () => {
    dispatch(clearUserState());
  };

  return { data, loading, updateUserDetailAPI, clearUserStateData };
};
