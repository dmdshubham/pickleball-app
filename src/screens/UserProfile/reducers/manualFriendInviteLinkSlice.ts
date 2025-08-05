import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { manualFriendInviteLinkAPI } from '@apis/Services/manualInviteService';
import { ManualFriendInviteLinkApiProps } from '../types';

export const ManualFriendInviteLink = createAsyncThunk(
  `${SliceNames.manualFriendInviteLink}/ManualFriendInviteLink`,
  async (params: ManualFriendInviteLinkApiProps, { rejectWithValue }) => {
    try {
      const response = await manualFriendInviteLinkAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const manualFriendInviteLinkSlice = createSlice({
  name: SliceNames.manualFriendInviteLink,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearManualFriendInviteLinkState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(ManualFriendInviteLink.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ManualFriendInviteLink.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(ManualFriendInviteLink.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearManualFriendInviteLinkState } = manualFriendInviteLinkSlice.actions;
export default manualFriendInviteLinkSlice.reducer;
