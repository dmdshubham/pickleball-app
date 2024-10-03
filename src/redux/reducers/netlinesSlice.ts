import { getCourtsNetlinesSurfaces } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getNetlinesAndSurfaces = createAsyncThunk(
  `${SliceNames.netlines}/getNetlines`,
  async () => {
    const response = await getCourtsNetlinesSurfaces();
    return response;
  },
);

const netlinesAndSurfacesSlice = createSlice({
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
      .addCase(getNetlinesAndSurfaces.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNetlinesAndSurfaces.fulfilled, (state, action) => {
        state.loading = false;
        state.netlines = action.payload;
      })
      .addCase(getNetlinesAndSurfaces.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default netlinesAndSurfacesSlice.reducer;
