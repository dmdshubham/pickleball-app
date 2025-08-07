import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { deleteNotificationApi } from '@apis/Services/notificationService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const deleteNotification = createAsyncThunk(
  `${SliceNames.deleteNotification}/deleteNotification`,
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await deleteNotificationApi(id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const deleteNotificationSlice = createSlice({
  name: SliceNames.deleteNotification,
  initialState: {
    deleteNotificationData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setDeleteNotificationData: (state, action) => {
      state.deleteNotificationData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(deleteNotification.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.deleteNotificationData = { ...action.payload };
      })
      .addCase(deleteNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setDeleteNotificationData } = deleteNotificationSlice.actions;
export default deleteNotificationSlice.reducer;
