import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { getScoreFormats } from '@apis/Services/bracketApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { ScoreFormatResponseType } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const useGetBracketLookupField = () => {
  const [scoreFormat, setScoreFormat] = useState<ScoreFormatResponseType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getScoreFormatsList = async () => {
    setLoading(true);
    try {
      const response = await getScoreFormats();
      setScoreFormat(response?.score_formats);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.POST_CREATE_GAME_API_ERROR);
      sentryCaptureException(error, sentryEvents.CREATE_NEW_PICKUP_GAME);
    } finally {
      setLoading(false);
    }
    return null;
  };
  return { scoreFormat, loading, error, getScoreFormatsList };
};

export default useGetBracketLookupField;
