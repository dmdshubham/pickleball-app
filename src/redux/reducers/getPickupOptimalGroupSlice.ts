import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPickupOptimalGroup } from '@apis/Services/bracketApiService';
import { GetPickupOptimalGroupResponseTypes } from '../../types/common';

export const pickupOptimalGroup = createAsyncThunk(
  `${SliceNames.pickupOptimalGroup}/pickupOptimalGroupSlice`,
  async (
    options: {
      gameId: string;
      maxCourts: number;
      isScramble: boolean;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await getPickupOptimalGroup(
        options?.gameId,
        options?.maxCourts,
        options?.isScramble,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_PICKUP_OPTIMAL_GROUP_LIST);
      return rejectWithValue(error);
    }
  },
);

export interface PickupOptimalGroupsTypes {
  pickupOptimalGroupData: GetPickupOptimalGroupResponseTypes | null;
  loading: boolean;
  error: string | null;
}

const pickupGameOptimalState: PickupOptimalGroupsTypes = {
  pickupOptimalGroupData: null,
  loading: false,
  error: null,
};

const pickupOptimalGroupSlice = createSlice({
  name: SliceNames.pickupOptimalGroup,
  initialState: pickupGameOptimalState,
  reducers: {
    setPickupGameDetailData: (state, action) => {
      state.pickupOptimalGroupData = action.payload;
    },
    resetPickupGameDetailData: state => {
      state.pickupOptimalGroupData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(pickupOptimalGroup.pending, state => {
        state.loading = true;
        state.error = null;
        state.pickupOptimalGroupData = null;
      })
      .addCase(pickupOptimalGroup.fulfilled, (state, action) => {
        state.loading = false;
        state.pickupOptimalGroupData = action.payload;
      })
      .addCase(pickupOptimalGroup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.pickupOptimalGroupData = null;
      });
  },
});
export const { resetPickupGameDetailData } = pickupOptimalGroupSlice.actions;
export default pickupOptimalGroupSlice.reducer;
