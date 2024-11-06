import { getRecentCourtsList } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { validationDataLocations } from '../../models/recentCourtsModel';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export const getRecentCourts = createAsyncThunk(
  `${SliceNames.recentCourts}/recentCourts`,
  async (_, { rejectWithValue }) => {
    try {
      let response = await getRecentCourtsList();
      response = validationDataLocations(response);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_RECENT_COURT_LIST);
      return rejectWithValue(error);
    }
  },
);

const recentCourtsSlice = createSlice({
  name: SliceNames.recentCourts,
  initialState: {
    recentCourts: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearRecentCourts: state => {
      state.recentCourts = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getRecentCourts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRecentCourts.fulfilled, (state, action) => {
        state.loading = false;
        state.recentCourts = action.payload;
      })
      .addCase(getRecentCourts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default recentCourtsSlice.reducer;
