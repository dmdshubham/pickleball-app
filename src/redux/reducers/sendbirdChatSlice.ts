import { createSlice } from '@reduxjs/toolkit';
import { SliceNames } from '@constants/common';
import { FriendListTypes } from '../../types/common';

interface SendbirdChatStateTypes {
  friendListInfo: FriendListTypes[];
  loading: boolean;
}

const sendBirdInitialState: SendbirdChatStateTypes = {
  friendListInfo: [],
  loading: false,
};

const sendbirdChatSlice = createSlice({
  name: SliceNames.sendbirdChat,
  initialState: sendBirdInitialState,
  reducers: {
    updateFriendListInfo: (state, action) => {
      state.friendListInfo = action.payload;
    },
  },
});

export const { updateFriendListInfo } = sendbirdChatSlice.actions;
export default sendbirdChatSlice.reducer;
