import { useDispatch, useSelector } from 'react-redux';
import { InvitedListParams, InviteManuallyParams } from '@apis/Types';
import { AppDispatch, RootState } from '@redux/store';
import {
  clearInvitedList,
  getInvitedList,
  inviteManuallyAction,
  inviteGuestAction,
  manualInvitedGuestLoginAction,
} from '../reducers/invitedListSlice';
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

  const inviteManually = (
    params: InviteManuallyParams[],
    callback = () => {},
  ) => {
    setIsLoading(true);
    dispatch(inviteManuallyAction(params))
      .then(res => {
        if (!res?.error) {
          callback();
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const inviteGuest = (
    params: InviteManuallyParams,
    callback = (userData: any) => {},
  ) => {
    setIsLoading(true);
    dispatch(inviteGuestAction(params))
      .then(res => {
        if (!res?.error) {
          callback(res.payload);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Login guest, which is invited manaully. (User is already created on invite)
  const manualInvitedGuestLogin = (uuid: string, callback: () => void) => {
    setIsLoading(true);
    dispatch(manualInvitedGuestLoginAction(uuid))
      .then(res => {
        if (!res?.error) {
          callback(res.payload);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return {
    ...invited,
    loadInvited,
    clearInvitedData,
    inviteManually,
    inviteGuest,
    manualInvitedGuestLogin,
    isLoading,
  };
};
