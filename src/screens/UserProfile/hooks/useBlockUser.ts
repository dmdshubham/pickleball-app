import { BlockUser } from '../reducers/blockUserSlice';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';

const useBlockUser = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { state: blockUserData, loading } = useSelector(
    (state: RootState) => state?.reducer?.blockUserSlice,
  );
  const handleBlockUser = (userId: string) => {
    dispatch(BlockUser(userId));
  };
  return { handleBlockUser, blockUserData, loading };
};
export default useBlockUser;
