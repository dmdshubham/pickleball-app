import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getScheduleListApi } from '@apis/Services/createGameApiService';
import { ScheduleListParams } from '@apis/Types';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { CountInt, SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { MyScheduleState, ScheduleSection } from '@screens/MySchedule/Types';

const initialState: MyScheduleState = {
  activeData: [],
  pastData: [],
  onEndReachedActive: false,
  onEndReachedPast: false,
  pageActive: CountInt.count1,
  pagePast: CountInt.count1,
  loading: true,
  error: null,
};

export const fetchSchedule = createAsyncThunk(
  `${SliceNames.mySchedule}/fetchSchedule`,
  async (params: ScheduleListParams, { rejectWithValue }) => {
    try {
      const response: ScheduleSection[] = await getScheduleListApi(params);
      return { response: response, params: params };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.FETCH_MY_SCHEDULE);
      return rejectWithValue(error);
    }
  },
);

const scheduleSlice = createSlice({
  name: SliceNames.mySchedule,
  initialState,
  reducers: {
    clearSchedule: state => {
      state.activeData = [];
      state.pastData = [];
      state.onEndReachedActive = false;
      state.onEndReachedPast = false;
      state.pageActive = CountInt.count1;
      state.pagePast = CountInt.count1;
      state.loading = true;
      state.error = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchSchedule.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSchedule.fulfilled, (state, action) => {
        if (action?.payload?.params?.view === CountInt.count2) {
          state.onEndReachedActive =
            action?.payload?.response?.length < action?.payload?.params?.limit;
          state.pageActive = state.pageActive + CountInt.count1;
          state.activeData = [
            ...state.activeData,
            ...(action?.payload?.response ?? []),
          ];
        } else {
          state.onEndReachedPast =
            action?.payload?.response?.length < action?.payload?.params?.limit;
          state.pagePast = state.pagePast + CountInt.count1;
          state.pastData = [
            ...state.pastData,
            ...(action?.payload?.response ?? []),
          ];
        }

        state.loading = false;
      })
      .addCase(fetchSchedule.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || API_ERROR_RESPONSE.SCHEDULE_ERROR;
      });
  },
});

export const { clearSchedule, setLoading } = scheduleSlice.actions;
export default scheduleSlice.reducer;
