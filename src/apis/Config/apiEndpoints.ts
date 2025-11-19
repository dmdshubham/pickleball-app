export const FEEDS_ENDPOINT = 'v1/feeds';
export const LOCATION_ENDPOINT = 'v1/locations';
export const GAME_ENDPOINT = 'v1/games';
export const GROUP_ENDPOINT = 'v1/groups';
export const USER_ENDPOINT = 'v1/users';
export const DATA_ENDPOINT = '/v1/data';
export const PICKUP_GAME_ENDPOINT = 'v1/pickup-games';
export const USER_FEEDS_ENDPOINT = 'v1/users/feeds';
export const USERS_FRIENDS_ENDPOINT = 'v1/users/friends';

import {
  EventsTourneyEndpointParams,
  GroupFriendParams,
  InvitedListParams,
  ScheduleListParams,
} from '@apis/Types';
import { CountInt } from '@constants/common';

const API_ENDPOINTS = {
  LOGIN: 'v1/users/sso/login',
  AUTH: 'v1/users/sso/auth',
  EMAIL_LOOK_UP: 'v1/users/sso/user-email-lookup/',
  LOGOUT: 'v1/users/sso/logout',
  SIGNUP: 'v1/users/sso/register',
  UPLOAD_PROFILE_IMAGE: 'v1/users/upload-profile-image',
  FAVORITE_LOCATIONS: 'v1/users/favorite-locations',
  COURT_LOCATION_SEARCH: `${LOCATION_ENDPOINT}/search`,
  GAME_INFO: 'v1/users/game-info',
  USERS: 'v1/users/',
  GOOGLE_API: 'https://maps.googleapis.com/maps/api/geocode/json?latlng',
  POST_RATINGS: 'v1/users/ratings',
  AVAILABILITY: 'v1/users/availability',
  HOME_FEED_NEWS: 'v1/admin/home_pages/1',
  HOME_FEED_NEWS_ARTICLES: 'v1/data/news',
  HOME_FEED_DEALS: `${USER_FEEDS_ENDPOINT}/data/pbgo_deals`,
  CHANGE_PASSWORD: 'v1/users/change-password',
  EMAIL_VERIFICATION: 'v1/users/sso/validate-email/',
  GET_ADVERTISE: `${FEEDS_ENDPOINT}/ad/adserve/`,
  GET_ZONE: `${FEEDS_ENDPOINT}/ad/zones`,
  GET_AMENITIES: `${LOCATION_ENDPOINT}/all-amenities`,
  COURT_INFO: `${LOCATION_ENDPOINT}/combined-court-info`,
  ADD_COURT: `${LOCATION_ENDPOINT}/createLocation`,
  UPLOAD_COURT_IMAGE: `${LOCATION_ENDPOINT}/upload-location-image`,
  SET_STATUS: 'v1/users/status',
  GET_USER_PADDLES: 'v1/paddles',
  GET_RECENT_PADDLE: 'v1/recent-paddle',
  NEAR_BY_TOURNAMENTS: `${FEEDS_ENDPOINT}/tournaments`,
  RECENT_COURTS: 'v1/users/Recent-location',
  COMBINED_COURTS: 'v1/users/combined-courts',
  DELETE_ACCOUNT: 'v1/users/delete-account',
  FORGOT_PASSWORD: 'v1/users/sso/request-forgot-password',
  SSO_FORGOT_PASSWORD: 'v1/users/sso/forgot-password',
  UPCOMING_GAME: `${GAME_ENDPOINT}/upcoming`,
  JOIN_COURT: `${LOCATION_ENDPOINT}/join-court`,
  HOME_FEED_STATS: 'v1/users/homefeed/stats',
  NEAR_BY_GAME: 'v1/pickup-games/nearby',
  GET_LOOKING_TO_PLAY: `${USER_ENDPOINT}/looking-to-play`,
  GET_COUNTRY: `${LOCATION_ENDPOINT}/countries`,
  GET_STATES: `${LOCATION_ENDPOINT}/states`,
  GET_ALL_COURT_SURFACE: `${LOCATION_ENDPOINT}/all-surface-features`,
  GET_ALL_COURT_TYPE: `${LOCATION_ENDPOINT}/court-types`,
  FRIENDS: `${USERS_FRIENDS_ENDPOINT}`,
  PENDING_INVITES: `${USERS_FRIENDS_ENDPOINT}/pending-invites`,
  PENDING_REQUEST: `${USERS_FRIENDS_ENDPOINT}/pending-request`,
  REMOVE_FRIEND: `${USERS_FRIENDS_ENDPOINT}/respond-request`,
  RESEND_INVITE: `${USERS_FRIENDS_ENDPOINT}/resend-invite`,
  LOOKUP_RATINGS: '/v1/data/lookup/ratings',
  LOOKUP_TIMEZONES: '/v1/data/lookup/timezones',
  CONTACT_SUPPORT: '/v1/users/support',
  GHOST_MODE_FRIEND_REQUEST: '/v1/users/friend-request-token',
  GET_FRIEND_NAME: `${USERS_FRIENDS_ENDPOINT}/names`,
  CONNECT_BY_FRIEND_REQUEST: '/v1/users/join-friend-by-token/',
  MANUAL_INVITE: `${USERS_FRIENDS_ENDPOINT}/invite`,
  MANUAL_FRIEND_INVITE_LINK: `${USERS_FRIENDS_ENDPOINT}/invite-link`,
  TINY_URL: 'v1/tiny-url',
  INVITE_MANUAL_GUEST: '/v1/users/sso/guest', // Register Guest
  INVITE_MANUAL_GUEST_LOGIN: '/v1/users/sso/auth-guest', // Login Guest

  // Game Endpoints :
  GAME_FORMATS: `${GAME_ENDPOINT}/dictionary`,
  JOIN_GAME: `${GAME_ENDPOINT}/join`,
  CREATE_NEW_GAME: GAME_ENDPOINT,
  GAME_SETTING: `${GAME_ENDPOINT}/settings`,
  CALENDAR_EVENTS: `${GAME_ENDPOINT}/calendar?`,
  GET_GAME_DETAIL: GAME_ENDPOINT,
  EDIT_GAME: GAME_ENDPOINT,
  GAME_REQUEST: `${GAME_ENDPOINT}/game-requests`,
  GAME_REQUEST_ACCEPT: 'requests/accepted',
  GAME_REQUEST_REJECT: 'requests/deleted',
  REMOVE_GAME_PLAYER: '/player/', //  games/{game id}/player/{user-uuid}
  PICKUP_GAME_REQUEST_ACCEPT: 'invitation/accepted',
  PICKUP_GAME_REQUEST_REJECT: 'invitation/deleted',
  HOSTED_GAME_REQUEST: 'v1/pickup-games/hosted',
  REPLACE_GAME_INVITE: 'v1/pickup-games/invitation/transfer',

  // Group Endpoints :
  UPLOAD_GROUP_IMAGE: `${GROUP_ENDPOINT}/upload-image`,
  CREATE_NEW_GROUP: `${GROUP_ENDPOINT}/`,
  JOIN_GROUP: `${GROUP_ENDPOINT}/join`,
  DISCOVER_CHAT: `${GROUP_ENDPOINT}/discover`,
  GAME_MATCHES: `${GROUP_ENDPOINT}/gamesMatches`,

  // Phone Verification :
  COUNTRY_CODES: `${DATA_ENDPOINT}/lookup/countries`,
  SEND_OTP: `${USER_ENDPOINT}/send-verification-code`,
  CONFRIM_OTP: `${USER_ENDPOINT}/check-verification-code`,

  //Friends and Followers
  UPLOAD_CONTACTS: 'v1/users/contacts',
  SUGGESTED_FOLLOWS: 'v1/users/contacts/suggest-follows',
  FOLLOW_USER: 'v1/users/follow',
  UNFOLLOW_USER: 'v1/users/unfollow',
  GET_USER_PROFILE: 'v1/users/profile/',
  GET_USER_PROFILE_PADDLE: 'v1/users/profile/paddle/',
  GET_BLOCK_LIST: 'v1/users/block',
  UNBLOCK_USER: 'v1/users/unblock/',
  GET_FOLLOWING_LIST: 'v1/users/following/',
  GET_FOLLOWER_LIST: 'v1/users/followers/',
  GET_SEARCH_LIST: 'v1/users/search',
  GET_FRIENDS_PLAYING: `${USER_ENDPOINT}/friends/playing-status`,
  FRIENDS_COUNT: 'v1/users/friends/count',

  //Bracket Endpoints
  CREATE_PICKUP_GAMES: 'v1/pickup-games',
  GET_SCORE_FORMATS_GAMES: 'v1/pickup-games/score-format-list',
  GET_PICKUP_GAME_FORMAT_LIST: 'v1/pickup-games/formats',
  GET_PICKUP_GAME_DETAILS: 'v1/pickup-games/getgamedetails/',
  REPORT_USER: '/v1/users/report-account',
  EDIT_PICKUP_GAME: 'v1/pickup-games/pickup_games/',
  GET_MY_PICKUP_GAMES: 'v1/pickup-games/mypickup-games?',
  DELETE_PICKUP_GAMES: 'v1/pickup-games/',
  GET_PICKUP_OPTIMAL_GROUP: 'v1/pickup-games/pool/',
  CREATE_POOL_GAME_DAY: 'v1/pickup-games/pool/game-day',
  GET_POOL_GAME_DAY: 'v1/pickup-games/pool/game-day/',
  OPT_IN_GAME_DAY: 'v1/pickup-games/game-day/opt-in/',
  OPT_OUT_PLAYER: 'v1/pickup-games/pool/remove-player',
  SAVE_POOL_SETTING: 'v1/pickup-games/pool/pool-group-setting',
  CANCEL_MATCH: `${PICKUP_GAME_ENDPOINT}/matches/cancel-match`,
  UN_CANCEL_MATCH: `${PICKUP_GAME_ENDPOINT}/matches/un-cancel-match`,
  START_OVER_MATCHES: `${PICKUP_GAME_ENDPOINT}/matches/start-over`,
  UPDATE_SCORE_FORMAT: `${PICKUP_GAME_ENDPOINT}/matches/update-score-format`,
  JOIN_GAME_VIA_LINK: `${PICKUP_GAME_ENDPOINT}/join?`,
  CREATE_MATCHES_FROM_POOLS: `${PICKUP_GAME_ENDPOINT}/matches/`,
  UPDATE_SCORE_FOR_MATCHES: `${PICKUP_GAME_ENDPOINT}/matches/update-match`,
  GET_MATCHES_FROM_POOLS: `${PICKUP_GAME_ENDPOINT}/matches/get-matches?pool_id=`,
  GET_POOL_ID_FROM_GAME: `${PICKUP_GAME_ENDPOINT}/matches/pools/`,
  SUBSTITUTE_PLAYER: `${PICKUP_GAME_ENDPOINT}/matches/substitute-player`,
  DUPLICATE_PICKUP_GAMES: 'v1/pickup-games/duplicate/',
  JOIN_PICKUP_GAMES_QR: 'v1/pickup-games/join-friend',
  UPDATE_GAME_DAY_STATUS: '/v1/pickup-games/invitation/game_day/',
  UPDATE_GAME_REQUEST: '/v1/pickup-games/invitation/game/',
  GET_FINAL_STANDING: `${PICKUP_GAME_ENDPOINT}/standings/final?game_day_id=`,
  CREATE_RECORD_GAMES: `/${PICKUP_GAME_ENDPOINT}/recording-games`,
  CREATE_RECORD_GAME_MATCH: `/${PICKUP_GAME_ENDPOINT}/recording-games`,
  DELETE_RECORD_MATCH: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match`,
  RECORD_GAME_MATCH_LIST: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match`,
  RECORD_GAME_ADD_PLAYERS: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match/players`,
  RECORD_GAMES_CHANGE_PLAYER: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match/players/change`,
  RECORD_GAME_SWAP_PLAYER: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match/players/swap`,
  CLONE_RECORD_GAME_MATCH: `/${PICKUP_GAME_ENDPOINT}/recording-games/matches`,
  RECORD_GAME_UPDATE_SCORE_FORMAT: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match/score-format/update`,
  COMPLETE_RECORD_GAME_DAY: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match/completeGameDay`,
  UPDATE_RECORD_GAME_MATCH_SCORE: `/${PICKUP_GAME_ENDPOINT}/recording-games/recording-match/score/update`,
  GET_PENDING_RESULTS: `${PICKUP_GAME_ENDPOINT}/recording-games/pending-results`,
  PENDING_RESULTS_CONFIRM_STATUS: `${PICKUP_GAME_ENDPOINT}/recording-games/pending-results`,
  COURT_CHECK_IN_PLAYERS: '/v1/users/checkedin-details',
  START_KOTC_DUPR_MATCHES: `${PICKUP_GAME_ENDPOINT}/matches/get-matchesKOTC?gameday_id=`,
  NEXT_KOTC_ROUND: `${PICKUP_GAME_ENDPOINT}/matches/next-round-KOTC`,
  LAST_KOTC_DELETE: `${PICKUP_GAME_ENDPOINT}/matches/last-round-KOTC`,
  OPT_OUT_FROM_MATCH: `${PICKUP_GAME_ENDPOINT}/pool/opt-out-player`,
  GET_RECENT_LOCATION: `${PICKUP_GAME_ENDPOINT}/organised-pickup-locations`,
  CREATE_ORGANIZE_SETTING: `${PICKUP_GAME_ENDPOINT}/game-day/organized-fields/`,
  PICKUP_GAME_PLAYERS: `${PICKUP_GAME_ENDPOINT}/invitation/players?game_day_id=`,
  PICKUP_GAME_PLAYER_COUNT: `${PICKUP_GAME_ENDPOINT}/invitation/players/count?game_day_id=`,
  PICKUP_GAME_REMOVE_PLAYER_LIST: `${PICKUP_GAME_ENDPOINT}/teams/game-day/`,
  PICKUP_GAME_PAIR_PLAYERS: `${PICKUP_GAME_ENDPOINT}/pair/players`,
  PICKUP_GAME_CANCEL_RECURRING: `${PICKUP_GAME_ENDPOINT}/game-day/cancel`,
  PICKUP_GAME_PAUSE_RECURRING: `${PICKUP_GAME_ENDPOINT}/pickup_games/`,

  // invite
  USERS_GROUPS: `${USER_ENDPOINT}/groups`,
  GAME_INVITE_FRIENDS: 'invite-friends', // v1/games/<GAME_ID>/invite-friends
  GAME_INVITE_PLAYERS: 'invite-players', // v1/games/<GAME_ID>/invite-friends
  GAME_INVITE_GROUPS: `${GAME_ENDPOINT}/invite-groups`,
  PICKUP_GAME_INVITE_GROUPS: `${PICKUP_GAME_ENDPOINT}/invitation/invite-groups`,
  GAME_INVITATIONS: 'invitations',
  PICKUP_UPCOMING_GAME: `${PICKUP_GAME_ENDPOINT}/mypickup-games`,
  PICKUP_GAME_INVITES: `${PICKUP_GAME_ENDPOINT}/user/invited`,
  GAME_DAY: 'game-day',
  PICKUP_SEARCH_USER: '/v1/users/friends',
  PICKUP_SEARCH_PLAYERS: `${PICKUP_GAME_ENDPOINT}/search-user`,
  GET_LEADER_BOARD_DATA: `${PICKUP_GAME_ENDPOINT}/standings?game_day_id=`,
  GAME_COMPLETE: `${PICKUP_GAME_ENDPOINT}/matches/pickup_game_days/<game_day_id>/complete`,
  MY_GROUPS: '/v1/groups/user',
  USER_LOCATIONS: '/v1/locations/fetch-locations-csv',
  OWNED_COURT_COUNT: '/v1/locations/owned-courts/count',
  COURT_MEMBERS_LIST: '/v1/users/channel/members?',

  // notifications
  NOTIFICATION_PREFERENCE: '/v1/notifications/preferences',
  NOTIFICATIONS_LIST: '/v1/notifications',
  SAVE_NOTIFICATION: 'v1/notifications/save',
  READ_NOTIFICATION: 'v1/notifications/read',
  UNREAD_NOTIFICATION: 'v1/notifications/unread/count',

  //Tiers
  GET_TIERS: '/v1/tiers',
  INVITE_TIER1: '/v1/pickup-games/invitation/game/{{gameId}}/top-tier',
  FREQUENT_FRIEND: '/v1/pickup-games/frequently-played-with',
  TIERS_MANUAL_INVITE: '/v1/tiers/manual-invite',
};

export const getEventsTourneyEndpoint = ({
  module,
  lat,
  long,
  page = CountInt.count1,
  limit = CountInt.count10,
}: EventsTourneyEndpointParams) =>
  `v1/users/feeds/data/pbgo_events?event_type=${module}&latitude=${lat}&longitude=${long}&page=${page}&limit=${limit}`;

export const getGroupDetailsById = (groupId: string | number) => {
  return `${API_ENDPOINTS.CREATE_NEW_GROUP}${groupId}`;
};

export const addRemoveFriendIntoGroup = (params: GroupFriendParams) => {
  return `${API_ENDPOINTS.CREATE_NEW_GROUP}${params.groupId}/friend/${params.friend?.uuid}`;
};

export const getScheduleList = (params: ScheduleListParams) => {
  return `${PICKUP_GAME_ENDPOINT}/schedule?page=${params?.page}&limit=${params?.limit}&view=${params?.view}&date=${params?.date}`;
};

export const getInvitedList = ({
  id,
  page = CountInt.count1,
  limit = CountInt.count10,
  gameId = '',
}: InvitedListParams) =>
  `${API_ENDPOINTS.GET_TIERS}/${id}/game/${gameId}/members?page=${page}&limit=${limit}`;

export const getTierGroupList = ({
  id,
  page = CountInt.count1,
  limit = CountInt.count10,
  gameId = '',
}: InvitedListParams) =>
  `${API_ENDPOINTS.GET_TIERS}/${id}/game/${gameId}/groups?page=${page}&limit=${limit}`;

export default API_ENDPOINTS;
