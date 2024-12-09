import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  updateFriendListInfo,
  getDiscoverGroupList,
} from '@redux/reducers/sendbirdChatSlice';
import { FriendListTypes } from '../../types/common';
import { FriendsListData } from '../../data/DummyDataList';

export const useSendbirdChatInfo = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, friendListInfo, discoverGroupList } = useSelector(
    (state: RootState) => state.reducer?.sendBirdChat,
  );

  useEffect(() => {
    if (friendListInfo?.length === 0) {
      dispatch(updateFriendListInfo(FriendsListData));
    }
  }, [dispatch]);

  const setFriendListInfo = (newFriends: FriendListTypes[]) => {
    dispatch(updateFriendListInfo([...friendListInfo, ...newFriends]));
  };

  const fetchDiscoverGroupList = () => {
    dispatch(getDiscoverGroupList());
  };

  return {
    loading,
    friendListInfo,
    setFriendListInfo,
    fetchDiscoverGroupList,
    discoverGroupList,
  };
};
