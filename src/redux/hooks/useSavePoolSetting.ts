import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { savePoolSettingCall } from '@apis/Services/bracketApiService';
import { Durations, Timeout, ToastEnumType } from '@constants/common';
import { BracketBuilderEnum } from '@enums/ENUM';
import { PoolSettingsData } from '@screens/BracketBuilder/BracketPools/types';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useState } from 'react';
import { useGetPoolGameDay } from './useGetPoolGameDay';

const useSavePoolSetting = () => {
  const [responseData, setData] = useState<boolean>(false);
  const [saveSettingLoading, setLoading] = useState<boolean>(false);
  const { GetPoolGameDay } = useGetPoolGameDay();

  const savePoolSetting = async (data: PoolSettingsData, type: string, gameDayId: string) => {
    setLoading(true);
    try {
      const response = await savePoolSettingCall(data);
      GetPoolGameDay(gameDayId)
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
    } catch (err) {
      sentryCaptureException(err, sentryEvents.OPT_IN_GAME_DAY);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { savePoolResponse:responseData, saveSettingLoading, savePoolSetting };
};

export default useSavePoolSetting;
