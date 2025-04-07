import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getFriendsCountApi } from '@apis/Services/userProfileService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getFriendsCount = createAsyncThunk(
  `${SliceNames.friendsCount}/getFriendsCount`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getFriendsCountApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_INFO);
      return rejectWithValue(error);
    }
  },
);

const getFriendsCountSlice = createSlice({
  name: SliceNames.friendsCount,
  initialState: {
    friendsCountData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setgetfriendsCountData: (state, action) => {
      state.friendsCountData = action.payload;
    },
    resetfriendsCountData: state => {
      state.friendsCountData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getFriendsCount.pending, state => {
        state.loading = true;
        state.error = null;
        state.friendsCountData = null;
      })
      .addCase(getFriendsCount.fulfilled, (state, action) => {
        state.loading = false;
        state.friendsCountData = action.payload;
      })
      .addCase(getFriendsCount.rejected, (state, action) => {
        state.loading = false;
        getFriendsCountSlice.error = action.error.message;
        state.friendsCountData = null;
      });
  },
});

export const { resetfriendsCountData } = getFriendsCountSlice.actions;
export default getFriendsCountSlice.reducer;
