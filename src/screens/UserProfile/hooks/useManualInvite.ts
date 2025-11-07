import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import {
  clearManualInviteState,
  ManualInvite,
} from '../reducers/manualInviteSlice';
import { ManualInviteApiProps } from '../types';

const useManualInvite = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { state: manualInviteData, loading: manualInviteLoading } = useSelector(
    (state: RootState) => state?.reducer?.manualInviteSlice,
  );
  const handleManualInvite = (params: ManualInviteApiProps) => {
    const defaultUserData = {
      first_name: params?.first_name || '',
      last_name: params?.last_name || '',
      phone: params?.phone || '',
      phone_country_id: params?.phone_country_id || '',
      email: params?.email || '',
      source: params?.source || '1',
    };
    dispatch(ManualInvite(defaultUserData));
  };

  const clearManualInviteStateData = () => {
    dispatch(clearManualInviteState());
  };

  return {
    handleManualInvite,
    manualInviteData,
    manualInviteLoading,
    clearManualInviteStateData,
  };
};
export default useManualInvite;
