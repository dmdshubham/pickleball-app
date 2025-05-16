import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { homeFeedDealsApi } from '@apis/Services/homeApiService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const homeFeedDeals = createAsyncThunk(
  `${SliceNames.homeFeedDeals}/fetchDeals`,
  async (pageNum, { rejectWithValue }) => {
    try {
      const response = await homeFeedDealsApi(pageNum);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const dealsSlice = createSlice({
  name: SliceNames.homeFeedDeals,
  initialState: {
    dealsData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setDealsData: (state, action) => {
        state.dealsData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(homeFeedDeals.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(homeFeedDeals.fulfilled, (state, action) => {
        state.loading = false;
        if(action.payload.current_page > Length.length1 ){
          let updatedDeals = [...state?.dealsData?.results, ...action.payload.results]
          state.dealsData = {...action.payload, results: updatedDeals} 
        }
        else{
          state.dealsData = {...action.payload} 
        }
      })
      .addCase(homeFeedDeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setDealsData } = dealsSlice.actions;
export default dealsSlice.reducer;
