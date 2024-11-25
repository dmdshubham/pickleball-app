import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { suggestedFollow } from '@apis/Services/suggestedFollowService';
// import { uploadContacts } from '@apis/Services/uploadContacts';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
// import { ContactListType } from '@screens/Contacts/FindContacts/types';
import { useState } from 'react';

const useSuggestedFollow = () => {
  //   const [data, setData] = useState<ContactListType>();
  const [data, setData] = useState();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getSuggestedFollowList = async () => {
    setLoading(true);
    try {
      const response = await suggestedFollow();
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.SOMETHING_WENT_WRONG);
      //   sentryCaptureException(error, sentryEvents.UPLOAD_CONTACTS);
    } finally {
      setLoading(false);
    }
    return null;
  };
  return { data, loading, error, getSuggestedFollowList };
};
export default useSuggestedFollow;
