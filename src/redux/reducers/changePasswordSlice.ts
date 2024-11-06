import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { changePasswordAPI } from '@apis/Services/authApiService';
import { ChangePasswordParams, LoginEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const changePassword = createAsyncThunk(
  `${SliceNames.changePassword}/changePassword`,
  async (params: ChangePasswordParams, { rejectWithValue }) => {
    try {
      const response = await changePasswordAPI(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CHANGE_PASSWORD);
      return rejectWithValue(error);
    }
  },
);

const changePasswordSlice = createSlice({
  name: SliceNames.changePassword,
  initialState: {
    changePasswordData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setData: (state, action) => {
      state.changePasswordData = action.payload;
    },

    resetData: state => {
      state.changePasswordData = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(changePassword.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.loading = false;
        state.changePasswordData = { success: true };
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { resetData } = changePasswordSlice.actions;

export default changePasswordSlice.reducer;
