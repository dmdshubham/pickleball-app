import {
  gameRequestAcceptApi,
  gameRequestApi,
  gameRequestRejectApi,
  pickupGameInvitationsApi,
} from '@apis/Services/gameRequestApiService';
import { GameRequestEndpointParams } from '@apis/Types';
import { SliceNames, ToastEnumType } from '@constants/common';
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
  async (gameId: number, { rejectWithValue }) => {
    try {
      const response = await pickupGameInvitationsApi(gameId);
      return { response, gameId };
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GAME_REQUEST_REJECT);
      return rejectWithValue(error);
    }
  },
);

const gameRequestSlice = createSlice({
  name: SliceNames.gameRequest,
  initialState: {
    gameInvitations:null,
    gameRequestData: null,
    requestActionSuccess: false,
    actionGameId: 0,
    loading: false,
    error: null,
  },
  reducers: {
    removeGameRequest: (state, action) => {
      if (state?.gameRequestData && state?.gameRequestData?.data?.length) {
        let updatedRequests = state?.gameRequestData?.data.filter(
          (gameRequest: any) => gameRequest.game.id !== action.payload,
        );
        const updatedCount = state?.gameRequestData.total_count - 1
        state.gameRequestData = { 
          ...state.gameRequestData, 
          data: updatedRequests,
          total_count: updatedCount
        }
      }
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
        ShowGlobalToast('Alert.gameRequestAccpeted', ToastEnumType.success);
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
        ShowGlobalToast('Alert.gameRequestRejected', ToastEnumType.success);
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
  },
});
export default gameRequestSlice.reducer;
