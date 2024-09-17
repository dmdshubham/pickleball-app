import { homeFeedDealsApi } from '@apis/Services/homeApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const homeFeedDeals = createAsyncThunk(
  `${SliceNames.homeFeedDeals}/fetchDeals`,
  async () => {
    const response = await homeFeedDealsApi();
    return response;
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
        dealsSlice.caseReducers.setDealsData(state, action);
      })
      .addCase(homeFeedDeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setDealsData } = dealsSlice.actions;
export default dealsSlice.reducer;
