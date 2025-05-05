import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { postJoinCourtById } from '@apis/Services/courtsApiService';
import { postGhostModeFriendsRequestApi } from '@apis/Services/userProfileService';
import { SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const ghostModeFriendsRequest = createAsyncThunk(
  `${SliceNames.ghostModeFriendsRequest}/ghostModeFriendsRequest`,
  async (_, { rejectWithValue }) => {
    try {
      const response = await postGhostModeFriendsRequestApi();
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GHOST_MODE_FRIEND_REQUEST);
      return rejectWithValue(error);
    }
  },
);

const initialState = {
  ghostModeData: [],
  loading: false,
  error: null,
};
const ghostModeFriendsRequestSlice = createSlice({
  name: SliceNames.ghostModeFriendsRequest,
  initialState,
  reducers: {
    setCourts: (state, action) => {
      state.ghostModeData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(ghostModeFriendsRequest.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(ghostModeFriendsRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.ghostModeData = action.payload;
      })
      .addCase(ghostModeFriendsRequest.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setCourts } = ghostModeFriendsRequestSlice.actions;
export default ghostModeFriendsRequestSlice.reducer;
