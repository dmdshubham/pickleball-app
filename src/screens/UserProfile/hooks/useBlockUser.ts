import { BlockUser, clearBlockUserState } from '../reducers/blockUserSlice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { clearUnblockUserState } from '../reducers/unblockUserSlice';
import { useEffect } from 'react';

const useBlockUser = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { state: blockUserData, loading } = useSelector(
    (state: RootState) => state?.reducer?.blockUserSlice,
  );

  useEffect(() => {
    dispatch(clearBlockUserState());
    dispatch(clearUnblockUserState());
  }, []);
  const handleBlockUser = (userId: string) => {
    dispatch(clearBlockUserState());
    dispatch(clearUnblockUserState());
    dispatch(BlockUser(userId));
  };
  return { handleBlockUser, blockUserData, loading };
};
export default useBlockUser;
