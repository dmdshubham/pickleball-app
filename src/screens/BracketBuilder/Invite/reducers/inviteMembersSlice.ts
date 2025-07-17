import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { inviteMembersApi } from '@apis/Services/tiersService';

import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const inviteMembers = createAsyncThunk(
  `${SliceNames.inviteMembers}/inviteMembers`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await inviteMembersApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const inviteMembersSlice = createSlice({
  name: SliceNames.inviteMembers,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    setData: (state, action) => {
      state.data = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(inviteMembers.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(inviteMembers.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.current_page > Length.length1) {
          let updatedDeals = [
            ...state?.data?.results,
            ...action.payload.results,
          ];
          state.data = { ...action.payload, results: updatedDeals };
        } else {
          state.data = { ...action.payload };
        }
      })
      .addCase(inviteMembers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setData } = inviteMembersSlice.actions;
export default inviteMembersSlice.reducer;
