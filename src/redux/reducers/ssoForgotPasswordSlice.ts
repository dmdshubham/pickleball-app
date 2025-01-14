import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { ssoForgotPasswordAPI } from '@apis/Services/authApiService';
import { SsoForgotPasswordProps } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const ssoForgotPassword = createAsyncThunk(
  `${SliceNames.ssoForgotPassword}/ssoForgotPassword`,
  async (params: SsoForgotPasswordProps, { rejectWithValue }) => {
    try {
      const response = await ssoForgotPasswordAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.FORGOT_PASSWORD);
      return rejectWithValue(error);
    }
  },
);

const ssoForgotPasswordSlice = createSlice({
  name: SliceNames.ssoForgotPassword,
  initialState: {
    ssoForgotPasswordData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setData: (state, action) => {
      state.ssoForgotPasswordData = action.payload;
    },

    resetData: state => {
      state.ssoForgotPasswordData = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(ssoForgotPassword.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ssoForgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.ssoForgotPasswordData = { success: true };
      })
      .addCase(ssoForgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { resetData } = ssoForgotPasswordSlice.actions;

export default ssoForgotPasswordSlice.reducer;
