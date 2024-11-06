import { gameSettingApi } from '@apis/Services/gameInfoApiService';
import { GameSettingParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling game setting
export const gameSetting = createAsyncThunk(
  `${SliceNames.gameSetting}`,
  async (params: GameSettingParams) => {
    const response = await gameSettingApi(params);
    return response;
  },
);

const gameSettingSlice = createSlice({
  name: SliceNames.gameSetting,
  initialState: {
    gameSettingData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setGameSettingData: (state, action) => {
      state.gameSettingData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(gameSetting.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(gameSetting.fulfilled, (state, action) => {
        state.loading = false;
        gameSettingSlice.caseReducers.setGameSettingData(state, action);
      })
      .addCase(gameSetting.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setGameSettingData } = gameSettingSlice.actions;
export default gameSettingSlice.reducer;
