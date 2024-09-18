import { getAdvertise } from '@redux/reducers/getAdvertiseSlice';

export const FEEDS_ENDPOINT = 'v1/feeds/data';

const API_ENDPOINTS = {
  LOGIN: 'v1/users/sso/login',
  EMAIL_LOOK_UP: 'v1/users/sso/user-email-lookup/',
  LOGOUT: 'v1/users/sso/logout',
  SIGNUP: 'v1/users/sso/register',
  UPLOAD_PROFILE_IMAGE: 'v1/users/upload-profile-image',
  FAVORITE_LOCATIONS: 'v1/users/favorite-locations',
  COURT_LOCATION_SEARCH: 'v1/locations/search',
  GAME_INFO: 'v1/users/game-info',
  USERS: 'v1/users/',
  GOOGLE_API: 'https://maps.googleapis.com/maps/api/geocode/json?latlng',
  POST_RATINGS: 'v1/users/ratings',
  AVAILABILITY: 'v1/users/availability',
  HOME_FEED_NEWS: `${FEEDS_ENDPOINT}/PBGO_Feeds`,
  HOME_FEED_DEALS: `${FEEDS_ENDPOINT}/PBGO_deals`,
  CHANGE_PASSWORD: 'v1/users/change-password',
  EMAIL_VERIFICATION: 'v1/users/sso/validate-email/',
  GET_ADVERTISE: 'v1/feeds/ad/adserve/773621',
};

export default API_ENDPOINTS;
