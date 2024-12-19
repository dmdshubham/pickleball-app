import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { UnblockUser } from '../reducers/unblockUserSlice';

const useUnblockUser = () => {
  const dispatch = useDispatch<AppDispatch>();
  const handleUnblockUser = (userId: string) => {
    console.log('userId', userId);

    dispatch(UnblockUser(userId));
  };
  return { handleUnblockUser };
};
export default useUnblockUser;
