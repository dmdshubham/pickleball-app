import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '@redux/store';
import {
  clearUnblockUserState,
  UnblockUser,
} from '../reducers/unblockUserSlice';
import { clearBlockUserState } from '../reducers/blockUserSlice';

const useUnblockUser = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { state: unblockUserData, loading } = useSelector(
    state => state?.reducer?.unblockUserSlice,
  );

  const handleUnblockUser = (userId: string) => {
    dispatch(clearBlockUserState());
    dispatch(clearUnblockUserState());
    dispatch(UnblockUser(userId));
  };
  return { handleUnblockUser, unblockUserData, loading };
};
export default useUnblockUser;
