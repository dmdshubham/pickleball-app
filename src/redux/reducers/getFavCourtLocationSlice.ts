import { getFavCourtAPI } from '@apis/Services/authApiService';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import CourtsData from '../../data/courtsData.json';
import { SliceNames } from '@constants/common';

export const getFavCourtLocation = createAsyncThunk(
  `${SliceNames.getFavCourt}/getFavCourtLocation`,
  async () => {
    const response = await getFavCourtAPI();
    return response;
  },
);

const getFavCourtLocationSlice = createSlice({
  name: SliceNames.getFavCourt,
  initialState: {
    data: CourtsData,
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
        const courtId = action.payload[0];

        const courtIndex = state.data.findIndex(court => {
          return court.court_id === courtId;
        });
        if (courtIndex !== -1) {
          state.data[courtIndex].isFav = !state.data[courtIndex].isFav;
        }
      })
      .addCase(getFavCourtLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'favCourt failed';
      });
  },
});

export const { clearfavCourtState } = getFavCourtLocationSlice.actions;
export default getFavCourtLocationSlice.reducer;
