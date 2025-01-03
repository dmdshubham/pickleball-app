import { postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { ReportUserProps } from '@screens/UserProfile/types';

export const reportUserAPI = async (params: ReportUserProps) => {
  const response = await postData(API_ENDPOINTS.REPORT_USER, params);
  return response;
};
