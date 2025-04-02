import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { LocationProps } from '@screens/HomeFeed/NearbyTab/hooks/useFriendsPlaying';

export const friendsLookingToPlayApi = async (pageNum: number) => {
  const url = `${API_ENDPOINTS.GET_LOOKING_TO_PLAY}?page=${pageNum}&limit=10`;
  const response = await getData(url);
  return response;
};

export const friendsPlayingApi = async ({
  latitude,
  longitude,
}: LocationProps) => {
  const url = `${API_ENDPOINTS.GET_FRIENDS_PLAYING}?page=1&limit=100&lat=${latitude}&long=${longitude}&radius=200000`;  // Pagination and filter to be implemented
  const response = await getData(url);
  return response;
};
