import { BlockUser } from '../reducers/blockUserSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';

const useBlockUser = () => {
  const dispatch = useDispatch<AppDispatch>();
  const handleBlockUser = (userId: string) => {
    console.log('userId', userId);

    dispatch(BlockUser(userId));
  };
  return { handleBlockUser };
};
export default useBlockUser;
