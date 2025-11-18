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
  createRecordGame,
  createRecordGameMatch,
  deleteRecordGameMatch,
  getRecordGameMatchList,
  postCloneRecordGameMatch,
  postRecordGameSwapPlayers,
  patchUpdateRecordGameScoreFormat,
  postChangeRecordGamePlayer,
  postAddRecordGamePlayer,
  postCompleteRecordGameDay,
  postUpdateRecordGameMatchScore,
  startNextKotcRound,
  deleteLastKotcRound,
  startKotcDuprMatch,
  optOutMatchBenchPlayer,
  getPickupGamePlayerList,
  getPickupGamePlayerCount,
  getPickupGameRemovePlayerList,
  getPickupGamePairPlayers,
  putPickupGameCreatePartner,
  deletePickupGameCreatePartner,
  pickupGameCancelRecurringGame,
  pickupGamePauseRecurringGame,
} from '@apis/Services/bracketApiService';
import {
  UpdateScoreForMatesApiParams,
  UpdateScoreFormatParams,
  CreateRecordGameApiParams,
  RecordGameSwapPlayerApiParams,
  RecordGameUpdateScoreFormatParams,
  RecordGameAddPlayerParams,
  RecordGameChangePlayerParams,
  RecordGameUpdateMatchScoreParams,
  OptOutBodyTypes,
} from '@screens/BracketBuilder/BracketPools/types';
import { SubstituteMatchPlayerParams } from '@apis/Types';
import { RecordResultMatchListPropsTypes } from '../../types/common';
import { getPickleBallSearchPlayerList } from '@apis/Services/userProfileService';

export interface BracketInitialStateProps {
  loading: boolean;
  error: string | undefined | null;
  activeMatchPoolIndex: number;
  recordGameMatchList: RecordResultMatchListPropsTypes | null;
  showInviteAcceptModal: boolean;
  showGuestInviteModal?: boolean;
  inviteGameLinkInfo: {
    gameId: string;
    gameDayId: string;
    inviteBy: string;
    inviterName: string;
    isGameDayInvite: boolean;
    gameStartTime: string;
  } | null;
  inviteLinkIndicator: boolean;
}

const bracketInitialState: BracketInitialStateProps = {
  loading: false,
  error: null,
  activeMatchPoolIndex: 0,
  recordGameMatchList: null,
  showInviteAcceptModal: false,
  showGuestInviteModal: false,
  inviteGameLinkInfo: {
    gameDayId: '',
    gameId: '',
    inviteBy: '',
    inviterName: '',
    isGameDayInvite: true,
    gameStartTime: '',
  },
  inviteLinkIndicator: false,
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
      game_day_id: string;
      is_game_day_invite: boolean;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await updateGameRequest(
        options.game_id,
        options.status,
        options?.player_id,
        options?.game_day_id,
        options.is_game_day_invite,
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

export const postRecordGame = createAsyncThunk(
  `${SliceNames.bracketsSlice}/postRecordGame`,
  async (apiParams: CreateRecordGameApiParams, { rejectWithValue }) => {
    try {
      const response = await createRecordGame(apiParams);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CREATE_RECORD_GAME);
      return rejectWithValue(error);
    }
  },
);

export const createRecordResultMatch = createAsyncThunk(
  `${SliceNames.bracketsSlice}/createRecordResultMatch`,
  async (gameId: string, { rejectWithValue }) => {
    try {
      const response = await createRecordGameMatch(gameId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CREATE_RECORD_GAME_MATCH);
      return rejectWithValue(error);
    }
  },
);

export const deleteRecordResultMatch = createAsyncThunk(
  `${SliceNames.bracketsSlice}/deleteRecordResultMatch`,
  async (matchId: string, { rejectWithValue }) => {
    try {
      const response = await deleteRecordGameMatch(matchId);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_RECORD_GAME_MATCH);
      return rejectWithValue(error);
    }
  },
);

export const fetchRecordResultList = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchRecordResultList`,
  async (game_id: string, { rejectWithValue }) => {
    try {
      const response = await getRecordGameMatchList(game_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_RECORD_GAME_MATCH_LIST);
      return rejectWithValue(error);
    }
  },
);

export const cloneRecordResultMatch = createAsyncThunk(
  `${SliceNames.bracketsSlice}/cloneRecordResultMatch`,
  async (
    options: {
      lastMatchId: string;
      recordGameId: string;
      apiParams: {
        recording_game_uuid: string;
        team_one_player_one_uuid: string;
        team_one_player_two_uuid: string;
        team_two_player_one_uuid: string;
        team_two_player_two_uuid: string;
      } | null;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await postCloneRecordGameMatch(
        options.lastMatchId,
        options.recordGameId,
        options.apiParams,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CLONE_RECORD_GAME_RESULTS);
      return rejectWithValue(error);
    }
  },
);

export const swapRecordResultMatchPlayers = createAsyncThunk(
  `${SliceNames.bracketsSlice}/swapRecordResultMatchPlayers`,
  async (apiParams: RecordGameSwapPlayerApiParams, { rejectWithValue }) => {
    try {
      const response = await postRecordGameSwapPlayers(apiParams);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.SWAP_RECORD_GAME_PLAYERS);
      return rejectWithValue(error);
    }
  },
);

export const updateRecordResultMatchFormat = createAsyncThunk(
  `${SliceNames.bracketsSlice}/updateRecordResultMatchFormat`,
  async (apiParams: RecordGameUpdateScoreFormatParams, { rejectWithValue }) => {
    try {
      const response = await patchUpdateRecordGameScoreFormat(apiParams);
      return response;
    } catch (error) {
      sentryCaptureException(
        error,
        sentryEvents.UPDATE_RECORD_GAME_MATCH_SCORE_FORMAT,
      );
      return rejectWithValue(error);
    }
  },
);

export const changeRecordResultMatchPlayer = createAsyncThunk(
  `${SliceNames.bracketsSlice}/changeRecordResultMatchPlayer`,
  async (apiParams: RecordGameChangePlayerParams, { rejectWithValue }) => {
    try {
      const response = await postChangeRecordGamePlayer(apiParams);
      return response;
    } catch (error) {
      sentryCaptureException(
        error,
        sentryEvents.CHANGE_RECORD_GAME_MATCH_PLAYERS,
      );
      return rejectWithValue(error);
    }
  },
);

export const addRecordResultMatchPlayer = createAsyncThunk(
  `${SliceNames.bracketsSlice}/addRecordResultMatchPlayer`,
  async (apiParams: RecordGameAddPlayerParams, { rejectWithValue }) => {
    try {
      const response = await postAddRecordGamePlayer(apiParams);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.ADD_RECORD_GAME_MATCH_PLAYERS);
      return rejectWithValue(error);
    }
  },
);

export const completeRecordGameDay = createAsyncThunk(
  `${SliceNames.bracketsSlice}/completeRecordGameDay`,
  async (game_id: string, { rejectWithValue }) => {
    try {
      const response = await postCompleteRecordGameDay(game_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.COMPLETE_RECORD_GAME_DAY);
      return rejectWithValue(error);
    }
  },
);

export const updateRecordResultMatchScore = createAsyncThunk(
  `${SliceNames.bracketsSlice}/updateRecordResultMatchScore`,
  async (apiParams: RecordGameUpdateMatchScoreParams, { rejectWithValue }) => {
    try {
      const response = await postUpdateRecordGameMatchScore(apiParams);
      return response;
    } catch (error) {
      sentryCaptureException(
        error,
        sentryEvents.UPDATE_RECORD_GAME_MATCH_SCORE,
      );
      return rejectWithValue(error);
    }
  },
);

export const fetchPickleBallPlayers = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchPickleBallPlayers`,
  async (
    options: {
      currentPage: number;
      searchQuery?: string;
      params?: {
        lat?: number;
        long?: number;
        game_id?: number | string;
        game_day_id?: number | string;
      };
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await getPickleBallSearchPlayerList(
        options.searchQuery,
        options.currentPage,
        options.params,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.PICKLE_BALL_PLAYER_SEARCH);
      return rejectWithValue(error);
    }
  },
);
export const startAnotherKotcRound = createAsyncThunk(
  `${SliceNames.bracketsSlice}/startAnotherKotcRound`,
  async (game_day_id: string, { rejectWithValue }) => {
    try {
      const response = await startNextKotcRound(game_day_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.NEXT_KOTC_ROUND);
      return rejectWithValue(error);
    }
  },
);
export const deletePreviousKotcRound = createAsyncThunk(
  `${SliceNames.bracketsSlice}/deletePreviousKotcRound`,
  async (game_day_id: string, { rejectWithValue }) => {
    try {
      const response = await deleteLastKotcRound(game_day_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_LAST_KOTC_ROUND);
      return rejectWithValue(error);
    }
  },
);
export const getKotcDuprMatchList = createAsyncThunk(
  `${SliceNames.bracketsSlice}/deletePreviousKotcRound`,
  async (game_day_id: string, { rejectWithValue }) => {
    try {
      const response = await startKotcDuprMatch(game_day_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_KOTC_DUPR_MATCHES);
      return rejectWithValue(error);
    }
  },
);
export const postOptOutMatchBenchPlayer = createAsyncThunk(
  `${SliceNames.bracketsSlice}/postOptOutMatchBenchPlayer`,
  async (apiParams: OptOutBodyTypes, { rejectWithValue }) => {
    try {
      const response = await optOutMatchBenchPlayer(apiParams);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.GET_KOTC_DUPR_MATCHES);
      return rejectWithValue(error);
    }
  },
);
export const fetchPickupGamePlayerList = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchPickupGamePlayerList`,
  async (
    options: {
      game_day_id: string;
      status: string;
      page: number;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await getPickupGamePlayerList(
        options.game_day_id,
        options.status,
        options.page,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.PICKUP_GAME_PLAYERS);
      return rejectWithValue(error);
    }
  },
);
export const fetchPickupGamePlayerCount = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchPickupGamePlayerCount`,
  async (game_day_id: string, { rejectWithValue }) => {
    try {
      const response = await getPickupGamePlayerCount(game_day_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.PICKUP_GAME_PLAYER_COUNT);
      return rejectWithValue(error);
    }
  },
);

export const fetchPickupGameRemovePlayerList = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchPickupGameRemovePlayerList`,
  async (game_day_id: string, { rejectWithValue }) => {
    try {
      const response = await getPickupGameRemovePlayerList(game_day_id);
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.PICKUP_GAME_PLAYER_COUNT);
      return rejectWithValue(error);
    }
  },
);

export const fetchPickupGamePairPlayers = createAsyncThunk(
  `${SliceNames.bracketsSlice}/fetchPickupGamePairPlayers`,
  async (
    options: { game_day_id: string; page: number },
    { rejectWithValue },
  ) => {
    try {
      const response = await getPickupGamePairPlayers(
        options.game_day_id,
        options.page,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.PICKUP_GAME_PAIR_PLAYERS);
      return rejectWithValue(error);
    }
  },
);
export const putPickupGameCreatePartners = createAsyncThunk(
  `${SliceNames.bracketsSlice}/putPickupGameCreatePartners`,
  async (
    options: {
      game_day_id: string;
      player_one_id: string;
      player_two_id: string;
    },
    { rejectWithValue },
  ) => {
    try {
      const response = await putPickupGameCreatePartner(options);
      return response;
    } catch (error) {
      sentryCaptureException(
        error,
        sentryEvents.PUT_PICKUP_GAME_CREATE_PARTNERS,
      );
      return rejectWithValue(error);
    }
  },
);
export const deletePickupGamePartners = createAsyncThunk(
  `${SliceNames.bracketsSlice}/deletePickupGamePartners`,
  async (
    options: { game_day_id: string; player_id: string },
    { rejectWithValue },
  ) => {
    try {
      const response = await deletePickupGameCreatePartner(
        options.game_day_id,
        options.player_id,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.DELETE_PICKUP_GAME_PARTNERS);
      return rejectWithValue(error);
    }
  },
);
export const pauseRecurringPickupGame = createAsyncThunk(
  `${SliceNames.bracketsSlice}/pauseRecurringPickupGame`,
  async (
    options: { uuid: string; stop_recurring: boolean },
    { rejectWithValue },
  ) => {
    try {
      const response = await pickupGamePauseRecurringGame(
        options.uuid,
        options.stop_recurring,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.PAUSE_RECURRING_PICKUP_GAME);
      return rejectWithValue(error);
    }
  },
);
export const  cancelRecurringPickupGame  = createAsyncThunk(
  `${SliceNames.bracketsSlice}/ cancelRecurringPickupGame`,
  async (
    options: { pickupGameUuid: string; uuid: string; status: boolean },
    { rejectWithValue },
  ) => {
    try {
      const response = await pickupGameCancelRecurringGame(
        options.pickupGameUuid,
        options.uuid,
        options.status,
      );
      return response;
    } catch (error) {
      sentryCaptureException(error, sentryEvents.CANCEL_RECURRING_PICKUP_GAME);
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
    setShowInviteAcceptModal: (state, action) => {
      state.showInviteAcceptModal = action.payload;
    },
    setShowGuestInviteModal: (state, action) => {
      state.showGuestInviteModal = action.payload;
    },
    setInvitedGameInfo: (state, action) => {
      state.inviteGameLinkInfo = action.payload;
    },
    setShowInviteLinkIndicator: (state, action) => {
      state.inviteLinkIndicator = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchRecordResultList.pending, state => {
      state.loading = true;
    });
    builder.addCase(fetchRecordResultList.fulfilled, (state, action) => {
      let data = action.payload as RecordResultMatchListPropsTypes;
      state.loading = false;
      state.recordGameMatchList = data;
    });
    builder.addCase(fetchRecordResultList.rejected, state => {
      state.loading = false;
      state.recordGameMatchList = null;
    });
  },
});
export const {
  setActiveMatchPoolIndex,
  setShowInviteAcceptModal,
  setInvitedGameInfo,
  setShowGuestInviteModal,
  setShowInviteLinkIndicator,
} = bracketsSlice.actions;
export default bracketsSlice.reducer;
