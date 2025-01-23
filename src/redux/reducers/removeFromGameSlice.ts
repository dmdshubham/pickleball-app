import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  removePlayerFromGameApi,
} from '@apis/Services/removePlayerApiService';
import { RemovePlayerEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { Status } from '@enums/ENUM';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const removePlayerFromGame = createAsyncThunk(
  `${SliceNames.removePlayer}/gameRemovePlayer`,
  async (params: RemovePlayerEndpointParams, { rejectWithValue }) => {
    try {
      const response = await removePlayerFromGameApi(params);
      return {response, player_id: params.player_id};
    } catch (error) {
      sentryCaptureException(error, sentryEvents.REMOVE_PLAYER_GAME);
      return rejectWithValue(error);
    }
  },
);

const removeFromGameSlice = createSlice({
  name: SliceNames.removePlayer,
  initialState: {
    removePlayerData: null,
    loading: false,
    error: null,
  },
  reducers: {
    resetRemovePlayerData: state => {
      state.removePlayerData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(removePlayerFromGame.pending, state => {
        state.loading = true;
        state.error = null;
        state.removePlayerData = null;
      })
      .addCase(removePlayerFromGame.fulfilled, (state, action) => {
        state.loading = false;
        state.removePlayerData = {
          status: Status.SUCCESS, 
          userId: action.payload.player_id
        };
      })
      .addCase(removePlayerFromGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.removePlayerData = null;
      });
  },
});

export const { resetRemovePlayerData } = removeFromGameSlice.actions;
export default removeFromGameSlice.reducer;
