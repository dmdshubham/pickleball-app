import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { readAllNotificationApi } from '@apis/Services/notificationService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const readAllNotification = createAsyncThunk(
  `${SliceNames.readAllNotification}/readAllNotification`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await readAllNotificationApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const readAllNotificationSlice = createSlice({
  name: SliceNames.readAllNotification,
  initialState: {
    readAllNotificationData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setReadAllNotificationData: (state, action) => {
      state.readAllNotificationData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(readAllNotification.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(readAllNotification.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.readAllNotificationData = { ...action.payload };
      })
      .addCase(readAllNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setReadAllNotificationData } = readAllNotificationSlice.actions;
export default readAllNotificationSlice.reducer;
