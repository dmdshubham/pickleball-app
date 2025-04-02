import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { removeFriendApi } from '@apis/Services/userProfileService';

export const removeFriend = createAsyncThunk(
  `${SliceNames.removeFriend}/removeFriend`,
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await removeFriendApi(id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.BLOCK_USER);
      return rejectWithValue(error);
    }
  },
);

const removeFriendSlice = createSlice({
  name: SliceNames.removeFriend,
  initialState: {
    state: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearremoveFriendState: state => {
      state.state = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(removeFriend.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeFriend.fulfilled, (state, action) => {
        state.loading = false;
        state.state = { success: true };
      })
      .addCase(removeFriend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearremoveFriendState } = removeFriendSlice.actions;
export default removeFriendSlice.reducer;
