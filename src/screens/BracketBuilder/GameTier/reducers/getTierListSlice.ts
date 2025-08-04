import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getTierListApi } from '@apis/Services/tiersService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getTierList = createAsyncThunk(
  `${SliceNames.getTierList}/getTierList`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await getTierListApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const tierListSliceSlice = createSlice({
  name: SliceNames.getTierList,
  initialState: {
    tierListSliceData: null,
    loading: false,
    error: null,
  },
  reducers: {
    settierListSliceData: (state, action) => {
      state.tierListSliceData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getTierList.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTierList.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.current_page > Length.length1) {
          let updatedtierListSlice = [
            ...state?.tierListSliceData?.results,
            ...action.payload.results,
          ];
          state.tierListSliceData = {
            ...action.payload,
            results: updatedtierListSlice,
          };
        } else {
          state.tierListSliceData = { ...action.payload };
        }
      })
      .addCase(getTierList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { settierListSliceData } = tierListSliceSlice.actions;
export default tierListSliceSlice.reducer;
