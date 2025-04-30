import { SliceNames, ToastEnumType } from '@constants/common';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  createMatchesFromPools,
  getMatchesFromPools,
  getPoolIdsFromGame,
  updateMatchesScoreFormatApi,
  updateScoreForMatches,
  substituteMatchPlayer,
  cancelMatchAPI,
  uncancelMatchAPI,
  joinGameViaLink,
  updateGameDayStatus,
  pickupGameGameDayDetail,
  updateGameRequest,
  getFinalStandings,
  deletePickupGame,
} from '@apis/Services/bracketApiService';
import {
  UpdateScoreForMatesApiParams,
  UpdateScoreFormatParams,
} from '@screens/BracketBuilder/BracketPools/types';
import { SubstituteMatchPlayerParams } from '@apis/Types';

export interface BracketInitialStateProps {
  loading: boolean;
  error: string | undefined | null;
  activeMatchPoolIndex: number;
}

const bracketInitialState: BracketInitialStateProps = {
  loading: false,
  error: null,
  activeMatchPoolIndex: 0,
};

export const postCreateMatchFromPools = createAsyncThunk(
  `${SliceNames.bracketsSlice}/postCreateMatchFromPools`,
  async (
    option: { poolIds: string[]; gameDayId: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await createMatchesFromPools(
        option.poolIds,
        option.gameDayId,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CREATE_MATCHES_FROM_POOLS);
      return rejectWithValue(error);
    }
  },
);

export const patchUpdateScoreForMatches = createAsyncThunk(
  `${SliceNames.bracketsSlice}/patchUpdateScoreForMatches`,
  async (params: UpdateScoreForMatesApiParams, { rejectWithValue }) => {
    try {
      const response = await updateScoreForMatches(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_SCORE_FOR_MATCHES);
      return rejectWithValue(error);
    }
  },
);

export const fetchMatchesFromPoolId = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchMatchesFromPoolId`,
  async (poolId: string, { rejectWithValue }) => {
    try {
      const response = await getMatchesFromPools(poolId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_MATCHES_FROM_POOL_ID);
      return rejectWithValue(error);
    }
  },
);

export const fetchPoolIdFromGame = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchPoolIdFromGame`,
  async (gameId: string, { rejectWithValue }) => {
    try {
      const response = await getPoolIdsFromGame(gameId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_POOL_ID_FROM_GAME);
      return rejectWithValue(error);
    }
  },
);

export const updateMatchesScoreFormat = createAsyncThunk(
  `${SliceNames.bracketsSlice}/updateMatchesScoreFormat`,
  async (params: UpdateScoreFormatParams, { rejectWithValue }) => {
    try {
      const response = await updateMatchesScoreFormatApi(params);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_SCORE_FOR_MATCHES);
      return rejectWithValue(error);
    }
  },
);

export const patchSubstitutePlayer = createAsyncThunk(
  `${SliceNames.bracketsSlice}/patchSubstitutePlayer`,
  async (playerParams: SubstituteMatchPlayerParams, { rejectWithValue }) => {
    try {
      const response = await substituteMatchPlayer(playerParams);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.SUBSTITUTE_PLAYER);
      return rejectWithValue(error);
    }
  },
);

export const CancelMatch = createAsyncThunk(
  `${SliceNames.bracketsSlice}/CancelMatch`,
  async (uuid: string, { rejectWithValue }) => {
    try {
      const response = await cancelMatchAPI(uuid);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CANCEL_MATCH);
      return rejectWithValue(error);
    }
  },
);

export const UnCancelMatch = createAsyncThunk(
  `${SliceNames.bracketsSlice}/UnCancelMatch`,
  async (uuid: string, { rejectWithValue }) => {
    try {
      const response = await uncancelMatchAPI(uuid);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UN_CANCEL_MATCH);
      return rejectWithValue(error);
    }
  },
);

export const joinPickupGame = createAsyncThunk(
  `${SliceNames.bracketsSlice}/joinPickupGame`,
  async (
    options: {
      gameId: string;
      gameDayId: string;
      invitedBy: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await joinGameViaLink(
        options.gameId,
        options.gameDayId,
        options.invitedBy,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.JOIN_GAME_VIA_LINK);
      return rejectWithValue(error);
    }
  },
);

export const putUpdateGameDayStatus = createAsyncThunk(
  `${SliceNames.bracketsSlice}/putUpdateGameDayStatus`,
  async (
    options: {
      game_day_id: string;
      status: string;
      player_id: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await updateGameDayStatus(
        options.game_day_id,
        options.status,
        options.player_id,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_GAME_DAY_STATUS);
      return rejectWithValue(error);
    }
  },
);

export const getSingleGameDayDetails = createAsyncThunk(
  `${SliceNames.bracketsSlice}/getSingleGameDayDetails`,
  async (
    options: {
      gameDayId: string;
      gameId: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await pickupGameGameDayDetail(options);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.SINGLE_GAME_DAY_DETAIL);
      return rejectWithValue(error);
    }
  },
);

export const postUpdateGameStatus = createAsyncThunk(
  `${SliceNames.bracketsSlice}/postUpdateGameStatus`,
  async (
    options: {
      game_id: string;
      status: string;
      player_id: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await updateGameRequest(
        options.game_id,
        options.status,
        options?.player_id,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.UPDATE_GAME_DAY_STATUS);
      return rejectWithValue(error);
    }
  },
);
export const fetchFinalStandings = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchFinalStandings`,
  async (gameDayId: string, { rejectWithValue }) => {
    try {
      const response = await getFinalStandings(gameDayId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_FINAL_STANDINGS);
      return rejectWithValue(error);
    }
  },
);

export const removePickupGame = createAsyncThunk(
  `${SliceNames.bracketsSlice}/removePickupGame`,
  async (game_id: string, { rejectWithValue }) => {
    try {
      const response = await deletePickupGame(game_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_PICKUP_GAME);
      return rejectWithValue(error);
    }
  },
);

const bracketsSlice = createSlice({
  name: SliceNames.editPickupGameDetails,
  initialState: bracketInitialState,
  reducers: {
    setActiveMatchPoolIndex: (state, action) => {
      state.activeMatchPoolIndex = action.payload;
    },
  },
  extraReducers: builder => {},
});
export const { setActiveMatchPoolIndex } = bracketsSlice.actions;
export default bracketsSlice.reducer;
