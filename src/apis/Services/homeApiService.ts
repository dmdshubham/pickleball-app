import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS, {
  getEventsTourneyEndpoint,
} from '@apis/Config/apiEndpoints';
import {
  pickupUpcomingGameParams,
  UpcomingGameParams,
} from '@screens/HomeFeed/NewsTab/hooks/useUpcomingGame';
import { EventsTourneyEndpointParams } from '@apis/Types';

export const homeFeedNewsApi = async (pageNum: number) => {
  try {
    const url = `${API_ENDPOINTS.HOME_FEED_NEWS}?page=${pageNum}&limit=10`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const homeFeedDealsApi = async (pageNum: number) => {
  try {
    const url = `${API_ENDPOINTS.HOME_FEED_DEALS}?page=${pageNum}&limit=10`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getAdvertiseApi = async (zoneId: number) => {
  try {
    const url = API_ENDPOINTS.GET_ADVERTISE + zoneId;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getZonesApi = async (zoneLimit: number) => {
  const params = `limit=${zoneLimit}`;
  const url = `${API_ENDPOINTS.GET_ZONE}?${params}`;
  try {
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getNearByTournamentApi = async (
  latitude: number,
  longitude: number,
  distance: number,
) => {
  const params = `latitude=${latitude}&longitude=${longitude}&distance=${distance}&unit_of_distance=miles`; // For now, setting distance in miles
  const url = `${API_ENDPOINTS.NEAR_BY_TOURNAMENTS}?${params}`;
  try {
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getEventsTourneyApi = async (
  params: EventsTourneyEndpointParams,
) => {
  const response = await getData(getEventsTourneyEndpoint(params));
  return response;
};

export const getMyGroupsApi = async () => {
  const response = await getData(API_ENDPOINTS.MY_GROUPS);
  return response;
};

export const getUpcomingGameApi = async (params: UpcomingGameParams) => {
  try {
    const url = `${API_ENDPOINTS.UPCOMING_GAME}?page=${params?.page}&limit=${params?.limit}`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getPickupUpcomingGameApi = async (
  params: pickupUpcomingGameParams,
) => {
  try {
    const url = `${API_ENDPOINTS.PICKUP_UPCOMING_GAME}?page=${params?.page}&limit=${params?.limit}&view=${params?.view}`;
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const homeFeedStatsApi = async ({ lat, long }) => {
  const response = await getData(
    `${API_ENDPOINTS.HOME_FEED_STATS}?lat=${lat}&long=${long}`,
  );
  return response;
};
