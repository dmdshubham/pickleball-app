import { getData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { LocationProps } from '@screens/HomeFeed/NearbyTab/hooks/useFriendsPlaying';

export const friendsLookingToPlayApi = async (pageNum: number) => {
  const url = `${API_ENDPOINTS.GET_FRIENDS_LOOKING_TO_PLAY}?page=${pageNum}&limit=10`;
  const response = await getData(url);
  return response;
};

export const friendsPlayingApi = async ({
  latitude,
  longitude,
}: LocationProps) => {
  const url = `${API_ENDPOINTS.GET_FRIENDS_PLAYING}?latitude=${latitude}&longitude=${longitude}`;
  const response = await getData(url);
  return response;
};
