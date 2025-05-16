import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getScheduleListApi } from '@apis/Services/createGameApiService';
import { ScheduleListParams } from '@apis/Types';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ScheduleSection } from '@screens/MySchedule/Types';

interface ScheduleState {
  data: ScheduleSection[];
  loading: boolean;
  error: string | null;
}

const initialState: ScheduleState = {
  data: [],
  loading: false,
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
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchSchedule.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSchedule.fulfilled, (state, action) => {
        if (action?.payload?.params?.direction === 'forward') {
          state.data = [...state.data, ...(action?.payload?.response ?? [])];
        } else {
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

export const { clearSchedule } = scheduleSlice.actions;
export default scheduleSlice.reducer;
