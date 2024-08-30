import { updateUserDetailsAPI } from '@apis/Services/authApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const updateUserDetail = createAsyncThunk(
  `${SliceNames.updateUser}/updateUserDetail`,
  async params => {
    const response = await updateUserDetailsAPI(params);
    console.log('response', response);

    return response;
  },
);

const updateUserDetailsSlice = createSlice({
  name: SliceNames.updateUser,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUserState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(updateUserDetail.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserDetail.fulfilled, (state, action) => {
        state.loading = false;
        console.log('action', action);
        state.state = action.payload;
      })
      .addCase(updateUserDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export default updateUserDetailsSlice.reducer;
