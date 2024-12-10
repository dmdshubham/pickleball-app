import { ItemProps } from '@components/GameCard/types';
import { GameType, Length } from '@constants/common';
import { DATE_FORMATS } from '@constants/formats';
import { ProfileInfoProps } from '../types/common';
import { formatDate, insertDecimal } from '@utils/commonUtils';
import { Labels } from '@constants/labels';

export interface GameResultType {
  locations: GameLocationCollection[];
}

export interface GameLocationCollection {
  location: any;
  games: any;
}

export interface GameDetailResponse {
  is_admin: boolean;
  players_joined: ProfileInfoProps[];
  players_invited: ProfileInfoProps[];
  allow_invite_others?: boolean;
  allow_private_message_admin?: boolean;
}

export const validateNearByGameData = nearByGameRes => {
  let nearByGameResult = {};
  nearByGameResult.locations = nearByGameRes?.locations ?? [];
  nearByGameResult.total_game_count = nearByGameRes?.total_game_count ?? 0;
  return nearByGameResult;
};

export const changeApiGameObj = (apiGameObj: any) => {
  let gameObj: ItemProps = {
    type: GameType.SINGLES,
    date: '',
    levelRange: '',
    time: '',
    address: '',
    players: '',
    is_joined: false,
    is_private: false,
    is_favorite: false,
    id: '',
    channel_url: '',
  };
  gameObj.type = getGameType(apiGameObj.game_format_id);
  gameObj.date = getGameDate(apiGameObj.start_date);
  gameObj.levelRange = getLevelRange(
    apiGameObj.skill_min_level,
    apiGameObj.skill_max_level,
  );
  gameObj.time = getGameTiming(apiGameObj.start_date, apiGameObj.end_date);
  gameObj.address = getGameLocation(
    apiGameObj?.location ?? apiGameObj?.location_details,
  );
  gameObj.players = getGamePlayerData(
    apiGameObj.how_many_joined,
    apiGameObj.max_players,
  );
  gameObj.joining_code = apiGameObj.joining_code;
  gameObj.is_joined = apiGameObj.is_joined;
  gameObj.is_private = apiGameObj.is_private;
  gameObj.players_profile_pic = apiGameObj.players_profile_pic ?? [];
  gameObj.id = apiGameObj.id;
  gameObj.channel_url = apiGameObj.channel_url;
  // gameObj.is_favorite = apiGameObj.is_favorite  // TODO: API key required.
  return gameObj;
};

export const changeGameDetailObj = (apiGameDetailObj: any) => {
  let gameDetailObj: GameDetailResponse = {
    is_admin: false,
    players_invited: [],
    players_joined: [],
    allow_invite_others: false,
    allow_private_message_admin: false,
  };
  if (apiGameDetailObj) {
    gameDetailObj.is_admin = apiGameDetailObj.is_admin;
    gameDetailObj.players_invited = apiGameDetailObj.players_invited;
    gameDetailObj.players_joined = apiGameDetailObj.players_joined;
    gameDetailObj.allow_invite_others = apiGameDetailObj.allow_invite_others;
    gameDetailObj.allow_private_message_admin =
      apiGameDetailObj.allow_private_message_admin;
  }
  return gameDetailObj;
};

export const getGameType = (game_format_id: number) => {
  switch (game_format_id) {
    case 1:
      return GameType.SINGLES;
    case 2: // New games type
      return GameType.SKINNY_SINGLES;
    case 3:
      return GameType.DOUBLES;
    case 4:
      return GameType.PRACTICE;
    case 5:
      return GameType.DRILLS;
    default:
      return GameType.SINGLES;
  }
};

const getLevelRange = (skill_min_level: number, skill_max_level: number) =>
  `${insertDecimal(skill_min_level)}-${insertDecimal(skill_max_level)}`;

const getGameDate = (start_date: string) =>
  formatDate(start_date, DATE_FORMATS.dddDDMMMM);

const getGameTiming = (start_date: string, end_date: string) => {
  const startTime = formatDate(start_date, DATE_FORMATS.hmma);
  const endTime = formatDate(end_date, DATE_FORMATS.hmma);
  return `${startTime} - ${endTime}`;
};

const getGameLocation = location => {
  return location?.court_name ?? '';
};

const getGamePlayerData = (joined_player: number, max_players: number) => {
  const maxPlayer = max_players === Length.length0
  ? Labels.calendarFeed.noLimit
  : `${max_players} players`;
  return `${joined_player ?? 0}/${maxPlayer}`;
};
