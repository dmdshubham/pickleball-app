import { DATE_FORMATS } from '@constants/formats';
import { FriendsGameProps } from '@screens/ExplorerFeed/components/FriendsListPopup/types';
import { formatDate } from '@utils/commonUtils';
import { getGameType } from './gameModel';
import { UserDetailsProps } from "@components/ProfileRatingCard/types";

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
  friendsGameObj.favCourt = getGameLocation(apiFriendsGameObj?.game?.location_details ?? {});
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


export const changeFriendObj = (apiFriendObj: any) => {
    let playerObj: UserDetailsProps = {
        userId: "",
        ratings: '',
        profileImage: '',
        userName: '',
    }
    if(apiFriendObj){
        playerObj.userId = apiFriendObj.uuid;
        playerObj.ratings = '0.0';  // Rating to be decided
        playerObj.profileImage = apiFriendObj.profile_image;
        playerObj.userName = `${apiFriendObj.first_name} ${apiFriendObj.last_name}`;
    }
    return playerObj;
  }
