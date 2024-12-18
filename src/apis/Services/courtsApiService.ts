import API_ENDPOINTS, { LOCATION_ENDPOINT } from '@apis/Config/apiEndpoints';
import { getData, postData } from '@apis/Config/commonRequests';
import { SearchLocationParamsProps } from '@apis/Types';
import { MapRadius } from '@constants/common';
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
  const response = await getData(
    `${API_ENDPOINTS.COURT_LOCATION_SEARCH}?centre_at_lat=${params?.lat}&centre_at_long=${params?.long}&radius_in_meters=${calculateRadiusInMeter(radius)}&page=${params?.page}&limit=10`
  );
  return response;
};

export const getAmenitiesAPI = async () => {
  const response = await getData(`${API_ENDPOINTS.GET_AMENITIES}`);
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

export const updateCourtImageApi = async params => {
  const response = await postData(API_ENDPOINTS.UPLOAD_COURT_IMAGE, params);
  return response;
};

export const getLocationByID = async params => {
  const response = await getData(`${LOCATION_ENDPOINT}/${params}`);
  return response;
};

export const getRecentCourtsList = async () => {
  const response = await getData(`${API_ENDPOINTS.RECENT_COURTS}`);
  return response;
};

export const getCombinedCourts = async (params, page = 1, limit = 15) => {
  const radius = calculateRadiusInMeter(params?.willing_to_travel_miles|| MapRadius);
  const response = await getData(
    `${API_ENDPOINTS.COMBINED_COURTS}?q=${params.county}&centre_at_lat=${params.lat}&centre_at_long=${params.long}&radius_in_meters=${radius}&page=${page}&limit=${limit}`,
  );
  return response;
};
