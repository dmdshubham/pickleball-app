import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getFriendsApi } from '@apis/Services/userProfileService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getFriendList = createAsyncThunk(
  `${SliceNames.friendList}/getFriendList`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await getFriendsApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_INFO);
      return rejectWithValue(error);
    }
  },
);

const friendsListSlice = createSlice({
  name: SliceNames.friendList,
  initialState: {
    friendsData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setgetFriendsData: (state, action) => {
      state.friendsData = action.payload;
    },
    resetFriendsData: state => {
      state.friendsData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getFriendList.pending, state => {
        state.loading = true;
        state.error = null;
        state.friendsData = null;
      })
      .addCase(getFriendList.fulfilled, (state, action) => {
        state.loading = false;
        state.friendsData = action.payload;
      })
      .addCase(getFriendList.rejected, (state, action) => {
        state.loading = false;
        friendsListSlice.error = action.error.message;
        state.friendsData = null;
      });
  },
});

export const { resetFriendsData } = friendsListSlice.actions;
export default friendsListSlice.reducer;
