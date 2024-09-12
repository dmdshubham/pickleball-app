import { getUserRatings } from '@apis/Services/authApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getUserRatingsApi = createAsyncThunk(
  `${SliceNames.userRatigns}/getUserRatings`,
  async () => {
    const response = await getUserRatings();
    return response;
  },
);

const ratingsSlice = createSlice({
  name: SliceNames.userRatigns,
  initialState: {
    userRatings: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUserState: state => {
      state.userRatings = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getUserRatingsApi.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserRatingsApi.fulfilled, (state, action) => {
        state.loading = false;
        state.userRatings = action.payload;
      })
      .addCase(getUserRatingsApi.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default ratingsSlice.reducer;
