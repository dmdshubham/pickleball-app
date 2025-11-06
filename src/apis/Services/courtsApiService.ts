/* eslint-disable complexity */
import API_ENDPOINTS, { LOCATION_ENDPOINT } from '@apis/Config/apiEndpoints';
import { getData, postData, putData } from '@apis/Config/commonRequests';
import { SearchLocationParamsProps } from '@apis/Types';
import { Length, MapRadius } from '@constants/common';
import { calculateRadiusInMeter } from '@utils/commonUtils';

export const favCourtAPI = async (params: Array<string>) => {
  const response = await postData(API_ENDPOINTS.FAVORITE_LOCATIONS, params);
  return response;
};

export const getFavCourtAPI = async () => {
  const response = await getData(API_ENDPOINTS.FAVORITE_LOCATIONS);
  return response;
};

export const getCourtAPI = async (params: SearchLocationParamsProps) => {
  const radius = params?.radius || MapRadius;
  const amenities = params?.amenities || [];
  const surfaceFeatures = params?.surface_features || [];

  const netlines = params?.netlines || [];
  const favs = params?.fav || [];

  const limit = Length.length20;

  const queryParams = [
    params?.q ? `q=${params.q}` : '',
    params?.lat ? `centre_at_lat=${params.lat}` : '',
    params?.long ? `centre_at_long=${params.long}` : '',
    radius ? `radius_in_meters=${calculateRadiusInMeter(radius)}` : '',
    params?.page ? `page=${params.page}` : '',
    limit ? `limit=${limit}` : '',

    amenities?.length ? `amenities=${amenities.join(',')}` : '',
    surfaceFeatures?.length
      ? `surface_features=${surfaceFeatures.join(',')}`
      : '',
    params?.club_or_court?.length
      ? `club_or_court=${params.club_or_court}`
      : '',
    params?.access_types ? `access_types=${params.access_types}` : '',
    params?.court_count_ranges
      ? `court_count_ranges=${params.court_count_ranges}`
      : '',
    params?.court_type_ids?.length
      ? `court_type_ids=${params.court_type_ids}`
      : '',
    favs?.length ? `fav=${favs.join(',')}` : '',
  ]
    .filter(Boolean)
    .join('&');
  const response = await getData(
    `${API_ENDPOINTS.COURT_LOCATION_SEARCH}?${queryParams}`,
  );
  return response;
};

export const getAmenitiesAPI = async () => {
  const response = await getData(`${API_ENDPOINTS.GET_AMENITIES}`);
  return response;
};
export const getSurfaceAPI = async () => {
  const response = await getData(`${API_ENDPOINTS.GET_ALL_COURT_SURFACE}`);
  return response;
};
export const getCourtTypeAPI = async () => {
  const response = await getData(`${API_ENDPOINTS.GET_ALL_COURT_TYPE}`);
  return response;
};

export const getCourtsNetlinesSurfaces = async () => {
  const response = await getData(`${API_ENDPOINTS.COURT_INFO}`);
  return response;
};

export const postCourtDetails = async params => {
  const response = await postData(API_ENDPOINTS.ADD_COURT, params);
  return response;
};

export const updateCourtDetail = async params => {
  const response = await putData(
    `${LOCATION_ENDPOINT}/${params?.location_id}`,
    params,
  );
  return response;
};

export const updateCourtImageApi = async params => {
  const response = await postData(API_ENDPOINTS.UPLOAD_COURT_IMAGE, params);
  return response;
};

export const getLocationByID = async params => {
  const response = await getData(`${LOCATION_ENDPOINT}/getlocationbyid/${params}`);
  return response;
};

export const getRecentCourtsList = async () => {
  const response = await getData(`${API_ENDPOINTS.RECENT_COURTS}`);
  return response;
};

export const getCombinedCourts = async (params, page = 1, limit = 25) => {
  const radius = calculateRadiusInMeter(
    params?.willing_to_travel_miles ?? MapRadius,
  );
  const response = await getData(
    `${API_ENDPOINTS.COMBINED_COURTS}?centre_at_lat=${params.lat}&centre_at_long=${params.long}&radius_in_meters=${radius}&page=${page}&limit=${limit}`,
  );
  return response;
};

export const postJoinCourtById = async (courtId: string) => {
  const response = await postData(`${API_ENDPOINTS.JOIN_COURT}/` + courtId, {});
  return response;
};

export const getCountryAPI = async () => {
  const response = await getData(`${API_ENDPOINTS.GET_COUNTRY}`);
  return response;
};
export const getStateAPI = async params => {
  const response = await getData(
    `${API_ENDPOINTS.GET_STATES}?country=${params.country}`,
  );
  return response;
};

export const getCourtPlayers = async (playerIds: string) => {
  const response = await postData(
    `${API_ENDPOINTS.COURT_CHECK_IN_PLAYERS}`,
    playerIds,
  );
  return response;
};

export const getOwnedCourtCount = async () => {
  const response = await getData(`${API_ENDPOINTS.OWNED_COURT_COUNT}`);
  return response;
};
//this api have the requirement to send lat long as 0 and pass radius a large number to get complete location data confirmed by Tanima.
export const getMyCourt = async (currentPage:number) => {
  const response = await getData(`${API_ENDPOINTS.COURT_LOCATION_SEARCH}?centre_at_lat=0&centre_at_long=0&radius_in_meters=50000000&limit=25&is_user_flag=true&page=${currentPage}`);
  return response;
};

export const getCourtMembersApi = async (channel_id:string) => {
  const response = await getData(`${API_ENDPOINTS.COURT_MEMBERS_LIST + channel_id}`);
  return response;
};