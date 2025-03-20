import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPickupGameDetails } from '@apis/Services/bracketApiService';
import { GetPickupGameResponseTypes } from '../../types/common';

export const pickupGameDetails = createAsyncThunk(
  `${SliceNames.pickupGameDetails}/pickupGameDetailsSlice`,
  async (gameId: string, { rejectWithValue }) => {
    try {
      const response = await getPickupGameDetails(gameId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_PICKUP_GAME_DETAILS);
      return rejectWithValue(error);
    }
  },
);

export interface PickupGameDetailStateTypes {
  pickupGameData: GetPickupGameResponseTypes | null;
  loading: boolean;
  error: string | null;
}

const pickupGameDetailState: PickupGameDetailStateTypes = {
  pickupGameData: null,
  loading: false,
  error: null,
};

const pickupGameDetailsSlice = createSlice({
  name: SliceNames.pickupGameDetails,
  initialState: pickupGameDetailState,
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
        state.pickupGameData = null;
      })
      .addCase(pickupGameDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.pickupGameData = action.payload;
      })
      .addCase(pickupGameDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.pickupGameData = null;
      });
  },
});
export const { resetPickupGameDetailData, setPickupGameDetailData } = pickupGameDetailsSlice.actions;
export default pickupGameDetailsSlice.reducer;
