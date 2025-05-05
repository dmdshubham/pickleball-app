import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { postCourtDetails, updateCourtDetail } from '@apis/Services/courtsApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { useState } from 'react';

const useAddCourtDetails = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sendCourtDetails = async (data: any) => {
    setLoading(true);
    try {
      const response = await postCourtDetails(data);
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.POST_COURT_DETAILS_ERROR);
      sentryCaptureException(err, sentryEvents.CREATE_LOCATION);
    } finally {
      setLoading(false);
    }
  };
  const updateCourtDetails = async (data: any) => {
    setLoading(true);
    try {
      const response = await updateCourtDetail(data);
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.POST_COURT_DETAILS_ERROR);
      sentryCaptureException(err, sentryEvents.CREATE_LOCATION);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, sendCourtDetails,updateCourtDetails };
};

export default useAddCourtDetails;
