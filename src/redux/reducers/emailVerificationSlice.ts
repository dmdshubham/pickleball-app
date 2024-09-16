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
    try {
      // First, validate the email
      const response = await emailVerificationAPI(tokennumber);
      
      // Store response in AsyncStorage (for example, token or userId)
    //   if (response?.token) {
    //     await setToken(response?.token);
    //     dispatch(setUserToken(response?.token));
    //     dispatch(authUser());
    //     dispatch(getUserDetail());
    //     const navigation = useNavigation();
    //     navigate(LOGIN_SUCCESS);
    //   } else {
    //     console.log('expire it.');
    //   }
      
      // Now hit the userDetails API

      // Store the user details in AsyncStorage (or wherever needed)
      return response;
    } catch (error) {
        console.log(error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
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
    resetState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.userDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(emailVerification.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(emailVerification.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;
        // state.userDetails = action.payload; // Store user details in state if needed
      })
      .addCase(emailVerification.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload;
      });
  },
});

export const { resetState } = emailVerificationSlice.actions;
export default emailVerificationSlice.reducer;
