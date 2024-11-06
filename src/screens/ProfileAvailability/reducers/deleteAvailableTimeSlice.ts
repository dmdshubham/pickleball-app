import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { DeleteAvailabilityProps } from '../types';
import { deleteAvailableTimeAPI } from '@apis/Services/availabilityService';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export const deleteAvailableTime = createAsyncThunk(
  `${SliceNames.deleteAvailableTime}/deleteAvailableTime`,
  async (params: DeleteAvailabilityProps, { rejectWithValue }) => {
    try {
      const response = await deleteAvailableTimeAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_AVAILABLE_TIME);
      return rejectWithValue(error);
    }
  },
);

const deleteAvailableTimeSlice = createSlice({
  name: SliceNames.deleteAvailableTime,
  initialState: {
    deleteData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setAvailableData: (state, action) => {
      state.deleteData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(deleteAvailableTime.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAvailableTime.fulfilled, (state, action) => {
        state.loading = false;
        state.deleteData = action;
      })
      .addCase(deleteAvailableTime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default deleteAvailableTimeSlice.reducer;
