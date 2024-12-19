import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { blockUserAPI } from '@apis/Services/blockAPIService';

export const BlockUser = createAsyncThunk(
  `${SliceNames.blockUser}/BlockUser`,
  async (userID: string, { rejectWithValue }) => {
    console.log(userID);

    try {
      const response = await blockUserAPI(userID);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const blockUsersSlice = createSlice({
  name: SliceNames.blockUser,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearBlockUserState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(BlockUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(BlockUser.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(BlockUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearBlockUserState } = blockUsersSlice.actions;
export default blockUsersSlice.reducer;
