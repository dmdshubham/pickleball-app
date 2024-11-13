import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { joinGameApi } from '@apis/Services/gameService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const joinGame = createAsyncThunk(
  `${SliceNames.joinGame}/joinGame`,
  async (joiningCode: string, { rejectWithValue }) => {
    try {
      const response = await joinGameApi(joiningCode);
      return { response, joiningCode };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.JOIN_GAME_BY_CODE);
      return rejectWithValue(error);
    }
  },
);

const joinGameSlice = createSlice({
  name: SliceNames.joinGame,
  initialState: {
    joinGameData: null,
    gameJoiningCode: "",
    loading: false,
    error: null,
  },
  reducers: {
    setjoinGameData: (state, action) => {
      state.joinGameData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(joinGame.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.joinGameData = null;
        state.gameJoiningCode = action.meta.arg;
      })
      .addCase(joinGame.fulfilled, (state, action) => {
        state.loading = false;
        state.gameJoiningCode = action.payload.joiningCode;
        state.joinGameData = action.payload.response;
      })
      .addCase(joinGame.rejected, (state, action) => {
        state.loading = false;
        joinGameSlice.error = action.error.message;
        state.joinGameData = null;
      });
  },
});

export const { setjoinGameData } = joinGameSlice.actions;
export default joinGameSlice.reducer;
