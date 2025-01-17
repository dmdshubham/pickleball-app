import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ReportUserProps } from '../types';
import { reportUserAPI } from '@apis/Services/reportUserAPIService';

export const ReportUser = createAsyncThunk(
  `${SliceNames.reportUser}/ReportUser`,
  async (params: ReportUserProps, { rejectWithValue }) => {
    try {
      const response = await reportUserAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const reportUsersSlice = createSlice({
  name: SliceNames.reportUser,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearReportUserState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(ReportUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ReportUser.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(ReportUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearReportUserState } = reportUsersSlice.actions;
export default reportUsersSlice.reducer;
