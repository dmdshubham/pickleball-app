import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPoolGameDayCall } from '@apis/Services/bracketApiService';
import { SystemPoolsData } from '@screens/BracketBuilder/BracketPools/types';

export const getPoolGameDay = createAsyncThunk(
  `${SliceNames.getPoolGameDay}/getPoolGameDaySlice`,
  async (params: string, { rejectWithValue }) => {
    try {
      const response = await getPoolGameDayCall(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_POOL_GAME_DAY);
      return rejectWithValue(error);
    }
  },
);

export interface GetPoolGameDayTypes {
  allPoolGameDayData: SystemPoolsData | null;
  loading: boolean;
  error: string | null;
}

const getPoolGameDayState: GetPoolGameDayTypes = {
  allPoolGameDayData: null,
  loading: false,
  error: null,
};

const getPoolGameDaySlice = createSlice({
  name: SliceNames.getPoolGameDay,
  initialState: getPoolGameDayState,
  reducers: {
    setGetPoolGameDayData: (state, action) => {
      state.allPoolGameDayData = action.payload;
    },
    resetGetPoolGameDayData: state => {
      state.allPoolGameDayData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getPoolGameDay.pending, state => {
        state.loading = true;
        state.error = null;
        state.allPoolGameDayData = null;
      })
      .addCase(getPoolGameDay.fulfilled, (state, action) => {
        state.loading = false;
        state.allPoolGameDayData = action.payload;
      })
      .addCase(getPoolGameDay.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.allPoolGameDayData = null;
      });
  },
});
export const { resetGetPoolGameDayData } = getPoolGameDaySlice.actions;
export default getPoolGameDaySlice.reducer;
