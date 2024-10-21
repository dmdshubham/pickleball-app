import { getRecentCourtsList } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { validationDataLocations } from '../../models/recentCourtsModel';

export const getRecentCourts = createAsyncThunk(
  `${SliceNames.recentCourts}/recentCourts`,
  async () => {
    let response = await getRecentCourtsList();
    response = validationDataLocations(response);
    return response;
  },
);

const recentCourtsSlice = createSlice({
  name: SliceNames.recentCourts,
  initialState: {
    recentCourts: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearRecentCourts: state => {
      state.recentCourts = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getRecentCourts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getRecentCourts.fulfilled, (state, action) => {
        state.loading = false;
        state.recentCourts = action.payload;
      })
      .addCase(getRecentCourts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default recentCourtsSlice.reducer;
