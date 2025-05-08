import { DATE_FORMATS } from '@constants/formats';
import { FriendsGameProps } from '@screens/ExplorerFeed/components/FriendsListPopup/types';
import {
  fixUserDuprRating,
  formatDate,
  getStatusNameById,
} from '@utils/commonUtils';
import { getGameType } from './gameModel';
import { UserDetailsProps } from '@components/ProfileStatusCard/types';

export interface GameResultType {
  locations: GameLocationCollection[];
}

export interface GameLocationCollection {
  location: any;
  games: any;
}

export interface FriendsGameResType {
  total_count?: number;
  total_pages?: number;
  data?: any;
}

export const validateFriendsGameData = (friendsGameRes: any) => {
  let friendsGameResult: FriendsGameResType = {};
  if (friendsGameRes) {
    friendsGameResult.total_count = friendsGameRes?.total_count ?? 0;
    friendsGameResult.total_pages = friendsGameRes?.total_pages ?? 0;
    friendsGameResult.data = friendsGameRes?.data ?? [];
  }
  return friendsGameResult;
};

export const changeApiFriendsGameObj = (apiFriendsGameObj: any) => {
  let friendsGameObj: FriendsGameProps = {
    name: '',
    gameType: '',
    day: '',
    time: '',
    rating: '',
    favCourt: '',
    profile_image: '',
    channel_url: '',
    uuid: '',
  };

  friendsGameObj.name = apiFriendsGameObj?.friends[0]?.first_name ?? '';
  friendsGameObj.gameType = getGameType(apiFriendsGameObj?.game.game_format_id);
  friendsGameObj.day = getGameDate(apiFriendsGameObj?.game?.start_date);
  friendsGameObj.time = getGameTime(apiFriendsGameObj?.game?.start_date);
  friendsGameObj.rating = '0.0'; // TODO : Rating need to be discussed.
  friendsGameObj.favCourt = getGameLocation(
    apiFriendsGameObj?.game?.location_details ?? {},
  );
  //   friendsGameObj.is_private = apiFriendsGameObj.is_private;
  friendsGameObj.profile_image =
    apiFriendsGameObj?.friends[0]?.profile_image ?? '';
  friendsGameObj.channel_url = apiFriendsGameObj?.game?.channel_url;
  friendsGameObj.uuid = apiFriendsGameObj?.friends[0]?.uuid ?? '';
  // friendsGameObj.is_favorite = apiFriendsGameObj.is_favorite  // TODO: API key required.
  return friendsGameObj;
};

const getGameDate = (start_date: string) =>
  formatDate(start_date, DATE_FORMATS.DDMMM);

const getGameTime = (start_date: string) =>
  formatDate(start_date, DATE_FORMATS.hmma);

const getGameLocation = location => {
  return location?.court_name ?? '';
};

export const validateGameRequestData = (GameReqestRes: any) => {
  let gameRequestResult: FriendsGameResType = {};
  if (GameReqestRes) {
    gameRequestResult.total_count = GameReqestRes?.total_count ?? 0;
    gameRequestResult.total_pages = GameReqestRes?.total_pages ?? 0;
    gameRequestResult.data = GameReqestRes?.data ?? [];
  }
  return gameRequestResult;
};

export const changeFriendObj = (
  apiFriendObj: any,
  userStatus?: string,
  isFromFriendsFeed?: boolean,
) => {
  let playerObj: UserDetailsProps = {
    userId: '',
    profile_image: '',
    name: '',
    status: '',
    location_count: 0,
    locations: [],
    address: '',
    dupr_singles: '',
    dupr_doubles: '',
    dupr_skinny_singles: '',
    gender: '',
    is_friend: false,
  };

  if (apiFriendObj) {
    playerObj.name = `${apiFriendObj.first_name} ${apiFriendObj.last_name}`;
    playerObj.userId = apiFriendObj.uuid;
    playerObj.status = userStatus
      ? userStatus
      : getStatusNameById(apiFriendObj.playing_status);
    playerObj.profile_image = isFromFriendsFeed
      ? apiFriendObj.profile_image
      : apiFriendObj.profile_picture_url;
    playerObj.location_count = apiFriendObj.location_count ?? 0;
    playerObj.locations = apiFriendObj.location_details;
    playerObj.dupr_singles = fixUserDuprRating(apiFriendObj.dupr_singles);
    playerObj.dupr_doubles = fixUserDuprRating(apiFriendObj.dupr_doubles);
    playerObj.ratingDoubles = fixUserDuprRating(apiFriendObj.rating_doubles);
    playerObj.ratingSingles = fixUserDuprRating(apiFriendObj.rating_singles);
    playerObj.ratingSkinnySingles = fixUserDuprRating(
      apiFriendObj.rating_skinny_singles,
    );

    playerObj.dupr_skinny_singles = fixUserDuprRating(
      apiFriendObj.skinny_singles_rating,
    );
    playerObj.address = getUserAddress(apiFriendObj);
    playerObj.gender = apiFriendObj.gender;
    playerObj.is_friend = apiFriendObj.is_friend;
  }
  return playerObj;
};

const getUserAddress = (userDetails: any) => {
  let userFullAddress = '';
  if (userDetails.city) {
    userFullAddress += `${userDetails.city}, `;
  }
  if (userDetails.state_title) {
    userFullAddress += `${userDetails.state_title}, `;
  }
  if (userDetails.country_abbreviation) {
    userFullAddress += `${userDetails.country_abbreviation}`;
  }
  return userFullAddress;
};
