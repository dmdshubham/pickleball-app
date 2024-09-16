import { emailVerificationAPI } from '@apis/Services/authApiService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { setToken } from '@utils/storageUtils';
import { setUserToken } from './authStackSlice';
import { getUserDetail } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import { authUser } from './authRoles';
import { useNavigation } from '@react-navigation/native';
import { navigate } from '@utils/navUtils';
import { LOGIN_SUCCESS } from '@constants/screens';
// import { validateEmail as validateEmailApi, getUserDetails } from '../api'; // assuming these are your API calls
// Thunk for the validateEmail API call
export const emailVerification = createAsyncThunk(
  'auth/emailVerification',
  async (tokennumber: string, { rejectWithValue, dispatch }) => {
    // First, validate the email
    const response = await emailVerificationAPI(tokennumber);
    return response;
  },
);

// Slice for validateEmail and userDetails
const emailVerificationSlice = createSlice({
  name: 'emailVerification',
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
