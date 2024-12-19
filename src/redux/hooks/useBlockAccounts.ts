import { getblockAccountList } from '@redux/reducers/blockUserListSlice';
import { clearBlockUserState } from '@screens/UserProfile/reducers/blockUserSlice';
import { clearUnblockUserState } from '@screens/UserProfile/reducers/unblockUserSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useBlockedAccounts = () => {
  const dispatch = useDispatch();
  const { blockUserList, loading, error } = useSelector(
    state => state?.reducer?.blockUserList,
  );

  const getBlockList = () => {
    dispatch(clearUnblockUserState());
    dispatch(clearBlockUserState());
    dispatch(getblockAccountList());
  };

  return { getBlockList, blockUserList, loading, error };
};
