import { emailLookUpAPI } from '@apis/Services/authApiService';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const validateEmail = createAsyncThunk(
  'validEmail/validateEmail',
  async (email: string) => {
    const response = await emailLookUpAPI(email);
    return response;
  },
);

const validEmailSlice = createSlice({
  name: 'validEmail',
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
      .addCase(validateEmail.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(validateEmail.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(validateEmail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Signup failed';
      });
  },
});
export const { clearSignupState } = validEmailSlice.actions;
export default validEmailSlice.reducer;
