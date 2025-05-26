import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { manualInviteAPI } from '@apis/Services/manualInviteService';
import { ManualInviteApiProps } from '../types';

export const ManualInvite = createAsyncThunk(
  `${SliceNames.manualInvite}/ManualInvite`,
  async (params: ManualInviteApiProps, { rejectWithValue }) => {
    try {
      const response = await manualInviteAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const manualInviteSlice = createSlice({
  name: SliceNames.manualInvite,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearManualInviteState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(ManualInvite.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ManualInvite.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(ManualInvite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearManualInviteState } = manualInviteSlice.actions;
export default manualInviteSlice.reducer;
