import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { homeFeedStatsApi } from '@apis/Services/homeApiService';
import { HomeStateParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const homeFeedStats = createAsyncThunk(
  `${SliceNames.homeFeedStats}/fetchStats`,
  async (params: HomeStateParams, { rejectWithValue }) => {
    try {
      const response = await homeFeedStatsApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_STATS);
      return rejectWithValue(error);
    }
  },
);

const statsSlice = createSlice({
  name: SliceNames.homeFeedStats,
  initialState: {
    statsData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setStatsData: (state, action) => {
      state.statsData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(homeFeedStats.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(homeFeedStats.fulfilled, (state, action) => {
        state.loading = false;
        statsSlice.caseReducers.setStatsData(state, action);
      })
      .addCase(homeFeedStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setStatsData } = statsSlice.actions;
export default statsSlice.reducer;
