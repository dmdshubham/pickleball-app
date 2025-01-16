import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { forgotPasswordService } from '@apis/Services/forgotPasswordService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PostForgotPasswordProps } from '../types';

export const callForgotPassword = createAsyncThunk(
  `${SliceNames.forgotPassword}/callForgotPassword`,
  async (params: PostForgotPasswordProps, { rejectWithValue }) => {
    try {
      const response = await forgotPasswordService(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.FORGOT_PASSWORD);
      return rejectWithValue(error);
    }
  },
);

const forgotPasswordSlice = createSlice({
  name: SliceNames.forgotPassword,
  initialState: {
    forgotPasswordData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setForgotPasswordData: (state, action) => {
      state.forgotPasswordData = action.payload;
    },
    clearForgotPasswordData: state => {
      state.forgotPasswordData = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(callForgotPassword.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(callForgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        forgotPasswordSlice.caseReducers.setForgotPasswordData(state, action);
      })
      .addCase(callForgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setForgotPasswordData, clearForgotPasswordData } =
  forgotPasswordSlice.actions;
export default forgotPasswordSlice.reducer;
