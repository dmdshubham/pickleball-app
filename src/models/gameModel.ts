import { ItemProps } from '@components/GameCard/types';
import { GameTypeToShow, Length, PlayerType } from '@constants/common';
import { DATE_FORMATS } from '@constants/formats';
import { ProfileInfoProps } from '../types/common';
import { foramtDateToTime, formatDate, insertDecimal } from '@utils/commonUtils';
import { Labels } from '@constants/labels';
import { t } from 'i18next';

export interface GameResultType {
  locations: GameLocationCollection[];
}

export interface GameLocationCollection {
  location: any;
  games: any;
}

export interface GameDetailResponse {
  id: number;
  is_admin: boolean;
  is_private: boolean;
  players_joined: ProfileInfoProps[];
  players_invited: ProfileInfoProps[];
  allow_invite_others?: boolean;
  allow_private_message_admin?: boolean;
  start_date: string;
  end_date: string;
  game_format_id: number;
  players_type_id: number;
  max_players: number;
  skill_min_level: number;
  skill_max_level: number;
  description: string;
  location_id: number;
  how_many_joined?: number,
  require_dupr_account: boolean;
  require_dupr_submit: boolean;
  location: {
    court_name?: string,
  }
  num_of_games?:number
}

export const validateNearByGameData = nearByGameRes => {
  let nearByGameResult = {};
  nearByGameResult.locations = nearByGameRes?.locations ?? [];
  nearByGameResult.total_game_count = nearByGameRes?.total_game_count ?? 0;
  return nearByGameResult;
};

export const changeApiGameObj = (apiGameObj: any) => {
  let gameObj: ItemProps = {
    type: '',
    gameFormat: '',
    date: '',
    levelRange: '',
    time: '',
    address: '',
    players: '',
    joinedPlayers: 0,
    is_joined: false,
    is_private: false,
    is_favorite: false,
    id: 0,
    channel_url: '',
    joining_code: '',
    num_of_games:''
  };

  const gameType = getGameType(apiGameObj.game_format_id);
  gameObj.type = getGameFullFormat(apiGameObj.game_format_id, apiGameObj.players_type_id);
  gameObj.gameFormat = gameType;
  gameObj.date = getGameDate(apiGameObj.start_date);
  gameObj.levelRange = getLevelRange(
    apiGameObj.skill_min_level,
    apiGameObj.skill_max_level,
  );
  gameObj.time = getGameTiming(apiGameObj.start_date, apiGameObj.num_of_games);
  gameObj.address = getGameLocation(
    apiGameObj?.location ?? apiGameObj?.location_details,
  );
  gameObj.players = getMaxPlayer(
    apiGameObj.max_players,
  );
  gameObj.joinedPlayers = apiGameObj.how_many_joined;
  gameObj.joining_code = apiGameObj.joining_code;
  gameObj.is_joined = apiGameObj.is_joined;
  gameObj.is_private = apiGameObj.is_private;
  gameObj.players_profile_pic = apiGameObj.players_profile_pic ?? [];
  gameObj.id = apiGameObj.id;
  gameObj.channel_url = apiGameObj.channel_url;
  gameObj.num_of_games=apiGameObj.num_of_games;
  // gameObj.is_favorite = apiGameObj.is_favorite  // TODO: API key required.
  return gameObj;
};

export const changeGameDetailObj = (apiGameDetailObj: any) => {
  let gameDetailObj: GameDetailResponse = {
    id: 0,
    is_admin: false,
    is_private: false,
    players_invited: [],
    players_joined: [],
    allow_invite_others: false,
    allow_private_message_admin: false,
    start_date: '',
    end_date: '',
    game_format_id: 0,
    players_type_id: 0,
    max_players: 0,
    skill_min_level: 0,
    skill_max_level: 0,
    description: '',
    location_id: 0,
    how_many_joined: 0,
    location: {
      court_name: ''
    },
    require_dupr_account: false,
    require_dupr_submit: false,
    num_of_games:0
  };
  if (apiGameDetailObj) {
    gameDetailObj.id = apiGameDetailObj.id;
    gameDetailObj.is_admin = apiGameDetailObj.is_admin;
    gameDetailObj.is_private = apiGameDetailObj.is_private;
    gameDetailObj.players_invited = apiGameDetailObj.players_invited;
    gameDetailObj.players_joined = apiGameDetailObj.players_joined;
    gameDetailObj.allow_invite_others = apiGameDetailObj.allow_invite_others;
    gameDetailObj.allow_private_message_admin =
      apiGameDetailObj.allow_private_message_admin;
    gameDetailObj.start_date = apiGameDetailObj.start_date;
    gameDetailObj.end_date = apiGameDetailObj.end_date;
    gameDetailObj.game_format_id = apiGameDetailObj.game_format_id;
    gameDetailObj.players_type_id = apiGameDetailObj.players_type_id;
    gameDetailObj.max_players = apiGameDetailObj.max_players;
    gameDetailObj.skill_min_level = apiGameDetailObj.skill_min_level;
    gameDetailObj.skill_max_level = apiGameDetailObj.skill_max_level;
    gameDetailObj.description = apiGameDetailObj.description;
    gameDetailObj.location_id = apiGameDetailObj.location_id;
    gameDetailObj.how_many_joined = apiGameDetailObj.how_many_joined;
    gameDetailObj.location.court_name = apiGameDetailObj.location.court_name;
    gameDetailObj.require_dupr_account = apiGameDetailObj.require_dupr_account;
    gameDetailObj.require_dupr_submit = apiGameDetailObj.require_dupr_submit;
    gameDetailObj.num_of_games=apiGameDetailObj.num_of_games;
  }
  return gameDetailObj;
};

export const getGameType = (game_format_id: number) => {
  switch (game_format_id) {
    case 1:
      return GameTypeToShow.SINGLES;
    case 2: // New games type
      return GameTypeToShow.SKINNY_SINGLES;
    case 3:
      return GameTypeToShow.DOUBLES;
    case 4:
      return GameTypeToShow.PRACTICE;
    case 5:
      return GameTypeToShow.DRILLS;
    default:
      return GameTypeToShow.SINGLES;
  }
};

export const getPlayerType = (players_type_id: number) => {
  switch (players_type_id) {
    case 1:
      return PlayerType.MENS;
    case 2: 
      return PlayerType.WOMENS;
    case 3:
      return PlayerType.MIXED;
    case 4:
      return PlayerType.COED;
    default:
      return PlayerType.MENS;
  }
};

export const getLevelRange = (skill_min_level: number, skill_max_level: number) =>{
  if(skill_min_level === Length.length0 && skill_max_level === Length.length0) {
    return '';
  }
  return `${insertDecimal(skill_min_level)}-${insertDecimal(skill_max_level)}`;
};

const getGameDate = (start_date: string) =>
  formatDate(start_date, DATE_FORMATS.dddDDMMMM);

const getGameTiming = (start_date: string, numberOfGames: string) => {
  const startTime = foramtDateToTime(start_date);
  return `${startTime} | ${numberOfGames} ${t('Labels.exploreScreen.Games')}`;
};

const getGameLocation = location => {
  return location?.court_name ?? '';
};

export const getMaxPlayer = (max_players: number) => {
  const maxPlayer = max_players === Length.length0
  ? Labels.calendarFeed.noLimit
  : `${max_players} players`;
  return maxPlayer
};

export const getGameFullFormat = (game_format_id: number, players_type_id: number) => {
  const gameType = getGameType(game_format_id);
  const playerType = getPlayerType(players_type_id);
  return `${playerType} ${gameType}`;
}
