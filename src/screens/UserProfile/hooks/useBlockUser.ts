import { BlockUser, clearBlockUserState } from '../reducers/blockUserSlice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { clearUnblockUserState } from '../reducers/unblockUserSlice';

const useBlockUser = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { state: blockUserData, loading } = useSelector(
    (state: RootState) => state?.reducer?.blockUserSlice,
  );
  const handleBlockUser = (userId: string) => {
    dispatch(clearBlockUserState());
    dispatch(clearUnblockUserState());
    dispatch(BlockUser(userId));
  };
  return { handleBlockUser, blockUserData, loading };
};
export default useBlockUser;
