import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getNotificationApi } from '@apis/Services/notificationService';
import { GetNotificationListProps } from '@apis/Types';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const getNotification = createAsyncThunk(
  `${SliceNames.getNotification}/getNotification`,
  async (params: GetNotificationListProps, { rejectWithValue }) => {
    try {
      const response = await getNotificationApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const getNotificationSlice = createSlice({
  name: SliceNames.getNotification,
  initialState: {
    notificationData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setNotificationData: (state, action) => {
      state.notificationData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getNotification.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNotification.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.current_page > Length.length1) {
          let updatedDeals = [
            ...state?.notificationData?.results,
            ...action.payload.results,
          ];
          state.notificationData = { ...action.payload, results: updatedDeals };
        } else {
          state.notificationData = { ...action.payload };
        }
      })
      .addCase(getNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setNotificationData } = getNotificationSlice.actions;
export default getNotificationSlice.reducer;
