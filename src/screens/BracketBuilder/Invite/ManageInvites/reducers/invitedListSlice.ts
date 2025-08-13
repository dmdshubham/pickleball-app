import {
  getInvitedListApi,
  inviteManuallyApi,
} from '@apis/Services/userProfileService';
import { CountInt, SliceNames } from '@constants/common';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { InvitedListParams, InviteManuallyParams } from '@apis/Types';
import { InvitedListState } from '@types/common';

export const getInvitedList = createAsyncThunk(
  `${SliceNames.invitedList}/getInvitedList`,
  async (params: InvitedListParams, { rejectWithValue }) => {
    try {
      const response = await getInvitedListApi(params);
      return { response: response, params: params };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_INVITED_LIST);
      return rejectWithValue(error);
    }
  },
);

export const inviteManuallyAction = createAsyncThunk(
  `${SliceNames.inviteManually}/inviteManuallyAction`,
  async (params: InviteManuallyParams[], { rejectWithValue }) => {
    try {
      const response = await inviteManuallyApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.INVITE_MANUALLY);
      return rejectWithValue(error);
    }
  },
);

const initialState: InvitedListState = {
  invitedList: [],
  loading: false,
  error: null,
  onEndReached: false,
  page: CountInt.count1,
  totalCount: CountInt.count0,
};

const invitedListSlice = createSlice({
  name: SliceNames.invitedList,
  initialState: initialState,
  reducers: {
    setInvitedList: (state, action) => {
      state.invitedList = action.payload;
    },
    clearInvitedList: state => {
      state.invitedList = [];
      state.loading = false;
      state.error = null;
      state.onEndReached = false;
      state.page = CountInt.count1;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getInvitedList.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInvitedList.fulfilled, (state, action) => {
        if (action?.payload?.response?.current_page === 1) {
          state.invitedList = action.payload.response?.results?.users;
          state.loading = false;
          state.totalCount =
            action?.payload?.response?.total_records || CountInt.count0;
        } else {
          state.invitedList = action.payload.response?.results?.users;
          state.totalCount =
            action?.payload?.response?.total_records || CountInt.count0;
          state.loading = false;
          state.onEndReached =
            action?.payload?.response?.results?.users?.length <
            action?.payload?.params?.limit;
          state.page = state.page + CountInt.count1;
          state.invitedList = [
            ...state.invitedList,
            ...(action?.payload?.response?.results?.users || []),
          ];
        }
      })
      .addCase(getInvitedList.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload || null;
      })
      .addCase(inviteManuallyAction.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(inviteManuallyAction.fulfilled, (state, action) => {
        if (action?.payload) {
          state.loading = false;
          state.error = null;
        }
      })
      .addCase(inviteManuallyAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action?.payload || null;
      });
  },
});

export const { setInvitedList, clearInvitedList } = invitedListSlice.actions;
export default invitedListSlice.reducer;
