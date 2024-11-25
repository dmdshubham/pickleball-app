import API_ENDPOINTS from '@apis/Config/apiEndpoints';
import { postData } from '@apis/Config/commonRequests';
import { ContactListType } from '@screens/Contacts/FindContacts/types';

export const uploadContacts = async (param: ContactListType) => {
  const response = await postData(API_ENDPOINTS.UPLOAD_CONTACTS, param);
  return response;
};
