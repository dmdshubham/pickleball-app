import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { unblockUserAPI } from '@apis/Services/blockAPIService';

export const UnblockUser = createAsyncThunk(
  `${SliceNames.unblockuser}/UnblockUser`,
  async (userID: string, { rejectWithValue }) => {
    console.log(userID);

    try {
      const response = await unblockUserAPI(userID);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const unblockUsersSlice = createSlice({
  name: SliceNames.unblockuser,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearUnblockUserState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(UnblockUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(UnblockUser.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(UnblockUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearUnblockUserState } = unblockUsersSlice.actions;
export default unblockUsersSlice.reducer;
