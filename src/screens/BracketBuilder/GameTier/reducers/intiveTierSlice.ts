import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { intiveTier1Api } from '@apis/Services/tiersService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const intiveTier1 = createAsyncThunk(
  `${SliceNames.intiveTier1Slice}/intiveTier1`,
  async (gameId: string, { rejectWithValue }) => {
    try {
      const response = await intiveTier1Api(gameId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const intiveTier1Slice = createSlice({
  name: SliceNames.intiveTier1Slice,
  initialState: {
    tier1Data: null,
    loading: false,
    error: null,
  },
  reducers: {
    settier1Data: (state, action) => {
      state.tier1Data = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(intiveTier1.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(intiveTier1.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.current_page > Length.length1) {
          let updatedtierListSlice = [
            ...state?.tier1Data?.results,
            ...action.payload.results,
          ];
          state.tier1Data = {
            ...action.payload,
            results: updatedtierListSlice,
          };
        } else {
          state.tier1Data = { ...action.payload };
        }
      })
      .addCase(intiveTier1.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { settier1Data } = intiveTier1Slice.actions;
export default intiveTier1Slice.reducer;
