import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import {
  optInGameDayCall,
  savePoolSettingCall,
} from '@apis/Services/bracketApiService';
import { Durations, Timeout, ToastEnumType } from '@constants/common';
import { BracketBuilderEnum } from '@enums/ENUM';
import { PoolSettingsData } from '@screens/BracketBuilder/BracketPools/types';
import { NewPickupGameDetailsTypes } from '@screens/BracketBuilder/Scramble/BasicInfo/types';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useState } from 'react';

const useSavePoolSetting = () => {
  const [data, setData] = useState<NewPickupGameDetailsTypes>();
  const [saveSettingLoading, setLoading] = useState<boolean>(false);

  const savePoolSetting = async (data: PoolSettingsData, type: string) => {
    setLoading(true);
    try {
      const response = await savePoolSettingCall(data);
      setTimeout(() => {
        ShowGlobalToast(
          type == BracketBuilderEnum.COURTS
            ? 'Labels.toast.courtSettingSaved'
            : 'Labels.toast.poolSettingSaved',
          ToastEnumType.success,
          Durations.Intermidiate,
          ToastEnumType.modal,
        );
      }, Timeout.Timeout700);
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
