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
    dispatch(ManualInvite(params));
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
