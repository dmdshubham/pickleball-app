import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { NotificationPreferenceProps } from '@apis/Types';
import { getNotificationPreferences, notificationPreferenceAPI } from '@apis/Services/notificationPreferenceAPIService';
import { SliceNames } from '@constants/common';

export const fetchNotificationPreferences = createAsyncThunk(
  `${SliceNames.notificationPreference}/fetch`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getNotificationPreferences();
      return response;
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

export const UpdateNotificationPreference = createAsyncThunk(
  `${SliceNames.notificationPreference}/UpdateNotificationPreference`,
  async (params: NotificationPreferenceProps, { rejectWithValue }) => {
    try {
      const response = await notificationPreferenceAPI(params);
      return response;
    } catch (error) {
      return rejectWithValue(error?.response?.data || error.message);
    }
  }
);

const notificationPreferencesSlice = createSlice({
  name: SliceNames.notificationPreference,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearNotificationPreferenceState: (state) => {
      state.state = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // post request
      .addCase(UpdateNotificationPreference.pending, (state) => {
        state.loading = true;
      })
      .addCase(UpdateNotificationPreference.fulfilled, (state, action) => {
        state.state = action.payload;
        state.loading = false;
      })
      .addCase(UpdateNotificationPreference.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // get request
      .addCase(fetchNotificationPreferences.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotificationPreferences.fulfilled, (state, action) => {
        state.state = action.payload;
        state.loading = false;
      })
      .addCase(fetchNotificationPreferences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearNotificationPreferenceState } = notificationPreferencesSlice.actions;
export default notificationPreferencesSlice.reducer;
