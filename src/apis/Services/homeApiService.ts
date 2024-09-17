
import { getData, patchData, postData } from '@apis/Config/commonRequests';
import { LoginEndpointParams } from '../Types';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const homeFeedNewsApi = async () => {
  try{
    const response = await getData(API_ENDPOINTS.HOME_FEED_NEWS);
    return response;
  }
  catch(errror){
    console.log('homeFeedNewsApi error', errror)
  }
};

export const homeFeedDealsApi = async () => {
  try{
    const response = await getData(API_ENDPOINTS.HOME_FEED_DEALS);
    return response;
  }
  catch(errror){
    console.log('homeFeedDealsApi error', errror)
  }
};