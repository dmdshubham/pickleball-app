import { SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { friendsPlayingApi } from '@apis/Services/friendsPlayService';
import { LocationProps } from '../hooks/useFriendsPlaying';
import { FriendsPlayingListProps } from '../Types/types';

interface FriendsPlayingProps {
  friendsPlayingList: FriendsPlayingListProps | null;
  loading: boolean;
  error: string | null;
}
const initialState: FriendsPlayingProps = {
  friendsPlayingList: null,
  loading: false,
  error: null,
};
export const getFriendsPlaying = createAsyncThunk(
  `${SliceNames.friendsPlayingList}/getFriendsPlaying`,
  async ({ latitude, longitude }: LocationProps, { rejectWithValue }) => {
    try {
      let response = await friendsPlayingApi({ latitude, longitude });
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_BLOCKED_USER_LIST);
      return rejectWithValue(error);
    }
  },
);

const friendsPlayingListSlice = createSlice({
  name: SliceNames.friendsPlayingList,
  initialState: initialState,
  reducers: {
    clearfriendsPlayingList: state => {
      state.friendsPlayingList = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getFriendsPlaying.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFriendsPlaying.fulfilled, (state, action) => {
        state.loading = false;
        state.friendsPlayingList = action.payload;
      })
      .addCase(getFriendsPlaying.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default friendsPlayingListSlice.reducer;
