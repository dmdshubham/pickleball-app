import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getZonesApi } from '@apis/Services/homeApiService';
import { SliceNames, ZoneLimit } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling zones
export const getZones = createAsyncThunk(
  `${SliceNames.zone}/getZones`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getZonesApi(ZoneLimit);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_ZONES);
      return rejectWithValue(error);
    }
  },
);

const zonesSlice = createSlice({
  name: SliceNames.advertise,
  initialState: {
    zonesData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setZonesData: (state, action) => {
      state.zonesData = action;
    },
    removeZonesData: (state, action) => {
      state.zonesData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getZones.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getZones.fulfilled, (state, action) => {
        state.loading = false;
        state.zonesData = action?.payload?.zones ?? [];
      })
      .addCase(getZones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { setZonesData, removeZonesData } = zonesSlice.actions;
export default zonesSlice.reducer;
