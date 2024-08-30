// TODO: APIs related to Upload Profile Pic
import { postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';

export const updateProfileImageApi = async (credentials) => {
  const response = await postData(API_ENDPOINTS.UPLOAD_PROFILE_IMAGE, credentials);
  return response;
};
