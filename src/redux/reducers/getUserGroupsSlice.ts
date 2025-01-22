import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getUserGroupsApi } from '@apis/Services/gameInviteApiService';

// Async thunk for handling user goup list
export const userGroup = createAsyncThunk(
  `${SliceNames.userGroup}/userGroupSlice`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUserGroupsApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_USER_GROUPS);
      return rejectWithValue(error);
    }
  },
);

const userGroupSlice = createSlice({
  name: SliceNames.userGroup,
  initialState: {
    userGroupData: [],
    loading: false,
    error: null,
  },
  reducers: {
  },
  extraReducers: builder => {
    builder
      .addCase(userGroup.pending, state => {
        state.loading = true;
        state.error = null;
        state.userGroupData = [];
      })
      .addCase(userGroup.fulfilled, (state, action) => {
        state.loading = false;
        state.userGroupData = action.payload;
      })
      .addCase(userGroup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.userGroupData = [];
      });
  },
});
export default userGroupSlice.reducer;
