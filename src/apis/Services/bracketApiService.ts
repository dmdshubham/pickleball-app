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
} from '@screens/BracketBuilder/BracketPools/types';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';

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
) => {
  const response = await getData(
    API_ENDPOINTS.GET_MY_PICKUP_GAMES +
      `page=${page}&limit=${CountInt.count10}&view=${
        gameListType === BracketBuilderEnum.ACTIVE
          ? pickupGameViewType.myGames
          : pickupGameViewType.myGamesPast
      }`,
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
) => {
  let data = {
    player_id: player_id,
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
