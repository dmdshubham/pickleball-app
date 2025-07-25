import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getFrequentFriendListApi } from '@apis/Services/tiersService';

import { CountInt, SliceNames } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const getFrequentFriendList = createAsyncThunk(
  `${SliceNames.getFrequentFriendList}/getFrequentFriendList`,
  async (params: { pageNo: Number; limit: Number }, { rejectWithValue }) => {
    try {
      const response = await getFrequentFriendListApi(params);
      return response?.data ?? response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_HOME_FEED_DEALS);
      return rejectWithValue(error);
    }
  },
);

const getFrequentFriendListSlice = createSlice({
  name: SliceNames.getFrequentFriendList,
  initialState: {
    friquentFriendsData: null,
    loading: false,
    error: null,
    onEndReached: false,
    page: CountInt.count1,
    totalCount: CountInt.count0,
  },
  reducers: {
    setData: (state, action) => {
      state.friquentFriendsData = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getFrequentFriendList.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFrequentFriendList.fulfilled, (state, action) => {
        state.loading = false;
        state.friquentFriendsData = action.payload;
        if (action?.payload?.response?.current_page === 1) {
          state.friquentFriendsData = action.payload.response?.results?.users;
          state.loading = false;
          state.totalCount =
            action?.payload?.response?.total_records || CountInt.count0;
        } else {
          state.friquentFriendsData = action.payload.response?.results?.users;
          state.totalCount =
            action?.payload?.response?.total_records || CountInt.count0;
          state.loading = false;
          state.onEndReached =
            action?.payload?.response?.results?.users?.length <
            action?.payload?.params?.limit;
          state.page = state.page + CountInt.count1;
          state.friquentFriendsData = [
            ...state.friquentFriendsData,
            ...(action?.payload?.response?.results?.users || []),
          ];
        }
      })
      .addCase(getFrequentFriendList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || 'Something went wrong';
      });
  },
});

export const { setData } = getFrequentFriendListSlice.actions;
export default getFrequentFriendListSlice.reducer;
