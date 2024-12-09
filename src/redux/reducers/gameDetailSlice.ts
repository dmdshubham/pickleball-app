import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getGameDetailApi } from '@apis/Services/gameService';
import { changeGameDetailObj } from '../../models/gameModel';

// Async thunk for handling game detail
export const gameDetail = createAsyncThunk(
  `${SliceNames.gameDetail}/gameDetailSlice`,
  async (gameId, { rejectWithValue }) => {
    try {
      const response = await getGameDetailApi(gameId);
      const formatedRes = changeGameDetailObj(response)
      return formatedRes;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_DETAIL);
      return rejectWithValue(error);
    }
  },
);

const gameDetailSlice = createSlice({
  name: SliceNames.gameDetail,
  initialState: {
    gameDetailData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setGameDetailData: (state, action) => {
      state.gameDetailData = action.payload;
    },
    resetGameDetailData: state => {
      state.gameDetailData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(gameDetail.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameDetailData = null;
      })
      .addCase(gameDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.gameDetailData = action.payload;
      })
      .addCase(gameDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.gameDetailData = null;
      });
  },
});
export const { resetGameDetailData } = gameDetailSlice.actions;
export default gameDetailSlice.reducer;
