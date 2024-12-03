import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { uploadContacts } from '@apis/Services/uploadContacts';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { ContactListType } from '@screens/Contacts/FindContacts/types';
import { useState } from 'react';

const useUpdateContacts = () => {
  const [data, setData] = useState<ContactListType>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sendContactsDetails = async (data: ContactListType) => {
    setLoading(true);
    try {
      const response = await uploadContacts(data);
      setData(response);
      setLoading(false);
      return response;
    } catch (err) {
      setLoading(false);
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      sentryCaptureException(error, sentryEvents.UPLOAD_CONTACTS);
    } finally {
      setLoading(false);
    }
    return null;
  };
  return { data, loading, error, sendContactsDetails };
};
export default useUpdateContacts;
