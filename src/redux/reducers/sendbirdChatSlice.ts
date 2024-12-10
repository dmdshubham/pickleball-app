import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { SliceNames } from '@constants/common';
import { DiscoverGroupList, FriendListTypes } from '../../types/common';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  discoverGroupList,
  requestJoinGroup,
} from '@apis/Services/groupService';
import { updateDiscoverGroupListing } from '../../models/discoverGroupModal';

interface SendbirdChatStateTypes {
  friendListInfo: FriendListTypes[];
  loading: boolean;
  discoverGroupList: DiscoverGroupList[];
}

const sendBirdInitialState: SendbirdChatStateTypes = {
  friendListInfo: [],
  loading: false,
  discoverGroupList: [],
};

export const getDiscoverGroupList = createAsyncThunk(
  `${SliceNames.sendbirdChat}/getDiscoverGroupList`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await discoverGroupList();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_DISCOVER_GROUP_LIST);
      return rejectWithValue(error);
    }
  },
);
export const discoverGroupJoinRequest = createAsyncThunk(
  `${SliceNames.sendbirdChat}/discoverGroupJoinRequest`,
  async (groupId: string, { rejectWithValue }) => {
    try {
      const response = await requestJoinGroup(groupId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DISCOVER_GROUP_JOIN_REQUEST);
      return rejectWithValue(error);
    }
  },
);

const sendbirdChatSlice = createSlice({
  name: SliceNames.sendbirdChat,
  initialState: sendBirdInitialState,
  reducers: {
    updateFriendListInfo: (state, action) => {
      state.friendListInfo = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(getDiscoverGroupList.pending, state => {
      state.loading = true;
    });
    builder.addCase(getDiscoverGroupList.fulfilled, (state, action) => {
      const updatedData = updateDiscoverGroupListing(action.payload);
      state.loading = false;
      state.discoverGroupList = updatedData;
    });
    builder.addCase(getDiscoverGroupList.rejected, state => {
      state.loading = false;
    });
  },
});

export const { updateFriendListInfo } = sendbirdChatSlice.actions;
export default sendbirdChatSlice.reducer;
