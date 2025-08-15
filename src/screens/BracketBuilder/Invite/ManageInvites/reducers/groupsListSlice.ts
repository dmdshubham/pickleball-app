import {
  getTierGroupListApi,
  removeGroupApi,
} from '@apis/Services/userProfileService';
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
export const deleteGroup = createAsyncThunk(
  `${SliceNames.tierGroupList}/deleteGroup`,
  async (params: any, { rejectWithValue }) => {
    try {
      const response = await removeGroupApi(params);
      return { response: response, params: params };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_GROUP_LIST);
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
  deleteGroupData: { success: false },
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
      state.totalCount = CountInt.count0;
    },
    resetDeleteData: state => {
      state.deleteGroupData = { success: false };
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
        state.error = null;
        if (action?.payload?.params?.page === 1) {
          // Replace the list on first page
          state.groupList = action?.payload?.response?.data || [];
        } else {
          // Append for subsequent pages
          state.groupList = [
            ...state.groupList,
            ...(action?.payload?.response?.data || []),
          ];
        }
      })
      .addCase(getTierGroupList.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload || null;
      })
      .addCase(deleteGroup.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteGroup.fulfilled, state => {
        state.loading = false;
        state.deleteGroupData = { success: true };
      })
      .addCase(deleteGroup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setGroupList, clearGroupList, resetDeleteData } =
  groupsListSlice.actions;
export default groupsListSlice.reducer;
