import { useDispatch, useSelector } from 'react-redux';
import { InvitedListParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import { clearInvitedList, getInvitedList } from '../reducers/invitedListSlice';
import { useState } from 'react';

export const getGetInvitedList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const invited = useSelector(
    (state: RootState) => state.reducer.invitedListSlice,
  );

  const clearInvitedData = () => {
    dispatch(clearInvitedList());
  };

  const loadInvited = (params: InvitedListParams) => {
    setIsLoading(true);
    dispatch(getInvitedList(params)).finally(() => setIsLoading(false));
  };

  return {
    ...invited,
    loadInvited,
    clearInvitedData,
    isLoading,
  };
};
