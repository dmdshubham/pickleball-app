// src/store/authSlice.js
import { loginAPI } from '@apis/Services/authApiService';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async thunk for handling user login
export const loginUser = createAsyncThunk('auth/loginUser', async params => {
  console.log(params);

  const response = await loginAPI(params);
  return response;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    // logoutUser: state => {
    //   state.user = null;
    //   state.token = null;
    // },
  },
  extraReducers: builder => {
    console.log('+++++++++++', loginUser);

    builder
      .addCase(loginUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log('action', action);

        state.loading = false;
        state.data = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// export const { logoutUser } = authSlice.actions;
export default authSlice.reducer;
