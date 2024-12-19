import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { UnblockUser } from '../reducers/unblockUserSlice';

const useUnblockUser = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { state: unblockUserData, loading } = useSelector(
    state => state?.reducer?.unblockUserSlice,
  );

  const handleUnblockUser = (userId: string) => {
    dispatch(UnblockUser(userId));
  };
  return { handleUnblockUser, unblockUserData, loading };
};
export default useUnblockUser;
