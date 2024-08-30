import { useDispatch, useSelector } from 'react-redux';
import { updateUserDetail } from '../reducers/updateUserDetailsSlice';

export const useUpdateUserDetails = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(
    state => state.reducer.updateUserDetails,
  );

  console.log(data);

  const updateUserDetailAPI = params => {
    dispatch(updateUserDetail(params));
  };

  return { data, loading, error, updateUserDetailAPI };
};
