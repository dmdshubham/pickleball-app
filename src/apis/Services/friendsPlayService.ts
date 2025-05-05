import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { LocationProps } from '@screens/HomeFeed/NearbyTab/hooks/useFriendsPlaying';
import { FriendsApiParam } from '@apis/Types';

export const friendsLookingToPlayApi = async (friendsApiParam: FriendsApiParam) => {
  const url = `${API_ENDPOINTS.GET_LOOKING_TO_PLAY}?page=${friendsApiParam.page ?? 1}&limit=10&lat=${friendsApiParam.lat}&long=${friendsApiParam.long}&radius=200${friendsApiParam.filterParam ?? ""}`;
  const response = await getData(url);
  return response;
};

export const friendsPlayingApi = async ({
  latitude,
  longitude,
}: LocationProps) => {
  const url = `${API_ENDPOINTS.GET_FRIENDS_PLAYING}?page=1&limit=100&lat=${latitude}&long=${longitude}&radius=200`;  // Pagination and filter to be implemented
  const response = await getData(url);
  return response;
};
