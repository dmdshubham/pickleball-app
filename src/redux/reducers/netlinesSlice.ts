import { getCourtsNetlines } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getNetlines = createAsyncThunk(
  `${SliceNames.netlines}/getNetlines`,
  async () => {
    const response = await getCourtsNetlines();
    return response;
  },
);

const netlinesSlice = createSlice({
  name: SliceNames.netlines,
  initialState: {
    netlines: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUserState: state => {
      state.netlines = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getNetlines.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNetlines.fulfilled, (state, action) => {
        state.loading = false;
        state.netlines = action.payload;
      })
      .addCase(getNetlines.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default netlinesSlice.reducer;
