import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { getData, postData } from '@apis/Config/commonRequests';
import { CreateGroupParamsProps } from '@screens/CreateGroup/types';

export const getGameDirectory = async () => {
  const response = await getData(API_ENDPOINTS.GAMES_DIRECTORY);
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
