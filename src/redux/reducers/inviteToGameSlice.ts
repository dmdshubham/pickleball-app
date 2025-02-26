import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  inviteFriendsToGameApi,
  inviteFriendsToPickupGameApi,
  inviteGroupToGameApi,
  inviteGroupToPickupGameApi,
} from '@apis/Services/gameInviteApiService';
import { GameInviteEndpointParams } from '@apis/Types';
import { SliceNames } from '@constants/common';
import { Status } from '@enums/ENUM';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { AddFriendsToInviteProps } from '../../types/common';

interface InitialStatePropTypes {
  gameInviteData: null;
  pickupGameInviteData: null;
  loading: boolean;
  error: null;
  friendsToInviteInfo: AddFriendsToInviteProps[] | null;
}

const inviteFriendsInitialState: InitialStatePropTypes = {
  gameInviteData: null,
  pickupGameInviteData: null,
  loading: false,
  error: null,
  friendsToInviteInfo: null,
};

export const inviteFriendsToGame = createAsyncThunk(
  `${SliceNames.gameInvite}/gameFriendInvite`,
  async (params: GameInviteEndpointParams, { rejectWithValue }) => {
    try {
      const response = await inviteFriendsToGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.INVITE_FRIENDS_GAME);
      return rejectWithValue(error);
    }
  },
);

export const inviteGroupsToGame = createAsyncThunk(
  `${SliceNames.gameInvite}/gameGroupInvite`,
  async (params: GameInviteEndpointParams, { rejectWithValue }) => {
    try {
      const response = await inviteGroupToGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.INVITE_GROUP_GAME);
      return rejectWithValue(error);
    }
  },
);

export const inviteFriendsToPickupGame = createAsyncThunk(
  `${SliceNames.gameInvite}/pickupGameFriendInvite`,
  async (params: GameInviteEndpointParams, { rejectWithValue }) => {
    try {
      const response = await inviteFriendsToPickupGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.INVITE_FRIENDS_GAME);
      return rejectWithValue(error);
    }
  },
);

export const invitePickupGroupsToGame = createAsyncThunk(
  `${SliceNames.gameInvite}/pickupGameGroupInvite`,
  async (params: GameInviteEndpointParams, { rejectWithValue }) => {
    try {
      const response = await inviteGroupToPickupGameApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.INVITE_GROUP_GAME);
      return rejectWithValue(error);
    }
  },
);

const inviteToGameSlice = createSlice({
  name: SliceNames.gameInvite,
  initialState: inviteFriendsInitialState,
  reducers: {
    resetGameInviteData: state => {
      state.gameInviteData = null;
    },
    resetPickupGameInviteData: state => {
      state.pickupGameInviteData = null;
    },
    setFriendsToInviteInfo: (state, action) => {
      state.friendsToInviteInfo = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(inviteFriendsToGame.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameInviteData = null;
      })
      .addCase(inviteFriendsToGame.fulfilled, (state, action) => {
        state.loading = false;
        state.gameInviteData = Status.SUCCESS;
      })
      .addCase(inviteFriendsToGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.gameInviteData = null;
      });
    builder
      .addCase(inviteGroupsToGame.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameInviteData = null;
      })
      .addCase(inviteGroupsToGame.fulfilled, (state, action) => {
        state.loading = false;
        state.gameInviteData = Status.SUCCESS;
      })
      .addCase(inviteGroupsToGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.gameInviteData = null;
      });
    builder
      .addCase(inviteFriendsToPickupGame.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameInviteData = null;
      })
      .addCase(inviteFriendsToPickupGame.fulfilled, (state, action) => {
        state.loading = false;
        state.gameInviteData = Status.SUCCESS;
      })
      .addCase(inviteFriendsToPickupGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.gameInviteData = null;
      });
    builder
      .addCase(invitePickupGroupsToGame.pending, state => {
        state.loading = true;
        state.error = null;
        pickupGameInviteData = null;
      })
      .addCase(invitePickupGroupsToGame.fulfilled, (state, action) => {
        state.loading = false;
        state.pickupGameInviteData = Status.SUCCESS;
      })
      .addCase(invitePickupGroupsToGame.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.pickupGameInviteData = null;
      });
  },
});

export const {
  resetGameInviteData,
  resetPickupGameInviteData,
  setFriendsToInviteInfo,
} = inviteToGameSlice.actions;
export default inviteToGameSlice.reducer;
