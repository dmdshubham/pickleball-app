import { deleteData, getData, postData } from '@apis/Config/commonRequests';
import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { SaveAvailabilityProps } from '@screens/ProfileAvailability/types';

export const saveAvailableTimeAPI = async (params: SaveAvailabilityProps) => {
  const response = await postData(API_ENDPOINTS.AVAILABILITY, params);
  return response;
};

export const getAvailableTimeAPI = async () => {
  const response = await getData(API_ENDPOINTS.AVAILABILITY);
  return response;
};

export const deleteAvailableTimeAPI = async params => {
  const response = await deleteData(
    `${API_ENDPOINTS.AVAILABILITY}/${params.id}`,
    params,
  );
  return response;
};
