import { getblockAccountList } from '@redux/reducers/blockUserListSlice';
import { AppDispatch, RootState } from '@redux/store';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export const useBlockedAccounts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { blockUserList, loading, error } = useSelector(
    (state: RootState) => state?.reducer?.blockUserList,
  );

  const getBlockList = useCallback(() => {
    dispatch(getblockAccountList());
  }, [dispatch]);

  return { getBlockList, blockUserList, loading, error };
};
