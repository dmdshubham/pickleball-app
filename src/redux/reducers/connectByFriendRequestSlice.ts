import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { connectByFriendsRequestApi } from '@apis/Services/userProfileService';
import { SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const connectByFriendsRequest = createAsyncThunk(
  `${SliceNames.connectByFriendsRequest}/connectByFriendsRequest`,
  async (token: string, { rejectWithValue }) => {
    try {
      const response = await connectByFriendsRequestApi(token);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GHOST_MODE_FRIEND_REQUEST);
      return rejectWithValue(error);
    }
  },
);
interface initialStateProps {
  data: null | { success: boolean };
  loading: boolean;
  error: null | Object;
}

const initialState: initialStateProps = {
  data: null,
  loading: false,
  error: null,
};
const connectByFriendsRequestSlice = createSlice({
  name: SliceNames.connectByFriendsRequest,
  initialState,
  reducers: {
    clearConnectByFriendsRequest: state => {
      state.data = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(connectByFriendsRequest.pending, state => {
        state.data = null;
        state.loading = true;
        state.error = null;
      })
      .addCase(connectByFriendsRequest.fulfilled, state => {
        state.loading = false;
        state.data = { success: true };
      })
      .addCase(connectByFriendsRequest.rejected, (state, action) => {
        state.data = null;

        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearConnectByFriendsRequest } =
  connectByFriendsRequestSlice.actions;
export default connectByFriendsRequestSlice.reducer;
