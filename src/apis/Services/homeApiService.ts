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

export const getAdvertiseApi = async () => {
  try {
    const response = await getData(API_ENDPOINTS.GET_ADVERTISE);
    console.log('response', response);

    return response;
  } catch (errror) {}
};
