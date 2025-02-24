import Header from '@components/Header';
import { FlatList } from 'react-native-gesture-handler';
import RenderAccountSettings from './RenderAccountSettings';
import Mail from '@assets/images/mail';
import { DeleteAccount, Phone } from '@assets/images';
import LockYellow from '@assets/images/lockYellow';
import { goBack, navigate } from '@utils/navUtils';
import {
  APP_SETTINGS,
  CHANGE_EMAIL,
  CHANGE_PASSWORD,
  CHANGE_PHONE_NUMBER,
} from '@constants/screens';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useDeleteAccount } from './hooks/useDeleteAccount';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
import Settings from '@assets/images/settings';
import { IconSize } from '@constants/common';
import ModalView from '@components/ModalView';
import { DeleteAccountAlert } from '@components/DeleteAccountAlert';
import { useState } from 'react';
import { useTheme } from '@styles/theme/ThemeProvider';

const Account = () => {
  const [deleteAccountAlertVisible, setDeleteAccountAlertVisible] =
    useState<boolean>(false);
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { deleteMyAccount, loading } = useDeleteAccount();
  const { theme } = useTheme();

  const AccountSettingList = [
    { icon: <Mail color={theme.colors.primary} />, itemName: 'Labels.myAccount.emailAddress' },
    { icon: <Phone color={theme.colors.primary} />, itemName: 'Labels.myAccount.changePhone' },
    { icon: <LockYellow color={theme.colors.primary} />, itemName: 'Labels.myAccount.changePassword' },
    {
      icon: (
        <Settings
          color={theme.colors.primary}
          width={IconSize.large2}
          height={IconSize.large2}
        />
      ),
      itemName: 'Labels.myAccount.appSettings',
    },
    { icon: <DeleteAccount color={theme.colors.primary} />, itemName: 'Labels.myAccount.deleteMyAccount' },
  ];


  const deleteAccountConfirmation = () => {
    setDeleteAccountAlertVisible(false);
    deleteMyAccount();
  };

  const handleAccountSetting = (itemName: string) => {
    switch (itemName) {
      case 'Labels.myAccount.emailAddress':
        navigate(CHANGE_EMAIL);
        break;
      case 'Labels.myAccount.changePassword':
        navigate(CHANGE_PASSWORD);
        break;
      case 'Labels.myAccount.appSettings':
        navigate(APP_SETTINGS);
        break;
      case 'Labels.myAccount.deleteMyAccount':
        setDeleteAccountAlertVisible(true);
        break;
      case 'Labels.myAccount.addPhone':
      case 'Labels.myAccount.changePhone':
        navigate(CHANGE_PHONE_NUMBER, {
          title: itemName,
        });
        break;
    }
  };

  const updatedAccountSettingList = AccountSettingList?.map(val => {
    if (val.itemName === 'Labels.myAccount.changePhone') {
      const updatedItemName = userData?.phone
        ? 'Labels.myAccount.changePhone'
        : 'Labels.myAccount.addPhone';
      return { ...val, itemName: updatedItemName };
    }
    return val;
  });

  return (
    <CommonSafeAreaView>
      <Header title={'Labels.myAccount.account'} goBack={goBack} />
      <ActivityIndicatorComponent visible={loading} />
      <FlatList
        data={updatedAccountSettingList}
        renderItem={({ item }) => (
          <RenderAccountSettings
            item={item}
            handleAccountSetting={handleAccountSetting}
          />
        )}
      />
      <ModalView visible={deleteAccountAlertVisible}>
        <DeleteAccountAlert
          onHandleContinue={deleteAccountConfirmation}
          onHandleCancel={() => setDeleteAccountAlertVisible(false)}
        />
      </ModalView>
    </CommonSafeAreaView>
  );
};

export default Account;
