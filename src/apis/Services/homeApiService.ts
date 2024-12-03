import { getData, patchData, postData } from '@apis/Config/commonRequests';
import { LoginEndpointParams } from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const homeFeedNewsApi = async () => {
  try {
    const response = await getData(API_ENDPOINTS.HOME_FEED_NEWS);
    return response;
  } catch (errror) {}
};

export const homeFeedDealsApi = async () => {
  try {
    const response = await getData(API_ENDPOINTS.HOME_FEED_DEALS);
    return response;
  } catch (errror) {}
};

export const getAdvertiseApi = async (zoneId: number) => {
  try {
    const url = API_ENDPOINTS.GET_ADVERTISE + zoneId
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getZonesApi = async (zoneLimit: number) => {
  const params = `limit=${zoneLimit}`;
  const url = `${API_ENDPOINTS.GET_ZONE}?${params}`
  try {
    const response = await getData(url);
    return response;
  } catch (errror) {}
};

export const getNearByTournamentApi = async (latitude: number, longitude: number, distance: number) => {
  const params = `latitude=${latitude}&longitude=${longitude}&distance=${distance}&unit_of_distance=miles`; // For now, setting distance in miles
  const url = `${API_ENDPOINTS.NEAR_BY_TOURNAMENTS}?${params}`
  try {
    const response = await getData(url);
    return response;
  } catch (errror) {}
};
