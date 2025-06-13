import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  UpdateNotificationPreference,
  clearNotificationPreferenceState,
} from '../reducers/notificationPreferenceSlice';
import { NotificationPreferenceProps } from '@apis/Types';

const useNotificationPreference = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { state: notificationPrefData, loading: notificationPrefLoading } = useSelector(
    (state: RootState) => state?.reducer?.notificationPreferences,
  );

  const handleUpdateNotificationPreference = (params: NotificationPreferenceProps) => {
    dispatch(UpdateNotificationPreference(params));
  };

  const clearNotificationPreferenceStateData = () => {
    dispatch(clearNotificationPreferenceState());
  };

  return {
    handleUpdateNotificationPreference,
    notificationPrefData,
    notificationPrefLoading,
    clearNotificationPreferenceStateData,
  };
};

export default useNotificationPreference;
