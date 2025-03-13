import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { SliceNames } from '@constants/common';
import { startOverMatches } from '@apis/Services/bracketApiService';

export const startOverMatchesThunk = createAsyncThunk(
  `${SliceNames.startOverMatches}/startOverMatchesThunk`,
  async (
    options: { gameDayId: string; params: string[] },
    { rejectWithValue },
  ) => {
    try {
      const response = await startOverMatches(
        options.gameDayId,
        options.params,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.START_OVER_MATCHES);
      return rejectWithValue(error);
    }
  },
);

const startOverMatchesSlice = createSlice({
  name: SliceNames.startOverMatches,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearStartOverMatchesState: (state) => {
      state.data = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startOverMatchesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(startOverMatchesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = { startOverMatchesSuccess: true };
      })
      .addCase(startOverMatchesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'startOverMatches failed';
      });
  },
});

export const { clearStartOverMatchesState } = startOverMatchesSlice.actions;
export default startOverMatchesSlice.reducer;
