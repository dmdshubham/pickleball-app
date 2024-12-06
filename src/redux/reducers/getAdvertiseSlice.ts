import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getAdvertiseApi } from '@apis/Services/homeApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getAdvertise = createAsyncThunk(
  `${SliceNames.advertise}/getAdvertise`,
  async (zoneId, { rejectWithValue }) => {
    try {
      const response = await getAdvertiseApi(zoneId);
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
    advertiseData: [],
    loading: false,
    error: null,
  },
  reducers: {
    setadvertiseData: (state, action) => {
      state.advertiseData = action;
    },
    removeadvertiseData: state => {
      state.advertiseData = [];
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
        if(action?.payload?.placements?.placement_1){
          state.advertiseData = [... state.advertiseData, action?.payload?.placements?.placement_1]
        }
      })
      .addCase(getAdvertise.rejected, (state, action) => {
        state.loading = false;
        state.advertiseData = [];
        state.error = action.error.message;
      });
  },
});
export const { setadvertiseData, removeadvertiseData } =
  getAdvertiseSlice.actions;
export default getAdvertiseSlice.reducer;
