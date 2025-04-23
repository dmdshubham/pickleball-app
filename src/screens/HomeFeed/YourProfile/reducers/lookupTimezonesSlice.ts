import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { lookupTimezonesAPI } from '@apis/Services/authApiService';

export const lookupTimezones = createAsyncThunk(
  `${SliceNames.lookupTimezones}/lookupTimezones`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await lookupTimezonesAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const lookupTimezonesSlice = createSlice({
  name: SliceNames.lookupTimezones,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearLookupTimezonesState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(lookupTimezones.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(lookupTimezones.fulfilled, (state, action) => {
        state.loading = false;
        state.state = action?.payload;
      })
      .addCase(lookupTimezones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearLookupTimezonesState } = lookupTimezonesSlice.actions;
export default lookupTimezonesSlice.reducer;
