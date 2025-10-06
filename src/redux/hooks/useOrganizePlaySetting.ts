import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { organizeSettingApi } from '@apis/Services/bracketApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { OrganizeSettingData } from '@screens/BracketBuilder/types';
import { useState } from 'react';

const useOrganizePlaySetting = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const organizePlaySettingCall = async (
    id: string,
    data: OrganizeSettingData,
  ) => {
    setLoading(true);
    try {
      const response = await organizeSettingApi(id, data);
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.POST_CREATE_ORGANIZE_SETTINGS);
      sentryCaptureException(error, sentryEvents.CREATE_ORGANIZE_SETTINGS);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, error, organizePlaySettingCall };
};

export default useOrganizePlaySetting;
