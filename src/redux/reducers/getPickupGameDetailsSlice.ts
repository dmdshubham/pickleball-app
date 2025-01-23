import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPickupGameDetails } from '@apis/Services/bracketApiService';

export const pickupGameDetails = createAsyncThunk(
  `${SliceNames.pickupGameDetails}/pickupGameDetailsSlice`,
  async (gameId: string, { rejectWithValue }) => {
    try {
      const response = await getPickupGameDetails(gameId);
      return response.pickup_game;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_PICKUP_GAME_DETAILS);
      return rejectWithValue(error);
    }
  },
);

const pickupGameDetailsSlice = createSlice({
  name: SliceNames.pickupGameDetails,
  initialState: {
    pickupGameData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setPickupGameDetailData: (state, action) => {
      state.pickupGameData = action.payload;
    },
    resetPickupGameDetailData: state => {
      state.pickupGameData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(pickupGameDetails.pending, state => {
        state.loading = true;
        state.error = null;
        state.pickupGameData = [];
      })
      .addCase(pickupGameDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.pickupGameData = action.payload;
      })
      .addCase(pickupGameDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.pickupGameData = [];
      });
  },
});
export const { resetPickupGameDetailData } = pickupGameDetailsSlice.actions;
export default pickupGameDetailsSlice.reducer;
