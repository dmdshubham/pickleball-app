import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { loginAPI } from '@apis/Services/authApiService';
import { getAdvertiseApi } from '@apis/Services/homeApiService';
import { LoginEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getAdvertise = createAsyncThunk(
  `${SliceNames.advertise}/getAdvertise`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getAdvertiseApi();
      return response; // Adjust according to your API response structure
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_ADVERTISE);
      return rejectWithValue(error);
    }
  },
);

const getAdvertiseSlice = createSlice({
  name: SliceNames.advertise,
  initialState: {
    advertiseData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setadvertiseData: (state, action) => {
      state.advertiseData = action;
    },
    removeadvertiseData: state => {
      state.advertiseData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getAdvertise.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAdvertise.fulfilled, (state, action) => {
        state.loading = false;
        state.advertiseData = action?.payload;
      })
      .addCase(getAdvertise.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { setadvertiseData, removeadvertiseData } =
  getAdvertiseSlice.actions;
export default getAdvertiseSlice.reducer;
