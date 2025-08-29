import Header from '@components/Header';
import { FlatList } from 'react-native-gesture-handler';
import RenderAccountSettings from './RenderAccountSettings';
import { goBack, logoutUser, navigate } from '@utils/navUtils';
import {
  APP_SETTINGS,
  CHANGE_EMAIL,
  CHANGE_PASSWORD,
  CHANGE_PHONE_NUMBER,
  LOGIN_WELCOME,
  SELECT_LANGUAGE,
} from '@constants/screens';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useDeleteAccount } from './hooks/useDeleteAccount';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { useTheme } from '@styles/theme/ThemeProvider';
import { DeleteAccountAlert } from '@components/DeleteAccountAlert';
import { DeleteAccount } from '@assets/images';
import LockYellow from '@assets/images/lockYellow';
import { createStyles } from '@screens/EventsTourney/styles';
import { StyleSheet, View } from 'react-native';
import SettingIcon from '@assets/images/settingIcon';
import { unsubscribeFromInterest } from '@utils/pushNotificationUtils';
import { useConnection } from '@sendbird/uikit-react-native';

const Account = () => {
  const [deleteAccountAlertVisible, setDeleteAccountAlertVisible] =
    useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const { disconnect } = useConnection();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { deleteMyAccount, loading, data, clearDataAfterDeleteAccount } =
    useDeleteAccount();
  const { theme } = useTheme();
  const EventTourneyStyles = createStyles(theme);
  useEffect(() => {
    if (data?.message) {
      setIsDeleted(true);
      setDeleteAccountAlertVisible(true);
    }
  }, [data]);

  const handleAccountSetting = (itemName: string) => {
    const navigationRoutes = {
      'Labels.myAccount.emailAddress': CHANGE_EMAIL,
      'Labels.myAccount.changePassword': CHANGE_PASSWORD,
      'Labels.myAccount.appSettings': APP_SETTINGS,
      'Labels.myAccount.deleteMyAccount': () =>
        setDeleteAccountAlertVisible(true),
      'Labels.myAccount.addPhone': () =>
        navigate(CHANGE_PHONE_NUMBER, { title: itemName }),
      'Labels.myAccount.changePhone': () =>
        navigate(CHANGE_PHONE_NUMBER, { title: itemName }),
      'Labels.myAccount.selectLanguage': SELECT_LANGUAGE,
    };

    const route = navigationRoutes[itemName];
    if (typeof route === 'function') {
      route();
    } else if (route) {
      navigate(route);
    }
  };

  const deleteAccountConfirmation = () => {
    setDeleteAccountAlertVisible(false);
    deleteMyAccount();
  };

  const handleContinue = (buttonName: string) => {
    if (buttonName === 'Labels.myAccount.OK') {
      setDeleteAccountAlertVisible(false);
      clearDataAfterDeleteAccount();
      userData?.uuid && unsubscribeFromInterest(userData.uuid);
      logoutUser();
      disconnect();
      navigate(LOGIN_WELCOME);
    } else {
      deleteAccountConfirmation();
    }
  };

  const AccountSettingList = [
    {
      icon: <LockYellow color={theme.colors.primary} />,
      itemName: 'Labels.myAccount.changePassword',
    },
    // {
    //   icon: <LanguageIcon />, //TODO: should be for phase 2
    //   itemName: 'Labels.myAccount.language',
    // },
    {
      icon: <DeleteAccount color={theme.colors.primary} />,
      itemName: 'Labels.myAccount.deleteMyAccount',
    },
    // {
    //   icon: <SettingIcon color={theme.colors.primary} />,
    //   itemName: 'Labels.myAccount.appSettings',
    // },
    // {
    //   icon: <SettingIcon color={theme.colors.primary} />,
    //   itemName: 'Labels.myAccount.selectLanguage',
    // },
  ];

  const updatedAccountSettingList = AccountSettingList.map(item => ({
    ...item,
    itemName:
      item.itemName === 'Labels.myAccount.changePhone' && !userData?.phone
        ? 'Labels.myAccount.addPhone'
        : item.itemName,
  }));

  return (
    <View style={EventTourneyStyles.container}>
      <CommonSafeAreaView>
        <Header
          title={'Buttons.BACK'}
          goBack={goBack}
          titleStyle={[
            EventTourneyStyles.headerTitle,
            EventTourneyStyles.smallMarginLeft,
          ]}
          containerStyle={EventTourneyStyles.headerContainer}
        />
        <FlatList
          data={updatedAccountSettingList}
          style={[EventTourneyStyles.container, EventTourneyStyles.innerView]}
          renderItem={({ item }) => (
            <RenderAccountSettings
              item={item}
              handleAccountSetting={handleAccountSetting}
            />
          )}
        />
        <DeleteAccountAlert
          isDeleted={isDeleted}
          visible={deleteAccountAlertVisible}
          onHandleContinue={buttonName => handleContinue(buttonName)}
          onHandleCancel={() => setDeleteAccountAlertVisible(false)}
        />
        {loading ? (
          <View
            style={[
              StyleSheet.absoluteFill,
              EventTourneyStyles.container,
              EventTourneyStyles.loaderContainerFull,
            ]}>
            <ActivityIndicatorComponent
              visible
              withModal={false}
              style={EventTourneyStyles.loaderStyle}
              color={theme.colors.loaderColor}
            />
          </View>
        ) : null}
      </CommonSafeAreaView>
    </View>
  );
};

export default Account;
