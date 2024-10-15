import { useDispatch, useSelector } from 'react-redux';
import { updateUserDetail } from '../reducers/updateUserDetailsSlice';
import { clearUserState } from '../reducers/getUserDetailsSlice';

export const useUpdateUserDetails = () => {
  const dispatch = useDispatch();
  const data = useSelector(state => state.reducer.updateUserDetails.state);
  console.log('data', data);

  const updateUserDetailAPI = params => {
    dispatch(updateUserDetail(params));
  };

  const clearUserStateData = () => {
    dispatch(clearUserState());
  };

  return { data, updateUserDetailAPI, clearUserStateData };
};
