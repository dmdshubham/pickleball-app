import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getNearByGameApi } from '@apis/Services/nearByGameService';
import { NearByGameParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const nearByGame = createAsyncThunk(
  `${SliceNames.nearByGame}/nearByGame`,
  async (params: NearByGameParams, { rejectWithValue }) => {
    try {
      const response = await getNearByGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.ADD_FAVORITE_COURT_LOCATION);
      return rejectWithValue(error);
    }
  },
);

const nearByGameSlice = createSlice({
  name: SliceNames.nearByGame,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearNearByGameState: state => {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(nearByGame.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(nearByGame.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(nearByGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'nearByGame failed';
      });
  },
});

export const { clearNearByGameState } = nearByGameSlice.actions;
export default nearByGameSlice.reducer;
