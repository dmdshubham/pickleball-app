import { getData } from '@apis/Config/commonRequests';

export const deferredLinkAPI = async (endpoint: string) => {
  const response = await getData(endpoint);
  return response;
};
