import { clearStatusState, getUserStatus, updateUserStatus } from '@redux/reducers/statusSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useUserStatus = () => {
  const dispatch = useDispatch();
  const { status, loading, error } = useSelector((state) => state?.reducer?.userStatus);

  const getStatus = () => {
    dispatch(getUserStatus());
  };

  const updateStatus = (statusData) => {
    dispatch(updateUserStatus(statusData));
  };

  const clearStatus = () => {
    dispatch(clearStatusState());
  };

  return { status, loading, error, getStatus, updateStatus, clearStatus };
};
