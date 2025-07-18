import { getTierGroupListApi } from '@apis/Services/userProfileService';
import { CountInt, SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { InvitedListParams } from '@apis/Types';
import { TierGroupListState } from '@types/common';

export const getTierGroupList = createAsyncThunk(
  `${SliceNames.tierGroupList}/getTierGroupList`,
  async (params: InvitedListParams, { rejectWithValue }) => {
    try {
      const response = await getTierGroupListApi(params);
      return { response: response, params: params };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_TIER_GROUP_LIST);
      return rejectWithValue(error);
    }
  },
);

const initialState: TierGroupListState = {
  groupList: [],
  loading: false,
  error: null,
  onEndReached: false,
  page: CountInt.count1,
  totalCount: CountInt.count0,
};

const groupsListSlice = createSlice({
  name: SliceNames.tierGroupList,
  initialState: initialState,
  reducers: {
    setGroupList: (state, action) => {
      state.groupList = action.payload;
    },
    clearGroupList: state => {
      state.groupList = [];
      state.loading = false;
      state.error = null;
      state.onEndReached = false;
      state.page = CountInt.count1;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getTierGroupList.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTierGroupList.fulfilled, (state, action) => {
        state.totalCount =
          action?.payload?.response?.total_count || CountInt.count0;
        state.loading = false;
        state.onEndReached =
          action?.payload?.response?.data?.length <
          action?.payload?.params?.limit;
        state.page = state.page + CountInt.count1;
        state.groupList = [
          ...state.groupList,
          ...(action?.payload?.response?.data || []),
        ];
      })
      .addCase(getTierGroupList.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload || null;
      });
  },
});

export const { setGroupList, clearGroupList } = groupsListSlice.actions;
export default groupsListSlice.reducer;
