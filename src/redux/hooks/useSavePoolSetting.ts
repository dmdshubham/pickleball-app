import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  optInGameDayCall,
  savePoolSettingCall,
} from '@apis/Services/bracketApiService';
import { PoolSettingsData } from '@screens/BracketBuilder/BracketPools/types';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { useState } from 'react';

const useSavePoolSetting = () => {
  const [data, setData] = useState<NewPickupGameDetailsTypes>();
  const [saveSettingLoading, setLoading] = useState<boolean>(false);

  const savePoolSetting = async (data: PoolSettingsData) => {
    setLoading(true);
    try {
      const response = await savePoolSettingCall(data);
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.OPT_IN_GAME_DAY);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, saveSettingLoading, savePoolSetting };
};

export default useSavePoolSetting;
