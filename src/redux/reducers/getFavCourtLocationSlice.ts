import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { SliceNames } from '@constants/common';
import { getFavCourtAPI } from '@apis/Services/favCourtsApiService';

export const getFavCourtLocation = createAsyncThunk(
  `${SliceNames.getFavCourt}/getFavCourtLocation`,
  async params => {
    const response = await getFavCourtAPI(params);
    return response;
  },
);

const getFavCourtLocationSlice = createSlice({
  name: SliceNames.getFavCourt,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearfavCourtState: state => {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getFavCourtLocation.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFavCourtLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getFavCourtLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'favCourt failed';
      });
  },
});

export const { clearfavCourtState } = getFavCourtLocationSlice.actions;
export default getFavCourtLocationSlice.reducer;
