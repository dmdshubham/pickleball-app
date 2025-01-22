import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';

export const getNearByGameApi = async (latitude: number, longitude: number, extraParam: string) => {
  const params = `latitude=${latitude}&longitude=${longitude}&${extraParam}`;
  const url = `${API_ENDPOINTS.EXPLORE_GAME}?${params}`
  try {
    const response = await getData(url);
    return response;
  } catch (errror) {}
};