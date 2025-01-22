import { SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { validateNearByGameData } from '../../models/gameModel';
import { getNearByGameApi } from '@apis/Services/exploreGameService';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export const getNearByGame = createAsyncThunk(
  `${SliceNames.exploreGame}/getNearByGame`,
  async (params, { rejectWithValue }) => {
    try {
      const { latitude, longitude, extraParam } = params;
      let response = await getNearByGameApi(latitude, longitude, extraParam);
      response = validateNearByGameData(response);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.FIND_NEARBY_GAMES);
      return rejectWithValue(error);
    }
  },
);

const exploreGameSlice = createSlice({
  name: SliceNames.exploreGame,
  initialState: {
    nearByGameData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setNearByGameData: (state, action) => {
      state.nearByGameData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getNearByGame.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNearByGame.fulfilled, (state, action) => {
        state.loading = false;
        state.nearByGameData = action.payload;
      })
      .addCase(getNearByGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setNearByGameData } = exploreGameSlice.actions;
export default exploreGameSlice.reducer;
