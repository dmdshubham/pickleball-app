import { clearPaddleData, clearStatusState, getUserStatus, updateUserStatus } from '@redux/reducers/statusSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useUserStatus = () => {
  const dispatch = useDispatch();
  const { status, loading, error } = useSelector((state) => state?.reducer?.userStatus);

  const getStatus = () => {
    dispatch(getUserStatus());
  };

  const updateStatus = async(statusData) => {
    let updateStatusRes = await dispatch(updateUserStatus(statusData));
    return updateStatusRes.payload
  };

  const clearStatus = () => {
    dispatch(clearStatusState());
  };

  const clearUnlockedPaddle = () => {
    dispatch(clearPaddleData());
  };

  return { status, loading, error, getStatus, updateStatus, clearStatus, clearUnlockedPaddle };
};
