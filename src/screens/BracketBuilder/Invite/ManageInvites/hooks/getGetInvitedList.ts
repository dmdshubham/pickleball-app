import { useDispatch, useSelector } from 'react-redux';
import { InvitedListParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import { clearInvitedList, getInvitedList } from '../reducers/invitedListSlice';

export const getGetInvitedList = () => {
  const dispatch = useDispatch<AppDispatch>();

  const invited = useSelector(
    (state: RootState) => state.reducer.invitedListSlice,
  );

  const clearInvitedData = () => {
    dispatch(clearInvitedList());
  };

  const loadInvited = (params: InvitedListParams) => {
    dispatch(getInvitedList(params));
  };

  return {
    ...invited,
    loadInvited,
    clearInvitedData,
  };
};
