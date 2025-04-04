import { useCallback, useState } from 'react';
import {
  FlatList,
  Linking,
  SafeAreaView,
  TouchableOpacity,
  View,
} from 'react-native';
import Superwall from '@superwall/react-native-superwall';
import { CrossIcon, DuprButton, Logout, PassportIcon } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import User from '@assets/images/user';
import Settings from '@assets/images/settings';
import Frame from '@assets/images/frame';
import PrivacyPolicy from '@assets/images/privacyPolicy';
import TermAndCondition from '@assets/images/termAndCondition';
import HelpAndSupport from '@assets/images/helpAndSupport';
import { goBack, logoutUser, navigate } from '@utils/navUtils';
import { Links } from '@constants/links';
import { styles } from './styles';
import MenuList from './MenuList';
import * as screens from '../../../constants/screens';
import { WebPageComponentProps } from '../../../types/common';
import { SuperwallTypes } from '@enums/ENUM';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { useTranslation } from 'react-i18next';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import DeviceInfo from 'react-native-device-info';
import Config from 'react-native-config';
import { isiOS } from '@constants/platform';
import CommonAlertModal from '@components/CommonAlertModal';
import Header from '@components/Header';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import MyAvailability from '@assets/images/myAvailability';
import { alertBox } from '@utils/commonUtils';

const MyAccount = () => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();

  /**
   * this is just for dev and stage build
   */
  const appVersion = DeviceInfo.getVersion();
  const buildNumber = DeviceInfo.getBuildNumber();
  const [logoutModalVisible, setLogoutModalVisible] = useState<boolean>(false);
  const envLabel = Config.ENV ?? '';
  const capitalizedEnvLabel =
    envLabel.charAt(0).toUpperCase() + envLabel.slice(1);

  // Need to disbale this for prod versions
  const finalVersion = isiOS
    ? `PickleballGo ${capitalizedEnvLabel} V${appVersion} (${buildNumber})`
    : `PickleballGo V${appVersion} (${buildNumber})`;

  const menuList = [
    { image: <MyAvailability />, label: 'Labels.myAccount.myAvailability' },
    { image: <User />, label: 'Labels.myAccount.yourProfile' },
    { image: <Settings />, label: 'Labels.myAccount.account' },
    { image: <Frame />, label: 'Labels.myAccount.subscription' },
    { image: <DuprButton />, label: 'Labels.myAccount.dupr' },
    { image: <PrivacyPolicy />, label: 'Labels.myAccount.privacyPolicy' },
    {
      image: <TermAndCondition />,
      label: 'Labels.myAccount.termAndConditions',
    },
    { image: <TermAndCondition />, label: 'Labels.myAccount.DMCA' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.help&Support' },
    { image: <Logout />, label: 'Labels.myAccount.logout' },
  ];

  const navigateToWebPage = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      alertBox({
        title: t('Labels.toast.error'),
        message: t('Labels.toast.unableToOpenURL'),
      });
    }
  };

  const _handleSuperwall = useCallback(() => {
    Superwall.shared.register(SuperwallTypes.CAMPAIGN_TRIGGER);
  }, []);
  const userRatings = useSelector(state => state?.reducer?.getUserRatingsApi);
  const { getUserRatings } = useGetUserRatings();
  const handleItemClick = async (label: string) => {
    amplitudeTrackEvent(`${t(label)} clicked`, userProps, {
      screenName: screens.MY_ACCOUNT,
    });
    switch (label) {
      case 'Labels.myAccount.yourProfile':
        navigate(screens.YOUR_PROFILE);
        break;
      case 'Labels.myAccount.account':
        navigate(screens.ACCOUNT_SETTINGS);
        break;
      case 'Labels.myAccount.subscription':
        _handleSuperwall();
        break;
      case 'Labels.myAccount.termAndConditions':
        navigateToWebPage(Links.Term_Condition_Url);
        break;
      case 'Labels.myAccount.privacyPolicy':
        navigateToWebPage(Links.Privacy_Policy_Url);
        break;
      case 'Labels.myAccount.DMCA':
        navigateToWebPage(Links.DMCA_Url);
        break;
      case 'Labels.myAccount.help&Support':
        navigate(screens.HELP_SUPPORT);
        break;
      case 'Labels.myAccount.paddlePassport':
        navigate(screens.PADDLE_PASSPORT);
        break;
      case 'Labels.myAccount.dupr':
        userRatings?.userRatings?.uuid
          ? navigate(screens.FINAL_RATINGS, { from: screens.MY_ACCOUNT })
          : navigate(screens.DUPR_CONNECTION, {
              title: Labels.ratings.Dupr,
              rightText: Labels.ratings.Help,
              from: screens.MY_ACCOUNT,
            });
        break;
      case 'Labels.myAccount.logout':
        setLogoutModalVisible(true);
        break;
      default:
        break;
    }
  };

  const handleLogOut = () => {
    setLogoutModalVisible(false);
    logoutUser();
  };

  useEffect(() => {
    userRatings?.dupr_id ? getUserRatings() : null;
  }, []);

  return (
    <CommonSafeAreaView style={styles.safeArea}>
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        disabledHeaderRight={false}
      />
      <View style={styles.container}>
        <FlatList
          style={globalStyles.marginBottom16}
          data={menuList}
          renderItem={({ item }) => MenuList(item, handleItemClick)}
          keyExtractor={item => item.label}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <View style={styles.versioncontainer}>
              <Text content={finalVersion} style={styles.versionText} />
            </View>
          }
        />

        <CommonAlertModal
          showBlurBackground
          isSheetVisible={logoutModalVisible}
          content={'Labels.myAccount.logoutMessage'}
          onPressFilledButton={handleLogOut}
          onPressTransparentButton={() => setLogoutModalVisible(false)}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default MyAccount;
