import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAvailableTimeAPI } from '@apis/Services/availabilityService';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export const getAvailableTime = createAsyncThunk(
  `${SliceNames.getAvailableTime}/getAvailableTime`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAvailableTimeAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_AVAILABLE_TIME);
      return rejectWithValue(error);
    }
  },
);

const getAvailableTimeSlice = createSlice({
  name: SliceNames.getAvailableTime,
  initialState: {
    availableData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setAvailableData: (state, action) => {
      state.availableData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getAvailableTime.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAvailableTime.fulfilled, (state, action) => {
        state.loading = false;
        state.availableData = action?.payload;
      })
      .addCase(getAvailableTime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default getAvailableTimeSlice.reducer;
