import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { SliceNames } from '@constants/common';
import { notificationPreferenceAPI } from '@apis/Services/notificationPreferenceAPIService';
import { NotificationPreferenceProps } from '@apis/Types';

export const UpdateNotificationPreference = createAsyncThunk(
  `${SliceNames.notificationPreference}/UpdateNotificationPreference`,
  async (params: NotificationPreferenceProps, { rejectWithValue }) => {
    try {
      const response = await notificationPreferenceAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.NOTIFICATION_PREFERENCE_UPDATE);
      return rejectWithValue(error);
    }
  },
);

const notificationPreferenceSlice = createSlice({
  name: SliceNames.notificationPreference,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearNotificationPreferenceState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(UpdateNotificationPreference.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(UpdateNotificationPreference.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(UpdateNotificationPreference.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearNotificationPreferenceState } = notificationPreferenceSlice.actions;
export default notificationPreferenceSlice.reducer;
