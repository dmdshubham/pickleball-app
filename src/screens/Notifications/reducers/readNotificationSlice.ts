import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { readNotificationApi } from '@apis/Services/notificationService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const readNotification = createAsyncThunk(
  `${SliceNames.readNotification}/readNotification`,
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await readNotificationApi(id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const readNotificationSlice = createSlice({
  name: SliceNames.readNotification,
  initialState: {
    readNotificationData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setReadNotificationData: (state, action) => {
      state.readNotificationData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(readNotification.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(readNotification.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.readNotificationData = { ...action.payload };
      })
      .addCase(readNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setReadNotificationData } = readNotificationSlice.actions;
export default readNotificationSlice.reducer;
