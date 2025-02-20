import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData } from '@apis/Config/commonRequests';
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
    ? `?page=${currentPage}&limit=${CountInt.count10}&query=${searchQuery}`
    : `?page=${currentPage}&limit=${CountInt.count10}`;
  const response = await getData(
    `${API_ENDPOINTS.GET_FOLLOWING_LIST + id}${queryParam}`,
  );
  return response;
};

export const getFollowersList = async (id: string, currentPage: number) => {
  const queryParam = `?page=${currentPage}&limit=${CountInt.count10}`;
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

