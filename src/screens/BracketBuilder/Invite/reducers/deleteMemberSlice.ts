import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { deleteMembersApi } from '@apis/Services/tiersService';

import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const deleteMember = createAsyncThunk(
  `${SliceNames.deleteMember}/deleteMember`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await deleteMembersApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const deleteMemberSlice = createSlice({
  name: SliceNames.deleteMember,
  initialState: {
    deleteData: null,
    loading: false,
    error: null,
  },
  reducers: {
    resetData: state => {
      state.deleteData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(deleteMember.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteMember.fulfilled, state => {
        state.loading = false;
        state.deleteData = { success: true };
      })
      .addCase(deleteMember.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { resetData } = deleteMemberSlice.actions;
export default deleteMemberSlice.reducer;
