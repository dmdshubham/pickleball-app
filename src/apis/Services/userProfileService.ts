import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import {
  deleteData,
  getData,
  patchData,
  postData,
} from '@apis/Config/commonRequests';
import { CountInt } from '@constants/common';

export const userProfileService = async (id: string) => {
  const response = await getData(API_ENDPOINTS.GET_USER_PROFILE + id);
  return response;
};

export const userProfilePaddleService = async (id: string) => {
  const response = await getData(API_ENDPOINTS.GET_USER_PROFILE_PADDLE + id);
  return response;
};

export const getBlockedAccountList = async () => {
  const response = await getData(API_ENDPOINTS.GET_BLOCK_LIST);
  return response;
};

export const getFollowingList = async (
  id: string,
  currentPage: number,
  searchQuery?: string,
) => {
  const queryParam = searchQuery
    ? `?page=${currentPage}&limit=${CountInt.count15}&query=${searchQuery}`
    : `?page=${currentPage}&limit=${CountInt.count15}`;
  const response = await getData(
    `${API_ENDPOINTS.GET_FOLLOWING_LIST + id}${queryParam}`,
  );
  return response;
};

export const getFollowersList = async (id: string, currentPage: number) => {
  const queryParam = `?page=${currentPage}&limit=${CountInt.count15}`;
  const response = await getData(
    `${API_ENDPOINTS.GET_FOLLOWER_LIST + id}${queryParam}`,
  );
  return response;
};

export const getSearchUserList = async (
  search: string,
  page = 1,
  limit = 15,
) => {
  if (search) {
    const response = await getData(
      `${API_ENDPOINTS.GET_SEARCH_LIST}?query=${search}&page=${page}&limit=${limit}`,
    );
    return response;
  } else {
    const response = await getData(
      `${API_ENDPOINTS.GET_SEARCH_LIST}?page=${page}&limit=${limit}`,
    );
    return response;
  }
};

interface SearchParams {
  lat?: number;
  long?: number;
  game_id?: number | string;
  game_day_id?: number | string;
}

export const getPickleBallSearchUserList = async (
  search: string = '',
  page: number = 1,
  params: SearchParams = {},
  limit: number = 15,
): Promise<any> => {
  const { lat, long, game_id, game_day_id } = params;

  const queryParams = new URLSearchParams({
    query: search,
    page: page.toString(),
    limit: limit.toString(),
  });

  if (lat !== undefined) {
    queryParams.append('lat', lat.toString());
  }
  if (long !== undefined) {
    queryParams.append('long', long.toString());
  }
  if (game_id !== undefined) {
    queryParams.append('game_id', game_id.toString());
  }
  if (game_day_id !== undefined) {
    queryParams.append('game_day_id', game_day_id.toString());
  }

  const response = await getData(
    `${API_ENDPOINTS.PICKUP_SEARCH_USER}?${queryParams.toString()}`,
  );

  return response;
};

export const getPickleBallSearchPlayerList = async (
  search: string = '',
  page: number = 1,
  params: SearchParams = {},
  limit: number = 15,
): Promise<any> => {
  const { lat, long, game_id, game_day_id } = params;

  const queryParams = new URLSearchParams({
    query: search,
    page: page.toString(),
    limit: limit.toString(),
  });

  if (lat !== undefined) {
    queryParams.append('lat', lat.toString());
  }
  if (long !== undefined) {
    queryParams.append('long', long.toString());
  }
  if (game_id !== undefined) {
    queryParams.append('game_id', game_id.toString());
  }
  if (game_day_id !== undefined) {
    queryParams.append('game_day_id', game_day_id.toString());
  }

  const response = await getData(
    `${API_ENDPOINTS.PICKUP_SEARCH_PLAYERS}?${queryParams.toString()}`,
  );

  return response;
};

export const getFriendsApi = async params => {
  const response = await getData(
    `${API_ENDPOINTS.FRIENDS}?page=${params?.page}&limit=${params?.limit}`,
  );
  return response;
};

export const getPendingInviteApi = async params => {
  const response = await getData(
    `${API_ENDPOINTS.PENDING_INVITES}?page=${params?.page}&limit=${params?.limit}`,
  );
  return response;
};

export const getPendingRequestApi = async params => {
  const response = await getData(
    `${API_ENDPOINTS.PENDING_REQUEST}?page=${params?.page}&limit=${params?.limit}`,
  );
  return response;
};

export const patchHandleRequestApi = async params => {
  const response = await patchData(API_ENDPOINTS.FRIENDS, params);
  return response;
};

export const removeFriendApi = async (id: string) => {
  const response = await deleteData(`${API_ENDPOINTS.FRIENDS}/${id}`);
  return response;
};

export const resendInviteAPI = async (params: string) => {
  const response = await postData(API_ENDPOINTS.RESEND_INVITE, params);
  return response;
};

export const deletePendingInviteAPI = async (userId: string) => {
  const response = await deleteData(
    `${API_ENDPOINTS.PENDING_INVITES}/${userId}`,
  );
  return response;
};

export const getFriendsCountApi = async (page = 1, limit = 15) => {
  const response = await getData(API_ENDPOINTS.FRIENDS_COUNT);
  return response;
};

export const postGhostModeFriendsRequestApi = async () => {
  const response = await postData(API_ENDPOINTS.GHOST_MODE_FRIEND_REQUEST);
  return response;
};
export const getFriendNameApi = async () => {
  const response = await getData(API_ENDPOINTS.GET_FRIEND_NAME);
  return response;
};

export const connectByFriendsRequestApi = async (token: string) => {
  const response = await postData(
    `${API_ENDPOINTS.CONNECT_BY_FRIEND_REQUEST}${token}`,
  );
  return response;
};
