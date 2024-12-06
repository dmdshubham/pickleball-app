import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { favCourtAPI } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const favCourtLocation = createAsyncThunk(
  `${SliceNames.favCourt}/favCourtLocation`,
  async (params:string[], { rejectWithValue }) => {
    try {
      const response = await favCourtAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.ADD_FAVORITE_COURT_LOCATION);
      return rejectWithValue(error);
    }
  },
);

const favCourtLocationSlice = createSlice({
  name: SliceNames.favCourt,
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
      .addCase(favCourtLocation.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(favCourtLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.data = { favCourtUpdate: true };
      })
      .addCase(favCourtLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'favCourt failed';
      });
  },
});

export const { clearfavCourtState } = favCourtLocationSlice.actions;
export default favCourtLocationSlice.reducer;
