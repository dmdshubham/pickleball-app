import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {  getCountryAPI, getStateAPI } from '@apis/Services/courtsApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getCountry = createAsyncThunk(
  `${SliceNames.stateAndCountry}/getCountry`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getCountryAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_ALL_AMENITIES);
      return rejectWithValue(error);
    }
  },
);

export const getStateByCountry = createAsyncThunk(
  `${SliceNames.stateAndCountry}/getState`,
  async (param, { rejectWithValue }) => {
    try {
      const response = await getStateAPI(param);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_ALL_AMENITIES);
      return rejectWithValue(error);
    }
  },
);

const stateAndCountrySlice = createSlice({
  name: SliceNames.stateAndCountry,
  initialState: {
    country: [],
    state:[],
    loading: false,
    error: null,
  },
  reducers: {
    clearCountryData: state => {
      state.country = [];
    },
    clearStateData: state => {
      state.state = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getCountry.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCountry.fulfilled, (state, action) => {
        state.loading = false;
        state.country = action.payload.countries;
      })
      .addCase(getCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(getStateByCountry.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStateByCountry.fulfilled, (state, action) => {
        state.loading = false;
        state.state = action.payload;
      })
      .addCase(getStateByCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default stateAndCountrySlice.reducer;
