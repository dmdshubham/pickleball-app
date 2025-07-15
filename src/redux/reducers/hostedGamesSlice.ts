import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getHostedGamesApi } from '@apis/Services/hostedGamesService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getHostedGames = createAsyncThunk(
  `${SliceNames.getHostedGames}/getHostedGames`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getHostedGamesApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_STATS);
      return rejectWithValue(error);
    }
  },
);

const hostedGamesSlice = createSlice({
  name: SliceNames.getHostedGames,
  initialState: {
    hostedGamesData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setStatsData: (state, action) => {
      state.hostedGamesData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getHostedGames.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getHostedGames.fulfilled, (state, action) => {
        state.loading = false;
        hostedGamesSlice.caseReducers.setStatsData(state, action);
      })
      .addCase(getHostedGames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setStatsData } = hostedGamesSlice.actions;
export default hostedGamesSlice.reducer;
