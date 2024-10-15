import { useDispatch, useSelector } from 'react-redux';
import { clearUserState, updateUserDetail } from '../reducers/updateUserDetailsSlice';

export const useUpdateUserDetails = () => {
  const dispatch = useDispatch();
  const data = useSelector(state => state.reducer.updateUserDetails.state);

  const updateUserDetailAPI = params => {
    dispatch(updateUserDetail(params));
  };

  const clearUserStateData = () => {
    dispatch(clearUserState());
  };

  return { data, updateUserDetailAPI, clearUserStateData };
};
