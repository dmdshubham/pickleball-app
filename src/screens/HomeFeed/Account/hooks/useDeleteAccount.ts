import { useDispatch, useSelector } from 'react-redux';
import { cleardata, deleteAccount } from '../reducers/deleteAccountSlice';
import { useEffect } from 'react';
import { alertBox } from '@utils/commonUtils';
import { logoutUser } from '@utils/navUtils';
import { useTranslation } from 'react-i18next';

export const useDeleteAccount = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { loading, error, data } = useSelector(
    state => state.reducer.deleteAccount,
  );
  useEffect(() => {
    if (data?.message) {
      alertBox({
        title: t('Labels.myAccount.accountDeleted'),
        message: data?.message,
        onOkClick: () => logoutUser(),
      });
      dispatch(cleardata());
    }
  }, [data]);
  const deleteMyAccount = () => {
    dispatch(deleteAccount());
  };

  return { loading, error, deleteMyAccount };
};
