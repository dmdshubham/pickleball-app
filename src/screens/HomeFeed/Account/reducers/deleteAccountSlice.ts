import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { deleteAccountAPI } from '@apis/Services/authApiService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { removeToken } from '@utils/storageUtils';

export const deleteAccount = createAsyncThunk(
  `${SliceNames.deleteAccount}/deleteAccount`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await deleteAccountAPI();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_ACCOUNT);
      return rejectWithValue(error);
    }
  },
);

const deleteAccountSlice = createSlice({
  name: SliceNames.deleteAccount,
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    setData: (state, action) => {
      state.data = action.payload;
    },
    cleardata: state => {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(deleteAccount.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAccount.fulfilled, (state, action) => {
        state.loading = false;
        deleteAccountSlice.caseReducers.setData(state, action);
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const { cleardata } = deleteAccountSlice.actions;

export default deleteAccountSlice.reducer;
