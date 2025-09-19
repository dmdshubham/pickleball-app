import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { replaceGameInviteSliceApi } from '@apis/Services/gameService';
import { ReplaceGameInviteParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const putReplaceGameInvite = createAsyncThunk(
  `${SliceNames.putReplaceGameInvite}/putReplaceGameInvite`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await replaceGameInviteSliceApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_INFO);
      return rejectWithValue(error);
    }
  },
);

const replaceGameInviteSlice = createSlice({
  name: SliceNames.putReplaceGameInvite,
  initialState: {
    replaceGameInviteData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setreplaceGameInviteSliceData: (state, action) => {
      state.replaceGameInviteData = action.payload;
    },
    resetreplaceGameInviteData: state => {
      state.replaceGameInviteData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(replaceGameInviteSlice.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(replaceGameInviteSlice.fulfilled, (state, action) => {
        state.loading = false;
        state.replaceGameInviteData = action.payload;
      })
      .addCase(replaceGameInviteSlice.rejected, (state, action) => {
        state.loading = false;
        replaceGameInviteSlice.error = action.error.message;
        state.replaceGameInviteData = null;
      });
  },
});

export const { resetreplaceGameInviteData } = replaceGameInviteSlice.actions;
export default replaceGameInviteSlice.reducer;
