import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPendingRequestApi } from '@apis/Services/userProfileService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getPendingRequestList = createAsyncThunk(
  `${SliceNames.pendingRequestList}/getPendingRequestList`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPendingRequestApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_INFO);
      return rejectWithValue(error);
    }
  },
);

const pendingRequestSlice = createSlice({
  name: SliceNames.pendingRequestList,
  initialState: {
    pendingRequestData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setgetpendingRequestData: (state, action) => {
      state.pendingRequestData = action.payload;
    },
    resetPendingRequestData: state => {
      state.pendingRequestData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getPendingRequestList.pending, state => {
        state.loading = true;
        state.error = null;
        state.pendingRequestData = null;
      })
      .addCase(getPendingRequestList.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingRequestData = action.payload;
      })
      .addCase(getPendingRequestList.rejected, (state, action) => {
        state.loading = false;
        pendingRequestSlice.error = action.error.message;
        state.pendingRequestData = null;
      });
  },
});

export const { resetPendingRequestData } = pendingRequestSlice.actions;
export default pendingRequestSlice.reducer;
