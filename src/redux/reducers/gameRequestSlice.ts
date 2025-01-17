import { gameRequestApi } from '@apis/Services/gameRequestApiService';
import { GameRequestEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { validateGameRequestData } from '../../models/friendsGameModel';

// Async thunk for handling game Request
export const gameRequest = createAsyncThunk(
  `${SliceNames.gameRequest}/gameRequestSlice`,
  async (params: GameRequestEndpointParams, { rejectWithValue }) => {
    try {
      const response = await gameRequestApi(params);
      const modifiedRes = validateGameRequestData(response);
      return modifiedRes;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.ADD_GAME_INFO);
      return rejectWithValue(error);
    }
  },
);

const gameRequestSlice = createSlice({
  name: SliceNames.gameRequest,
  initialState: {
    gameRequestData: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(gameRequest.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameRequestData = null;
      })
      .addCase(gameRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.gameRequestData = action.payload;
      })
      .addCase(gameRequest.rejected, (state, action) => {
        state.loading = false;
        gameRequestSlice.error = action.error.message;
        state.gameRequestData = null;
      });
  },
});
export default gameRequestSlice.reducer;
