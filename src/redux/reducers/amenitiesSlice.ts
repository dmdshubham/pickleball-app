import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getAmenitiesAPI } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getAmenities = createAsyncThunk(
  `${SliceNames.amenities}/getAmenities`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAmenitiesAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_ALL_AMENITIES);
      return rejectWithValue(error);
    }
  },
);

const amenitiesSlice = createSlice({
  name: SliceNames.amenities,
  initialState: {
    amenities: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUserState: state => {
      state.amenities = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getAmenities.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAmenities.fulfilled, (state, action) => {
        state.loading = false;
        state.amenities = action.payload;
      })
      .addCase(getAmenities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default amenitiesSlice.reducer;
