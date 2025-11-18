import API_ENDPOINTS, { PICKUP_GAME_ENDPOINT } from '@apis/Config/apiEndpoints';
import {
  deleteData,
  getData,
  patchData,
  postData,
  putData,
} from '@apis/Config/commonRequests';
import {
  PickupGameInvitationParams,
  SubstituteMatchPlayerParams,
} from '@apis/Types';
import { CountInt, pickupGameViewType } from '@constants/common';
import { BracketBuilderEnum } from '@enums/ENUM';
import {
  CreatePoolGameDayDataTypes,
  OptOutBodyTypes,
  PoolSettingsData,
  UpdateScoreForMatesApiParams,
  UpdateScoreFormatParams,
  CreateRecordGameApiParams,
  RecordGameSwapPlayerApiParams,
  RecordGameUpdateScoreFormatParams,
  RecordGameChangePlayerParams,
  RecordGameAddPlayerParams,
  RecordGameUpdateMatchScoreParams,
  PickupGameCreatePartnerParams,
} from '@screens/BracketBuilder/BracketPools/types';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { OrganizeSettingData } from '@screens/BracketBuilder/types';

export const createNewPickupGame = async (param: NewPickupGameDetailsTypes) => {
  const response = await postData(API_ENDPOINTS.CREATE_PICKUP_GAMES, param);
  return response;
};

export const getScoreFormats = async () => {
  const response = await getData(API_ENDPOINTS.GET_SCORE_FORMATS_GAMES);
  return response;
};

export const getPickupGameFormat = async () => {
  const response = await getData(API_ENDPOINTS.GET_PICKUP_GAME_FORMAT_LIST);
  return response;
};

export const getPickupGameDetails = async (gameId: string) => {
  const response = await getData(
    API_ENDPOINTS.GET_PICKUP_GAME_DETAILS + gameId,
  );
  return response;
};

export const editPickupGameDetailsCall = async (
  params: NewPickupGameDetailsTypes,
  id: string,
) => {
  const response = await patchData(API_ENDPOINTS.EDIT_PICKUP_GAME + id, params);
  return response;
};

export const getMyPickupGameCall = async (
  page: number,
  gameListType: string,
  isHosted?: boolean,
) => {
  const response = await getData(
    !isHosted
      ? API_ENDPOINTS.GET_MY_PICKUP_GAMES +
          `page=${page}&limit=${CountInt.count10}&view=${
            gameListType === BracketBuilderEnum.ACTIVE
              ? pickupGameViewType.myGames
              : pickupGameViewType.myGamesPast
          }`
      : API_ENDPOINTS.GET_MY_PICKUP_GAMES +
          `page=${page}&limit=${CountInt.count10}&view=${
            gameListType === BracketBuilderEnum.ACTIVE
              ? pickupGameViewType.myGames
              : pickupGameViewType.myGamesPast
          }&only_hosted=${isHosted}`,
  );
  return response;
};

export const deletePickupGame = async (id: string) => {
  const response = await deleteData(API_ENDPOINTS.DELETE_PICKUP_GAMES + id);
  return response;
};

export const getPickupOptimalGroup = async (
  id: string,
  maxCourts: number,
  isScramble: boolean,
) => {
  const response = await getData(
    API_ENDPOINTS.GET_PICKUP_OPTIMAL_GROUP +
      id +
      `/optimal-group?max_courts=${maxCourts}&is_scramble=${isScramble}`,
  );
  return response;
};

export const createPoolGameDayCall = async (
  param: CreatePoolGameDayDataTypes,
) => {
  const response = await postData(API_ENDPOINTS.CREATE_POOL_GAME_DAY, param);
  return response;
};

export const getPoolGameDayCall = async (gameId: string) => {
  const response = await getData(API_ENDPOINTS.GET_POOL_GAME_DAY + gameId);
  return response;
};

export const optInGameDayCall = async (gameDayId: string, status: boolean) => {
  const response = await putData(
    API_ENDPOINTS.OPT_IN_GAME_DAY + gameDayId + `?status=${status}`,
  );
  return response;
};

export const optOutPlayerCall = async (params: OptOutBodyTypes) => {
  const response = await postData(API_ENDPOINTS.OPT_OUT_PLAYER, params);
  return response;
};

export const savePoolSettingCall = async (data: PoolSettingsData) => {
  const response = await patchData(API_ENDPOINTS.SAVE_POOL_SETTING, data);
};

export const pickupGameGameDayDetail = async (
  params: PickupGameInvitationParams,
) => {
  const url = `${PICKUP_GAME_ENDPOINT}/${API_ENDPOINTS.GAME_DAY}/${params?.gameId}/${params?.gameDayId}`;
  const response = await getData(url);
  return response;
};

export const createMatchesFromPools = async (
  params: string[],
  gameDayId: string,
) => {
  const response = await postData(
    API_ENDPOINTS.CREATE_MATCHES_FROM_POOLS + gameDayId,
    params,
  );
  return response;
};

export const getMatchesFromPools = async (poolId: string) => {
  const response = await getData(API_ENDPOINTS.GET_MATCHES_FROM_POOLS + poolId);
  return response;
};

export const updateScoreForMatches = async (
  params: UpdateScoreForMatesApiParams,
) => {
  const response = await patchData(
    API_ENDPOINTS.UPDATE_SCORE_FOR_MATCHES,
    params,
  );
  return response;
};

export const getPoolIdsFromGame = async (gameId: string) => {
  const response = await getData(API_ENDPOINTS.GET_POOL_ID_FROM_GAME + gameId);
  return response;
};

export const startOverMatches = async (
  gameDayId: string,
  params: Array<string>,
) => {
  const response = await postData(
    API_ENDPOINTS.START_OVER_MATCHES + `/${gameDayId}`,
    params,
  );
  return response;
};

export const updateMatchesScoreFormatApi = async (
  params: UpdateScoreFormatParams,
) => {
  const response = await patchData(API_ENDPOINTS.UPDATE_SCORE_FORMAT, params);
  return response;
};

export const joinGameViaLink = async (
  gameId: string,
  gameDayId: string,
  invitedBy: string,
) => {
  const response = await putData(
    API_ENDPOINTS.JOIN_GAME_VIA_LINK +
      `game_id=${gameId}` +
      `&game_day_id=${gameDayId}` +
      `&invited_by=${invitedBy}`,
  );
  return response;
};
export const substituteMatchPlayer = async (
  apiParams: SubstituteMatchPlayerParams,
) => {
  const response = await patchData(API_ENDPOINTS.SUBSTITUTE_PLAYER, apiParams);
  return response;
};

export const cancelMatchAPI = async (uuid: string) => {
  const body = {
    uuid: uuid,
  };
  const response = await patchData(`${API_ENDPOINTS.CANCEL_MATCH}`, body);

  return response;
};
export const uncancelMatchAPI = async (uuid: string) => {
  const body = {
    uuid: uuid,
  };
  const response = await patchData(`${API_ENDPOINTS.UN_CANCEL_MATCH}`, body);
  return response;
};

export const duplicatePickupGame = async (id: string) => {
  const response = await postData(API_ENDPOINTS.DUPLICATE_PICKUP_GAMES + id);
  return response;
};

export const updateGameDayStatus = async (
  game_day_id: string,
  status: string,
  player_id: string,
) => {
  let data = {
    player_id: player_id,
  };
  const response = await putData(
    `${API_ENDPOINTS.UPDATE_GAME_DAY_STATUS}${game_day_id}/status/${status}`,
    data,
  );
  return response;
};

export const updateGameRequest = async (
  game_id: string,
  status: string,
  player_id: string,
  game_day_id: string,
  is_game_day_invite: boolean,
) => {
  let data = {
    player_id: player_id,
    game_day_id: game_day_id,
    is_game_day_invite: is_game_day_invite,
  };
  const response = await postData(
    `${API_ENDPOINTS.UPDATE_GAME_REQUEST}${game_id}/status/${status}`,
    data,
  );
  return response;
};

export const getFinalStandings = async (game_day_id: string) => {
  const response = await getData(
    API_ENDPOINTS.GET_FINAL_STANDING + game_day_id,
  );
  return response;
};
export const createRecordGame = async (
  recordGameParams: CreateRecordGameApiParams,
) => {
  const response = await postData(
    API_ENDPOINTS.CREATE_RECORD_GAMES,
    recordGameParams,
  );
  return response;
};
export const createRecordGameMatch = async (gameId: string) => {
  const response = await postData(
    `${API_ENDPOINTS.CREATE_RECORD_GAME_MATCH}/${gameId}/create-match`,
    {},
  );
  return response;
};
export const deleteRecordGameMatch = async (matchId: string) => {
  const response = await deleteData(
    `${API_ENDPOINTS.DELETE_RECORD_MATCH}/${matchId}`,
    {},
  );
  return response;
};
export const getRecordGameMatchList = async (gameId: string) => {
  const response = await getData(
    `${API_ENDPOINTS.RECORD_GAME_MATCH_LIST}/${gameId}/matches`,
    {},
  );
  return response;
};
export const postCloneRecordGameMatch = async (
  lastMatchId: string,
  recordGameUuid: string,
  apiParams?: {
    recording_game_uuid: string;
    team_one_player_one_uuid: string;
    team_one_player_two_uuid: string;
    team_two_player_one_uuid: string;
    team_two_player_two_uuid: string;
  } | null,
) => {
  const response = await postData(
    `${API_ENDPOINTS.CLONE_RECORD_GAME_MATCH}/${lastMatchId}/clone`,
    apiParams
      ? apiParams
      : {
          recording_game_uuid: recordGameUuid,
        },
  );
  return response;
};
export const postRecordGameSwapPlayers = async (
  apiParams: RecordGameSwapPlayerApiParams,
) => {
  const response = await postData(
    API_ENDPOINTS.RECORD_GAME_SWAP_PLAYER,
    apiParams,
  );
  return response;
};
export const patchUpdateRecordGameScoreFormat = async (
  apiParams: RecordGameUpdateScoreFormatParams,
) => {
  const response = await patchData(
    API_ENDPOINTS.RECORD_GAME_UPDATE_SCORE_FORMAT,
    apiParams,
  );
  return response;
};
export const postChangeRecordGamePlayer = async (
  apiParams: RecordGameChangePlayerParams,
) => {
  const response = await postData(
    API_ENDPOINTS.RECORD_GAMES_CHANGE_PLAYER,
    apiParams,
  );
  return response;
};
export const postAddRecordGamePlayer = async (
  apiParams: RecordGameAddPlayerParams,
) => {
  const response = await postData(
    API_ENDPOINTS.RECORD_GAME_ADD_PLAYERS,
    apiParams,
  );
  return response;
};
export const postCompleteRecordGameDay = async (game_id: string) => {
  const response = await postData(
    `${API_ENDPOINTS.COMPLETE_RECORD_GAME_DAY}/${game_id}`,
    {},
  );
  return response;
};
export const postUpdateRecordGameMatchScore = async (
  apiParams: RecordGameUpdateMatchScoreParams,
) => {
  const response = await postData(
    API_ENDPOINTS.UPDATE_RECORD_GAME_MATCH_SCORE,
    apiParams,
  );
};

export const getPendingResultApi = async () => {
  const url = `${API_ENDPOINTS.GET_PENDING_RESULTS}`;
  const response = await getData(url);
  return response;
};

export const pendingResultStatusApi = async (resultId, data) => {
  const url = `${API_ENDPOINTS.PENDING_RESULTS_CONFIRM_STATUS}/${resultId}/confirmation-status`;
  const response = await patchData(url, data);
  return response;
};
export const startKotcDuprMatch = async (game_day_id: string) => {
  const url = `${API_ENDPOINTS.START_KOTC_DUPR_MATCHES}${game_day_id}`;
  const response = await getData(url);
  return response;
};
export const startNextKotcRound = async (game_id: string) => {
  const response = await postData(
    `${API_ENDPOINTS.NEXT_KOTC_ROUND}/${game_id}`,
    {},
  );
  return response;
};
export const deleteLastKotcRound = async (game_id: string) => {
  const response = await deleteData(
    `${API_ENDPOINTS.LAST_KOTC_DELETE}/${game_id}`,
    {},
  );
  return response;
};

export const optOutMatchBenchPlayer = async (apiParams: OptOutBodyTypes) => {
  const response = await postData(API_ENDPOINTS.OPT_OUT_FROM_MATCH, apiParams);
  return response;
};

export const getRecentLocationCall = async () => {
  const response = await getData(API_ENDPOINTS.GET_RECENT_LOCATION);
  return response;
};

export const organizeSettingApi = async (
  id: string,
  apiParams: OrganizeSettingData,
) => {
  const response = await patchData(
    API_ENDPOINTS.CREATE_ORGANIZE_SETTING + id,
    apiParams,
  );
  return response;
};

export const getPickupGamePlayerList = async (
  game_day_id: string,
  status: string,
  page: number,
) => {
  let url = `${game_day_id}&status=${status}&page=${page}&limit=100`;
  const response = await getData(API_ENDPOINTS.PICKUP_GAME_PLAYERS + url);
  return response;
};

export const getPickupGamePlayerCount = async (game_day_id: string) => {
  const response = await getData(
    API_ENDPOINTS.PICKUP_GAME_PLAYER_COUNT + game_day_id,
  );
  return response;
};

export const getPickupGameRemovePlayerList = async (game_day_id: string) => {
  const response = await getData(
    API_ENDPOINTS.PICKUP_GAME_REMOVE_PLAYER_LIST + game_day_id,
  );
  return response;
};
export const getPickupGamePairPlayers = async (
  game_day_id: string,
  page: number,
) => {
  let apiString = `${API_ENDPOINTS.PICKUP_GAME_PAIR_PLAYERS}?game_day_id=${game_day_id}&page=${page}&limit=100`;
  const response = await getData(apiString);
  return response;
};

export const putPickupGameCreatePartner = async (
  apiParams: PickupGameCreatePartnerParams,
) => {
  const response = await putData(
    API_ENDPOINTS.PICKUP_GAME_PAIR_PLAYERS,
    apiParams,
  );
  return response;
};

export const deletePickupGameCreatePartner = async (
  game_day_id: string,
  player_id: string,
) => {
  const apiParams = {
    game_day_id: game_day_id,
    player_id: player_id,
  };
  const response = await deleteData(
    API_ENDPOINTS.PICKUP_GAME_PAIR_PLAYERS,
    {},
    apiParams,
  );
  return response;
};
export const pickupGamePauseRecurringGame = async (
  uuid: string,
  stop_recurring: boolean,
) => {
  const apiParams = {
    uuid: uuid,
    stop_recurring: stop_recurring,
  };
  const response = await patchData(
    API_ENDPOINTS.PICKUP_GAME_PAUSE_RECURRING + uuid,
    apiParams,
  );
  return response;
};
export const pickupGameCancelRecurringGame = async (
  pickupGameUuid: string,
  uuid: string,
  status: boolean,
) => {
  const apiParams = {
    uuid: uuid,
    pickup_game_uuid: pickupGameUuid,
    status: status,
  };
  const response = await patchData(
    API_ENDPOINTS.PICKUP_GAME_CANCEL_RECURRING,
    apiParams,
  );
  return response;
};