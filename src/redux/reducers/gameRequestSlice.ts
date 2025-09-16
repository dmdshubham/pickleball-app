import {
  gameRequestAcceptApi,
  gameRequestApi,
  gameRequestRejectApi,
  pickupGameInvitationsApi,
  pickupGameRequestAcceptApi,
  pickupGameRequestRejectApi,
} from '@apis/Services/gameRequestApiService';
import {
  GameRequestEndpointParams,
  PickupGameInvitationParams,
} from '@apis/Types';
import { Durations, SliceNames, ToastEnumType } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { validateGameRequestData } from '../../models/friendsGameModel';
import { ShowGlobalToast } from '@utils/toastProvider';

// Async thunk for handling game Request
export const gameRequest = createAsyncThunk(
  `${SliceNames.gameRequest}/gameRequestSlice`,
  async (params: GameRequestEndpointParams, { rejectWithValue }) => {
    try {
      const response = await gameRequestApi(params);
      const modifiedRes = validateGameRequestData(response);
      return modifiedRes;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_GAME_REQUEST);
      return rejectWithValue(error);
    }
  },
);

export const gameRequestAccept = createAsyncThunk(
  `${SliceNames.gameRequest}/gameRequesAcceptSlice`,
  async (gameId: number, { rejectWithValue }) => {
    try {
      const response = await gameRequestAcceptApi(gameId);
      return { response, gameId };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GAME_REQUEST_ACCEPT);
      return rejectWithValue(error);
    }
  },
);

export const gameRequestReject = createAsyncThunk(
  `${SliceNames.gameRequest}/gameRequesRejectSlice`,
  async (gameId: number, { rejectWithValue }) => {
    try {
      const response = await gameRequestRejectApi(gameId);
      return { response, gameId };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GAME_REQUEST_REJECT);
      return rejectWithValue(error);
    }
  },
);

export const pickupGameInvitations = createAsyncThunk(
  `${SliceNames.gameRequest}/pickupGameInvitationsSlice`,
  async (params: PickupGameInvitationParams, { rejectWithValue }) => {
    try {
      const response = await pickupGameInvitationsApi(params);
      return { response, params };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GAME_REQUEST_REJECT);
      return rejectWithValue(error);
    }
  },
);

export const pickupGameRequestAccept = createAsyncThunk(
  `${SliceNames.gameRequest}/pickupGameRequestAcceptSlice`,
  async (params: PickupGameInvitationParams, { rejectWithValue }) => {
    try {
      const response = await pickupGameRequestAcceptApi(params);
      return { response, params };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GAME_REQUEST_ACCEPT);
      return rejectWithValue(error);
    }
  },
);

export const pickupGameRequestReject = createAsyncThunk(
  `${SliceNames.gameRequest}/pickupGameRequestRejectSlice`,
  async (params: PickupGameInvitationParams, { rejectWithValue }) => {
    try {
      const response = await pickupGameRequestRejectApi(params);
      return { response, params };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GAME_REQUEST_REJECT);
      return rejectWithValue(error);
    }
  },
);

const gameRequestSlice = createSlice({
  name: SliceNames.gameRequest,
  initialState: {
    gameInvitations: null,
    gameRequestData: null,
    requestActionSuccess: false,
    actionGameId: 0,
    loading: false,
    error: null,
    gameFormatId: null,
    gameTitleName: null,
  },
  reducers: {
    removeGameRequest: (state, action) => {
      if (state?.gameRequestData && state?.gameRequestData?.data?.length) {
        let updatedRequests = state?.gameRequestData?.data.filter(
          (gameRequest: any) => gameRequest.game.id !== action.payload,
        );
        const updatedCount = state?.gameRequestData.total_count - 1;
        state.gameRequestData = {
          ...state.gameRequestData,
          data: updatedRequests,
          total_count: updatedCount,
        };
      }
    },
    resetActionStatus: state => {
      state.requestActionSuccess = false;
    },
    resetGameInvitationsData: state => {
      state.gameInvitations = null;
    },
    setGameInvitationsData: (state, action) => {
      state.gameInvitations = action.payload;
    },
    setGameFormatId: (state, action) => {
      state.gameFormatId = action.payload;
    },
    setGameTitleName: (state, action) => {
      state.gameTitleName = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(gameRequest.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameRequestData = null;
      })
      .addCase(gameRequest.fulfilled, (state, action) => {
        state.loading = false;
        state.gameRequestData = action.payload;
      })
      .addCase(gameRequest.rejected, (state, action) => {
        state.loading = false;
        gameRequestSlice.error = action.error.message;
        state.gameRequestData = null;
      });
    builder
      .addCase(gameRequestAccept.pending, state => {
        state.loading = true;
        state.error = null;
        state.requestActionSuccess = false;
      })
      .addCase(gameRequestAccept.fulfilled, (state, action) => {
        state.loading = false;
        state.actionGameId = action.payload.gameId;
        state.requestActionSuccess = true;
        gameRequestSlice.caseReducers.removeGameRequest(state, {
          payload: action.payload.gameId,
        });
        ShowGlobalToast(
          'Alert.gameRequestAccpeted',
          ToastEnumType.success,
          Durations.High,
          ToastEnumType.modal,
        );
      })
      .addCase(gameRequestAccept.rejected, (state, action) => {
        state.loading = false;
        gameRequestSlice.error = action.error.message;
        state.requestActionSuccess = false;
      });
    builder
      .addCase(gameRequestReject.pending, state => {
        state.loading = true;
        state.error = null;
        state.requestActionSuccess = false;
      })
      .addCase(gameRequestReject.fulfilled, (state, action) => {
        state.loading = false;
        state.actionGameId = action.payload.gameId;
        gameRequestSlice.caseReducers.removeGameRequest(state, action);
        ShowGlobalToast(
          'Alert.gameRequestRejected',
          ToastEnumType.success,
          Durations.High,
          ToastEnumType.modal,
        );
        state.requestActionSuccess = true;
      })
      .addCase(gameRequestReject.rejected, (state, action) => {
        state.loading = false;
        gameRequestSlice.error = action.error.message;
        state.requestActionSuccess = false;
      });
    builder
      .addCase(pickupGameInvitations.pending, state => {
        state.loading = true;
        state.error = null;
        state.gameInvitations = null;
      })
      .addCase(pickupGameInvitations.fulfilled, (state, action) => {
        state.loading = false;
        state.gameInvitations = action.payload;
      })
      .addCase(pickupGameInvitations.rejected, (state, action) => {
        state.loading = false;
        gameRequestSlice.error = action.error.message;
        state.gameInvitations = null;
      });
    builder
      .addCase(pickupGameRequestAccept.pending, state => {
        state.loading = true;
        state.error = null;
        state.requestActionSuccess = false;
      })
      .addCase(pickupGameRequestAccept.fulfilled, (state, action) => {
        state.loading = false;
        state.requestActionSuccess = true;
        ShowGlobalToast(
          'Alert.gameRequestAccpeted',
          ToastEnumType.success,
          Durations.High,
          ToastEnumType.modal,
        );
      })
      .addCase(pickupGameRequestAccept.rejected, (state, action) => {
        state.loading = false;
        gameRequestSlice.error = action.error.message;
        state.requestActionSuccess = false;
      });
    builder
      .addCase(pickupGameRequestReject.pending, state => {
        state.loading = true;
        state.error = null;
        state.requestActionSuccess = false;
      })
      .addCase(pickupGameRequestReject.fulfilled, (state, action) => {
        state.loading = false;
        state.requestActionSuccess = true;
        ShowGlobalToast(
          'Alert.gameRequestRejected',
          ToastEnumType.success,
          Durations.High,
          ToastEnumType.modal,
        );
      })
      .addCase(pickupGameRequestReject.rejected, (state, action) => {
        state.loading = false;
        state.requestActionSuccess = false;
        gameRequestSlice.error = action.error.message;
      });
  },
});
export const {
  resetActionStatus,
  resetGameInvitationsData,
  setGameInvitationsData,
  setGameFormatId,
  setGameTitleName,
} = gameRequestSlice.actions;
export default gameRequestSlice.reducer;
