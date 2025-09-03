import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { deleteAllNotificationApi } from '@apis/Services/notificationService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const deleteAllNotification = createAsyncThunk(
  `${SliceNames.deleteAllNotification}/deleteAllNotification`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await deleteAllNotificationApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const deleteAllNotificationSlice = createSlice({
  name: SliceNames.deleteAllNotification,
  initialState: {
    deleteAllNotificationData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setDeleteAllNotificationData: (state, action) => {
      state.deleteAllNotificationData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(deleteAllNotification.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAllNotification.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.deleteAllNotificationData = { ...action.payload };
      })
      .addCase(deleteAllNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setDeleteAllNotificationData } =
  deleteAllNotificationSlice.actions;
export default deleteAllNotificationSlice.reducer;
