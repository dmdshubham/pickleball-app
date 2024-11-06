import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { loginAPI } from '@apis/Services/authApiService';
import { LoginEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const loginUser = createAsyncThunk(
  `${SliceNames.auth}/loginUser`,
  async (params: LoginEndpointParams, { rejectWithValue }) => {
    try {
      const response = await loginAPI(params);
      return response; // Adjust according to your API response structure
    } catch (error) {
      sentryCaptureException(error, sentryEvents.LOGIN_WITH_PASSWORD);
      return rejectWithValue(error);
    }
  },
);

const authSlice = createSlice({
  name: SliceNames.auth,
  initialState: {
    authData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setAuthData: (state, action) => {
      state.authData = action.payload;
    },
    removeAuthData: state => {
      state.authData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        authSlice.caseReducers.setAuthData(state, action);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { setAuthData, removeAuthData } = authSlice.actions;
export default authSlice.reducer;
