import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { addTimeInviteApi } from '@apis/Services/tiersService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { AddTimeInviteProps } from '@screens/BracketBuilder/types';

// Async thunk for handling user login
export const AddTimeInvite = createAsyncThunk(
  `${SliceNames.addTimeInvite}/AddTimeInvite`,
  async (params: AddTimeInviteProps, { rejectWithValue }) => {
    try {
      const response = await addTimeInviteApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const addTimeInviteSlice = createSlice({
  name: SliceNames.addTimeInvite,
  initialState: {
    timeInviteData: null,
    loading: false,
    error: null,
  },
  reducers: {
    resettierListSliceData: state => {
      state.timeInviteData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(AddTimeInvite.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(AddTimeInvite.fulfilled, (state, action) => {
        state.loading = false;
        state.timeInviteData = { success: true };
      })
      .addCase(AddTimeInvite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { resettierListSliceData } = addTimeInviteSlice.actions;
export default addTimeInviteSlice.reducer;
