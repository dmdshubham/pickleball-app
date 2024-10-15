import { getPaddlesApi } from '@apis/Services/paddleApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getPaddles = createAsyncThunk(
  `${SliceNames.getPaddle}/fetchPaddle`,
  async () => {
    const response = await getPaddlesApi();
    return response;
  },
);

const paddleSlice = createSlice({
  name: SliceNames.getPaddle,
  initialState: {
    paddleData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setPaddleData: (state, action) => {
        state.paddleData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getPaddles.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPaddles.fulfilled, (state, action) => {
        state.loading = false;
        paddleSlice.caseReducers.setPaddleData(state, action);
      })
      .addCase(getPaddles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setPaddleData } = paddleSlice.actions;
export default paddleSlice.reducer;
