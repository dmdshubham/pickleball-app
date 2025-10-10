import API_ENDPOINTS, {
  getInvitedList,
  getTierGroupList,
  GROUP_ENDPOINT,
} from '@apis/Config/apiEndpoints';
import {
  deleteData,
  getData,
  patchData,
  postData,
} from '@apis/Config/commonRequests';
import {
  GroupMemberListParams,
  InvitedListParams,
  InviteManuallyParams,
} from '@apis/Types';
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
  page: number = 1,
  filterParams: string,
  limit: number = 15,
) => {
  let url = `${API_ENDPOINTS.GET_SEARCH_LIST}?page=${page}&limit=${limit}`;
  if (search) {
    url += `&query=${search}`;
  }
  if (filterParams) {
    url += filterParams;
  }
  const response = await getData(url);
  return response;
};

export interface SearchPlayerParams {
  lat?: number;
  long?: number;
  game_id?: number | string;
  game_day_id?: number | string;
  age_from?: number;
  age_to?: number;
  radius?: number;
  rating_from?: number;
  rating_to?: number;
  gender?: string;
}

export const getPickleBallSearchUserList = async (
  search: string = '',
  page: number = 1,
  params: SearchPlayerParams = {},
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
  params: SearchPlayerParams = {},
  limit: number = 25,
  abortController?: AbortController,
): Promise<any> => {
  const {
    lat,
    long,
    game_id,
    game_day_id,
    age_from,
    age_to,
    radius,
    rating_from,
    rating_to,
    gender,
  } = params;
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
  if (age_from && age_to) {
    queryParams.append('age_from', age_from.toString());
    queryParams.append('age_to', age_to.toString());
  }
  if (rating_from && rating_to) {
    queryParams.append('rating_from', rating_from.toString());
    queryParams.append('rating_to', rating_to.toString());
  }
  if (gender) {
    queryParams.append('gender', gender);
  }
  if (radius) {
    queryParams.append('radius', radius.toString());
  }

  const response = await getData(
    `${API_ENDPOINTS.PICKUP_SEARCH_PLAYERS}?${queryParams.toString()}`,
    undefined,
    abortController ? { signal: abortController.signal } : undefined,
  );

  return response;
};

export const getFriendsApi = async params => {
  const response = await getData(
    `${API_ENDPOINTS.FRIENDS}?page=${params?.page}&limit=${params?.limit}&query=${params?.query}`,
  );
  return response;
};

export const getInvitedListApi = async (params: InvitedListParams) => {
  const response = await getData(getInvitedList(params));
  return response;
};

export const getTierGroupListApi = async (params: InvitedListParams) => {
  const response = await getData(getTierGroupList(params));
  return response;
};
export const inviteManuallyApi = async (params: InviteManuallyParams[]) => {
  const response = await postData(API_ENDPOINTS.TIERS_MANUAL_INVITE, params);
  return response;
};

export const inviteGuestApi = async (params: InviteManuallyParams) => {
  const response = await postData(API_ENDPOINTS.INVITE_MANUAL_GUEST, params);
  return response;
};

export const manualInvitedGuestLoginApi = async (uuid: string) => {
  const response = await getData(API_ENDPOINTS.INVITE_MANUAL_GUEST_LOGIN, {
    uuid,
  });
  return response;
};

export const getGroupMemberListApi = async (params: GroupMemberListParams) => {
  const response = await getData(`${GROUP_ENDPOINT}/${params?.groupId}`);
  return response;
};
export const removeGroupApi = async (params: any) => {
  const response = await deleteData(
    `${API_ENDPOINTS.GET_TIERS}/${params.tierId}/game/${params?.gameId}/groups/${params.groupId}`,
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
