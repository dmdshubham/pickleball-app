import { useDispatch, useSelector } from 'react-redux';
import { ContactSupportProps } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import {
  contactSupportAction,
  resetData,
} from '@redux/reducers/contactSupportSlice';

export const useContactSupport = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, contactSupportData } = useSelector(
    (state: RootState) => state.reducer.contactSupportSlice,
  );

  const callContactSupport = (params: ContactSupportProps) => {
    dispatch(contactSupportAction(params));
  };

  const callResetContactSupport = () => {
    dispatch(resetData());
  };

  return {
    loading,
    error,
    contactSupportData,
    callContactSupport,
    callResetContactSupport,
  };
};
