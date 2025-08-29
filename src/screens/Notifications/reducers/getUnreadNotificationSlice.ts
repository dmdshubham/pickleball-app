import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getUnreadNotificationApi } from '@apis/Services/notificationService';
import { GetUnreadNotificationListProps } from '@apis/Types';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getUnreadNotification = createAsyncThunk(
  `${SliceNames.getUnreadNotification}/getUnreadNotification`,
  async (params: GetUnreadNotificationListProps, { rejectWithValue }) => {
    try {
      const response = await getUnreadNotificationApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const getUnreadNotificationSlice = createSlice({
  name: SliceNames.getUnreadNotification,
  initialState: {
    unreadNotificationData: null,
    loading: false,
    error: null,
    hasLoadMore: true,
  },
  reducers: {
    setUnreadNotificationData: (state, action) => {
      state.unreadNotificationData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getUnreadNotification.pending, state => {
        state.loading = true;
        state.hasLoadMore = true;
        state.error = null;
      })
      .addCase(getUnreadNotification.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.current_page > Length.length1) {
          if (action.payload?.results?.up_notifications.length === 0) {
            state.hasLoadMore = false;
          }
          const existingNotifications =
            state?.unreadNotificationData?.results?.up_notifications || [];

          const newNotifications =
            action.payload?.results?.up_notifications || [];

          state.unreadNotificationData = {
            ...state.unreadNotificationData,
            ...action.payload,
            results: {
              ...state.unreadNotificationData?.results,
              ...action.payload.results,
              up_notifications: [...existingNotifications, ...newNotifications],
            },
          };
        } else {
          state.hasLoadMore = true;
          state.unreadNotificationData = { ...action.payload };
        }
      })
      .addCase(getUnreadNotification.rejected, (state, action) => {
        state.loading = false;
        state.hasLoadMore = true;
        state.error = action.error.message;
      });
  },
});

export const { setUnreadNotificationData } = getUnreadNotificationSlice.actions;
export default getUnreadNotificationSlice.reducer;
