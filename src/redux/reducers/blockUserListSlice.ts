import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getBlockedAccountList } from '@apis/Services/userProfileService';

export const getblockAccountList = createAsyncThunk(
  `${SliceNames.blockUserList}/block`,
  async (_, { rejectWithValue }) => {
    try {
      let response = await getBlockedAccountList();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_BLOCKED_USER_LIST);
      return rejectWithValue(error);
    }
  },
);

const blockUserListSlice = createSlice({
  name: SliceNames.blockUserList,
  initialState: {
    blockUserList: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearBlockUserList: state => {
      state.blockUserList = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getblockAccountList.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getblockAccountList.fulfilled, (state, action) => {
        state.loading = false;
        state.blockUserList = action.payload;
      })
      .addCase(getblockAccountList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default blockUserListSlice.reducer;
