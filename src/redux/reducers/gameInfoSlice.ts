import { gameInfoApi } from '@apis/Services/gameInfoApiService';
import { GameInfoEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Status } from '@enums/ENUM';

// Async thunk for handling game info
export const gameInfo = createAsyncThunk(
  `${SliceNames.gameInfo}/gameInfoSlice`,
  async (params: GameInfoEndpointParams) => {
    const response = await gameInfoApi(params);
    return response; // Adjust according to your API response structure
  },
);

const gameInfoSlice = createSlice({
  name: SliceNames.gameInfo,
  initialState: {
    gameInfoData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setGameInfoData: (state, action) => {
      state.gameInfoData = action.payload;
    },
    resetGameInfoData: state => {
      state.gameInfoData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(gameInfo.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameInfoData = null;
      })
      .addCase(gameInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.gameInfoData = Status.SUCCESS;
      })
      .addCase(gameInfo.rejected, (state, action) => {
        state.loading = false;
        gameInfoSlice.error = action.error.message;
        state.gameInfoData = null;
      });
  },
});
export const { resetGameInfoData } = gameInfoSlice.actions;
export default gameInfoSlice.reducer;
