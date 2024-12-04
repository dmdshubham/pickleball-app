import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { friendsLookingToPlayApi } from '@apis/Services/friendsPlayService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { validateFriendsGameData } from '../../models/friendsGameModel';

export const friendsLookingToPlay = createAsyncThunk(
  `${SliceNames.friendsPlay}/friendsPlay`,
  async (pageNum, { rejectWithValue }) => {
    try {
      const response = await friendsLookingToPlayApi(pageNum);
      const modifiedRes = validateFriendsGameData(response);
      return modifiedRes;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.FRIENDS_LOOKING_TO_PLAY);
      return rejectWithValue(error);
    }
  },
);

const friendsPlaySlice = createSlice({
  name: SliceNames.friendsPlay,
  initialState: {
    friendsLookingToPlayData: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(friendsLookingToPlay.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.friendsLookingToPlayData = null;
      })
      .addCase(friendsLookingToPlay.fulfilled, (state, action) => {
        state.loading = false;
        state.friendsLookingToPlayData = action.payload;
      })
      .addCase(friendsLookingToPlay.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.friendsLookingToPlayData = null;
      });
  },
});

export default friendsPlaySlice.reducer;
