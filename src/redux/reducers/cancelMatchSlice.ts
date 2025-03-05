import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { cancelMatchAPI, uncancelMatchAPI } from '@apis/Services/cancelMatchAPIService';

export const CancelMatch = createAsyncThunk(
  `${SliceNames.cancelMatch}/CancelMatch`,
  async (uuid: string, { rejectWithValue }) => {
    try {
      const response = await cancelMatchAPI(uuid);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CANCEL_MATCH);
      return rejectWithValue(error);
    }
  },
);

export const UnCancelMatch = createAsyncThunk(
    `${SliceNames.cancelMatch}/UnCancelMatch`,
    async (uuid: string, { rejectWithValue }) => {
      try {
        const response = await uncancelMatchAPI(uuid);
        return response;
      } catch (error) {
        sentryCaptureException(error, sentryEvents.UN_CANCEL_MATCH);
        return rejectWithValue(error);
      }
    },
  );

const cancelMatchSlice = createSlice({
  name: SliceNames.cancelMatch,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCancelMatchState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(CancelMatch.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(CancelMatch.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(CancelMatch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
      builder
      .addCase(UnCancelMatch.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(UnCancelMatch.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(UnCancelMatch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearCancelMatchState } = cancelMatchSlice.actions;
export default cancelMatchSlice.reducer;
