import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { saveNotificationApi } from '@apis/Services/notificationService';
import { Length, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const saveNotification = createAsyncThunk(
  `${SliceNames.saveNotification}/saveNotification`,
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await saveNotificationApi(id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const saveNotificationSlice = createSlice({
  name: SliceNames.saveNotification,
  initialState: {
    saveNotificationData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setSaveNotificationData: (state, action) => {
      state.saveNotificationData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(saveNotification.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveNotification.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.saveNotificationData = { ...action.payload };
      })
      .addCase(saveNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSaveNotificationData } = saveNotificationSlice.actions;
export default saveNotificationSlice.reducer;
