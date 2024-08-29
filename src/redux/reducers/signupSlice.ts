import { signupAPI } from '@apis/Services/authApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const signupUser = createAsyncThunk(
  `${SliceNames.signup}/signupUser`,
  async params => {
    const response = await signupAPI(params);
    return response;
  },
);

const signupSlice = createSlice({
  name: SliceNames.signup,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSignupState: state => {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(signupUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Signup failed';
      });
  },
});

export const { clearSignupState } = signupSlice.actions;
export default signupSlice.reducer;
