import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  loginAPI,
  loginAuthAPI,
  countryCodeList,
  sendVerificationCode,
  confirmVerificationCode,
} from '@apis/Services/authApiService';
import { LoginEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface AuthSliceInterface {
  loading: boolean;
  authData: null;
  error: string | undefined | null;
  status: null | number;
  CountryCodeList: {
    abbreviation: string;
    id: string;
    international_country_calling_code: string;
    title: string;
    state_title: string;
    zip_code_title: string;
    system_text_number_id: string;
    abbreviation_2_digit: string;
    display_order: string;
    is_enabled: boolean;
    region_type: string;
  }[];
}

const AuthSliceInitialState: AuthSliceInterface = {
  loading: false,
  authData: null,
  error: null,
  status: null,
  CountryCodeList: [],
};

// Async thunk for handling user login
export const loginUser = createAsyncThunk(
  `${SliceNames.auth}/loginUser`,
  async (params: LoginEndpointParams | string, { rejectWithValue }) => {
    try {
      if (typeof params === 'string') {
        const response = await loginAuthAPI(params);
        return response;
      }
      const response = await loginAPI(params);
      return response; // Adjust according to your API response structure
    } catch (error) {
      sentryCaptureException(error, sentryEvents.LOGIN_WITH_PASSWORD);
      return rejectWithValue({
        message: error?.response?.data?.error || error?.message,
        status: error?.response?.status,
      });
    }
  },
);
export const getCoutryCodeList = createAsyncThunk(
  `${SliceNames.auth}/getCoutryCodeList`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await countryCodeList();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_COUNTRY_CODE_LIST);
      return rejectWithValue({
        message: error?.response?.data?.error || error?.message,
        status: error?.response?.status,
      });
    }
  },
);

export const postSendVerificationCode = createAsyncThunk(
  `${SliceNames.auth}/postSendVerificationCode`,
  async (
    options: {
      phone: string;
      calling_code: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await sendVerificationCode(options);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.SEND_VERIFICATION_CODE);
      return rejectWithValue({
        message: error?.response?.data?.error || error?.message,
        status: error?.response?.status,
      });
    }
  },
);

export const postConfirmVerificationCode = createAsyncThunk(
  `${SliceNames.auth}/postConfirmVerificationCode`,
  async (
    options: {
      phone: string;
      calling_code: string;
      code: string;
      phone_country_id: number;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await confirmVerificationCode(options);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CONFIRM_VERIFICATION_CODE);
      return rejectWithValue({
        message: error?.response?.data?.error || error?.message,
        status: error?.response?.status,
      });
    }
  },
);

const authSlice = createSlice({
  name: SliceNames.auth,
  initialState: AuthSliceInitialState,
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
        state.status = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        authSlice.caseReducers.setAuthData(state, action);
        state.status = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.status = action?.payload?.status;
      });
    builder
      .addCase(getCoutryCodeList.pending, state => {
        state.loading = true;
      })
      .addCase(getCoutryCodeList.fulfilled, (state, action) => {
        state.loading = false;
        state.CountryCodeList = action.payload?.results?.countries;
      })
      .addCase(getCoutryCodeList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { setAuthData, removeAuthData } = authSlice.actions;
export default authSlice.reducer;
