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
  const response = await getData(
    `${API_ENDPOINTS.GET_SEARCH_LIST}?query=${search}&page=${page}&limit=${limit}`,
  );
  return response;
};

export const getPickleBallSearchUserList = async (
  search?: string,
  page = 1,
  limit = 15,
) => {
  const response = await getData(
    `${API_ENDPOINTS.PICKUP_SEARCH_USER}?query=${search}&page=${page}&limit=${limit}`,
  );
  return response;
};

export const getFriendsApi = async (search? = '', page = 1, limit = 15) => {
  const response = await getData(
    `${API_ENDPOINTS.FRIENDS}?query=${search}&page=${page}&limit=${limit}`,
  );
  return response;
};

export const getPendingInviteApi = async (page = 1, limit = 15) => {
  const response = await getData(
    `${API_ENDPOINTS.PENDING_INVITES}?page=${page}&limit=${limit}`,
  );
  return response;
};

export const getPendingRequestApi = async (page = 1, limit = 15) => {
  const response = await getData(
    `${API_ENDPOINTS.PENDING_REQUEST}?page=${page}&limit=${limit}`,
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
