import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { createPoolGameDayCall } from '@apis/Services/bracketApiService';
import { GetPickupOptimalGroupResponseTypes } from '../../types/common';
import { CreatePoolGameDayDataTypes } from '@screens/BracketBuilder/BracketPools/types';

export const createPoolGameDay = createAsyncThunk(
  `${SliceNames.createPoolGameDay}/createPoolGameDaySlice`,
  async (params: CreatePoolGameDayDataTypes, { rejectWithValue }) => {
    try {
      const response = await createPoolGameDayCall(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CREATE_POOL_GAME_DAY);
      return rejectWithValue(error);
    }
  },
);

export interface CreatePoolGameDayTypes {
  poolGameDayData: GetPickupOptimalGroupResponseTypes | null;
  loading: boolean;
  error: string | null;
}

const createPoolGameDayState: CreatePoolGameDayTypes = {
  poolGameDayData: null,
  loading: false,
  error: null,
};

const createPoolGameDaySlice = createSlice({
  name: SliceNames.createPoolGameDay,
  initialState: createPoolGameDayState,
  reducers: {
    setCreatePoolGameDayData: (state, action) => {
      state.poolGameDayData = action.payload;
    },
    resetCreatePoolGameDayData: state => {
      state.poolGameDayData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(createPoolGameDay.pending, state => {
        state.loading = true;
        state.error = null;
        state.poolGameDayData = null;
      })
      .addCase(createPoolGameDay.fulfilled, (state, action) => {
        state.loading = false;
        state.poolGameDayData = action.payload.response;
      })
      .addCase(createPoolGameDay.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.poolGameDayData = null;
      });
  },
});
export const { resetCreatePoolGameDayData } = createPoolGameDaySlice.actions;
export default createPoolGameDaySlice.reducer;
