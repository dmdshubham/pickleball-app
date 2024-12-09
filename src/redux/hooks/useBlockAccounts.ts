
import { getblockAccountList } from '@redux/reducers/blockUserListSlice';
import { useDispatch, useSelector } from 'react-redux';

export const useBlockedAccounts = () => {
  const dispatch = useDispatch();
  const { blockUserList, loading, error } = useSelector(
    state => state?.reducer?.blockUserList,
  );

  const getBlockList = () => {
    dispatch(getblockAccountList());
  };

  return { getBlockList, blockUserList, loading, error };
};
