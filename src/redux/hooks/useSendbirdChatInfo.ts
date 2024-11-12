import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { updateFriendListInfo } from '@redux/reducers/sendbirdChatSlice';
import { FriendListTypes } from '../../types/common';
import { FriendsListData } from '../../data/DummyDataList';

export const useSendbirdChatInfo = () => {
  const dispatch = useDispatch();
  const { loading, friendListInfo } = useSelector(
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

  return { loading, friendListInfo, setFriendListInfo };
};
