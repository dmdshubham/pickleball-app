import API_ENDPOINTS, {
  addRemoveFriendIntoGroup,
  getGroupDetailsById,
} from '@apis/Config/apiEndpoints';
import {
  deleteData,
  getData,
  postData,
  putData,
} from '@apis/Config/commonRequests';
import { GroupFriendParams } from '@apis/Types';
import { CreateGroupParamsProps } from '@screens/CreateGroup/types';

export const getGameDictionary = async () => {
  const response = await getData(API_ENDPOINTS.GAME_FORMATS);
  return response;
};

export const getGroupDetails = async (groupId: string | number) => {
  const response = await getData(getGroupDetailsById(groupId));
  return response;
};

export const addFriendIntoGroup = async (params: GroupFriendParams) => {
  const response = await putData(addRemoveFriendIntoGroup(params));
  return response;
};

export const removeFriendFromGroup = async (params: GroupFriendParams) => {
  const response = await deleteData(addRemoveFriendIntoGroup(params));
  return response;
};

export const uploadGroupImage = async (params: FormData) => {
  const response = await postData(API_ENDPOINTS.UPLOAD_GROUP_IMAGE, params);
  return response;
};
export const createNewGroup = async (param: CreateGroupParamsProps) => {
  const response = await postData(API_ENDPOINTS.CREATE_NEW_GROUP, param);
  return response;
};

export const updateGroupDetails = async (param: CreateGroupParamsProps) => {
  const response = await putData(getGroupDetailsById(param?.id ?? ''), {
    group_name: param?.group_name ?? '',
    group_image: param?.group_image ?? '',
  });
  return response;
};

export const deleteGroup = async (groupId: string | number) => {
  const response = await deleteData(getGroupDetailsById(groupId));
  return response;
};
