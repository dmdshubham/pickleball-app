import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getUserStatusAPI, updateUserStatusAPI } from '@apis/Services/statusApiService';
import { SliceNames } from '@constants/common';

export const getUserStatus = createAsyncThunk(
  `${SliceNames.userStatus}/getStatus`,
  async () => {
    const response = await getUserStatusAPI();
    return response;
  }
);

export const updateUserStatus = createAsyncThunk(
  `${SliceNames.userStatus}/updateStatus`,
  async (params) => {
    const response = await updateUserStatusAPI(params);
    return response;
  }
);

const statusSlice = createSlice({
  name: SliceNames.userStatus,
  initialState: {
    status: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearStatusState: (state) => {
      state.status = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.status = action.payload;
      })
      .addCase(getUserStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch status';
      });
  },
  
});

export const { clearStatusState } = statusSlice.actions;
export default statusSlice.reducer;
