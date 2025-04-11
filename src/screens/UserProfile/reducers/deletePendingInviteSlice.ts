import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { deletePendingInviteAPI } from '@apis/Services/userProfileService';

export const deletePendingInvite = createAsyncThunk(
  `${SliceNames.deletePendingInvite}/deletePendingInvite`,
  async (userId, { rejectWithValue }) => {
    try {
      const response = await deletePendingInviteAPI(userId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const deletePendingInviteSlice = createSlice({
  name: SliceNames.deletePendingInvite,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    cleardeletePendingInviteState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(deletePendingInvite.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePendingInvite.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(deletePendingInvite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { cleardeletePendingInviteState } =
  deletePendingInviteSlice.actions;
export default deletePendingInviteSlice.reducer;
