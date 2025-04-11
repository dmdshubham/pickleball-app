import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getPendingInviteApi } from '@apis/Services/userProfileService';
import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getPendingInviteList = createAsyncThunk(
  `${SliceNames.pendingInviteList}/getPendingInviteList`,
  async (params, { rejectWithValue }) => {
    try {
      const response = await getPendingInviteApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_INFO);
      return rejectWithValue(error);
    }
  },
);

const pendingInviteSlice = createSlice({
  name: SliceNames.pendingInviteList,
  initialState: {
    pendingInviteData: null,
    loading: false,
    error: null,
  },
  reducers: {
    setgetpendingInviteData: (state, action) => {
      state.pendingInviteData = action.payload;
    },
    resetPendingInviteData: state => {
      state.pendingInviteData = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getPendingInviteList.pending, state => {
        state.loading = true;
        state.error = null;
        state.pendingInviteData = null;
      })
      .addCase(getPendingInviteList.fulfilled, (state, action) => {
        state.loading = false;
        const newInvites = action.payload?.data ?? [];
        const existingInvites = state.pendingInviteData?.data ?? [];

        if (state.pendingInviteData) {
          state.pendingInviteData = {
            ...state.pendingInviteData,
            data: [...existingInvites, ...newInvites],
          };
        } else {
          state.pendingInviteData = action.payload;
        }
      })
      .addCase(getPendingInviteList.rejected, (state, action) => {
        state.loading = false;
        pendingInviteSlice.error = action.error.message;
        state.pendingInviteData = null;
      });
  },
});

export const { resetPendingInviteData } = pendingInviteSlice.actions;
export default pendingInviteSlice.reducer;
