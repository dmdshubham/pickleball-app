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
    paddleData: {},
  },
  reducers: {
    clearStatusState: (state) => {
      state.status = null;
    },
    setPaddleData: (state, action) => {
      state.paddleData = action.payload;
      action.payload = state.paddleData
    },
    clearPaddleData: state => {
      state.paddleData = {};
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
      })
      .addCase(updateUserStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserStatus.fulfilled, (state, action) => {
        state.loading = false;
        statusSlice.caseReducers.setPaddleData(state, action);
      })
      .addCase(updateUserStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update status';
      });
  },
  
});

export const { clearStatusState, clearPaddleData } = statusSlice.actions;
export default statusSlice.reducer;
