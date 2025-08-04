import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getAdvertiseApi } from '@apis/Services/homeApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { isHomeFeedAd, isNewsFeedAd } from '@utils/commonUtils';

export interface AdvertiseParams {
  zoneId: number;
  place: number;
}
// Async thunk for handling user login
export const getAdvertise = createAsyncThunk(
  `${SliceNames.advertise}/getAdvertise`,
  async (params: AdvertiseParams, { rejectWithValue }) => {
    try {
      const response = await getAdvertiseApi(params);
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
    homeFeedAds: [],
    newsFeedAds: [],
    loading: false,
    error: null,
  },
  reducers: {
    removeadvertiseData: state => {
      state.advertiseData = [];
      state.homeFeedAds = [];
      state.newsFeedAds = [];
    },
    filterAdWithDimension: (state, action) => {
      const adDetails = action?.payload?.placements?.placement_1
      if(adDetails){
        if(isHomeFeedAd(adDetails)){
          state.homeFeedAds = [ ...state.homeFeedAds,  adDetails]
        } else if(isNewsFeedAd(adDetails)){
          state.newsFeedAds = [ ...state.newsFeedAds,  adDetails]
        }
      }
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
      const adDetails = action?.payload?.placements?.placement_1
      if(adDetails){
          state.advertiseData = [... state.advertiseData, adDetails]
          getAdvertiseSlice.caseReducers.filterAdWithDimension(state, action);

        }
      })
      .addCase(getAdvertise.rejected, (state, action) => {
        state.loading = false;
        state.advertiseData = [];
        state.error = action.error.message;
      });
  },
});
export const { removeadvertiseData } = getAdvertiseSlice.actions;
export default getAdvertiseSlice.reducer;
