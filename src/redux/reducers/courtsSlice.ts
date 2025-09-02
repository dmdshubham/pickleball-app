import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  getCombinedCourts,
  getCourtAPI,
  postJoinCourtById,
} from '@apis/Services/courtsApiService';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const getCourts = createAsyncThunk(
  'courts/getCourts',
  async (params, { rejectWithValue }) => {
    try {
      const response = await getCourtAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.SEARCH_COURT_LOCATION);
      return rejectWithValue(error);
    }
  },
);

export const joinCourtById = createAsyncThunk(
  'courts/joinCourtById',
  async (courtId: string, { rejectWithValue }) => {
    try {
      const response = await postJoinCourtById(courtId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.JOIN_COURT_BY_ID);
      return rejectWithValue(error);
    }
  },
);

export const fetchCombineCourts = createAsyncThunk(
  'courts/fetchCombineCourts',
  async (
    options: {
      params: {
        lat: number;
        long: number;
        willing_to_travel_miles: number;
      };
      page?: number;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await getCombinedCourts(options.params, options.page);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_COMBINE_COURTS);
      return rejectWithValue(error);
    }
  },
);

const initialState = {
  courts: [],
  loading: false,
  error: null,
};
const courtsSlice = createSlice({
  name: 'courts',
  initialState,
  reducers: {
    setCourts: (state, action) => {
      state.courts = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getCourts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCourts.fulfilled, (state, action) => {
        state.loading = false;
        state.courts = action.payload;
      })
      .addCase(getCourts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setCourts } = courtsSlice.actions;
export default courtsSlice.reducer;
