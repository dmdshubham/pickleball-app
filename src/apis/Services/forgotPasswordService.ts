import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { postData } from '@apis/Config/commonRequests';
import { PostForgotPasswordProps } from '@screens/ResetPassword/types';

export const forgotPasswordService = async (
  params: PostForgotPasswordProps,
) => {
  const response = await postData(API_ENDPOINTS.FORGOT_PASSWORD, params);
  return response;
};
