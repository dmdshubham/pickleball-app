import { emailVerificationAPI } from '@apis/Services/authApiService';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { SliceNames } from '@constants/common';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';

export const emailVerification = createAsyncThunk(
  `${SliceNames.emailVerify}/emailVerification`,
  async (tokenNumber: string, { rejectWithValue }) => {
    try {
      const response = await emailVerificationAPI(tokenNumber);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.EMAIL_VERIFICATION);
      return rejectWithValue(error);
    }
  },
);

const emailVerificationSlice = createSlice({
  name: SliceNames.emailVerify,
  initialState: {
    loading: false,
    success: false,
    error: null,
    userDetails: null,
  },
  reducers: {
    resetState: state => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.userDetails = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(emailVerification.pending, state => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(emailVerification.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;
        state.userDetails = action.payload;
      })
      .addCase(emailVerification.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = 'validation error';
      });
  },
});

export const { resetState } = emailVerificationSlice.actions;
export default emailVerificationSlice.reducer;
