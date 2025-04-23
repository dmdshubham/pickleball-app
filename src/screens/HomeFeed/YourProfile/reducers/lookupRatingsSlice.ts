import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { lookupRatingsAPI } from '@apis/Services/authApiService';

export const lookupRatings = createAsyncThunk(
  `${SliceNames.lookupRatings}/lookupRatings`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await lookupRatingsAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const lookupRatingsSlice = createSlice({
  name: SliceNames.lookupRatings,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearLookupRatingsState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(lookupRatings.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(lookupRatings.fulfilled, (state, action) => {
        state.loading = false;
        state.state = action?.payload;
      })
      .addCase(lookupRatings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearLookupRatingsState } = lookupRatingsSlice.actions;
export default lookupRatingsSlice.reducer;
