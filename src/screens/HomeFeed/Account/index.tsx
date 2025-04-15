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
import ModalView from '@components/ModalView';
import { DeleteAccountAlert } from '@components/DeleteAccountAlert';
import { DeleteAccount } from '@assets/images';
import LockYellow from '@assets/images/lockYellow';
import { EventTourneyStyles } from '@screens/EventsTourney/styles';
import { View } from 'react-native';
import LanguageIcon from '@assets/images/languageIcon';

const Account = () => {
  const [deleteAccountAlertVisible, setDeleteAccountAlertVisible] =
    useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { deleteMyAccount, loading, data, clearDataAfterDeleteAccount } =
    useDeleteAccount();
  const { theme } = useTheme();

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
      'Labels.myAccount.language': SELECT_LANGUAGE,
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
      logoutUser();
      navigate(LOGIN_WELCOME);
    } else {
      deleteAccountConfirmation();
    }
  };

  const AccountSettingList = [
    // {
    //   icon: <Mail color={theme.colors.primary} />,
    //   itemName: 'Labels.myAccount.emailAddress',
    // },
    // {
    //   icon: <Phone color={theme.colors.primary} />,
    //   itemName: 'Labels.myAccount.changePhone',
    // }, // both options commented as of now due to new figma design, in future we will use those options on another screens.
    {
      icon: <LockYellow color={theme.colors.primary} />,
      itemName: 'Labels.myAccount.changePassword',
    },
    // {
    //   icon: (
    //     <Settings
    //       color={theme.colors.primary}
    //       width={IconSize.large2}
    //       height={IconSize.large2}
    //     />
    //   ),
    //   itemName: 'Labels.myAccount.appSettings',
    // },
    {
      icon: <LanguageIcon />,
      itemName: 'Labels.myAccount.language',
    },
    {
      icon: <DeleteAccount color={theme.colors.primary} />,
      itemName: 'Labels.myAccount.deleteMyAccount',
    },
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
      <CommonSafeAreaView style={EventTourneyStyles.container}>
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
        <ModalView
          showBlurBackground={true}
          visible={deleteAccountAlertVisible}>
          <DeleteAccountAlert
            isDeleted={isDeleted}
            onHandleContinue={buttonName => handleContinue(buttonName)}
            onHandleCancel={() => setDeleteAccountAlertVisible(false)}
          />
        </ModalView>

        {loading ? (
          <View
            style={[
              EventTourneyStyles.container,
              EventTourneyStyles.loaderContainer,
            ]}>
            <ActivityIndicatorComponent visible withModal={false} />
          </View>
        ) : null}
      </CommonSafeAreaView>
    </View>
  );
};

export default Account;
