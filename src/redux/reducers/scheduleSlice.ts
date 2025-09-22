import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getScheduleListApi } from '@apis/Services/createGameApiService';
import { ScheduleListParams } from '@apis/Types';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { CountInt, SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ScheduleSection } from '@screens/MySchedule/Types';

interface ScheduleState {
  data: ScheduleSection[];
  onEndReachedTop: boolean;
  onEndReachedEnd: boolean;
  pageUp: number;
  pageDown: number;
  loading: boolean;
  error: string | null;
}

const initialState: ScheduleState = {
  data: [],
  onEndReachedEnd: false,
  onEndReachedTop: false,
  pageUp: CountInt.count1,
  pageDown: CountInt.count1,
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
      rejectWithValue(error);
      sentryCaptureException(error, sentryEvents.FETCH_MY_SCHEDULE);
    }
  },
);

const scheduleSlice = createSlice({
  name: SliceNames.mySchedule,
  initialState,
  reducers: {
    clearSchedule: state => {
      state.data = [];
      state.onEndReachedEnd = false;
      state.onEndReachedTop = false;
      state.pageUp = CountInt.count1;
      state.pageDown = CountInt.count1;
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
          state.onEndReachedEnd =
            action?.payload?.response?.length < action?.payload?.params?.limit;
          state.pageDown = state.pageDown + CountInt.count1;
          state.data = [...state.data, ...(action?.payload?.response ?? [])];
        } else {
          state.onEndReachedTop =
            action?.payload?.response?.length < action?.payload?.params?.limit;
          state.pageUp = state.pageUp + CountInt.count1;
          state.data = [...(action?.payload?.response ?? []), ...state.data];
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
