import { useCallback, useState, useEffect } from 'react';
import { FlatList, View } from 'react-native';
import Superwall from '@superwall/react-native-superwall';
import { Logout } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import User from '@assets/images/user';
import Settings from '@assets/images/settings';
import Frame from '@assets/images/frame';
import PrivacyPolicy from '@assets/images/privacyPolicy';
import TermAndCondition from '@assets/images/termAndCondition';
import HelpAndSupport from '@assets/images/helpAndSupport';
import { goBack, logoutUser, navigate } from '@utils/navUtils';
import { Links } from '@constants/links';
import { createStyles } from './styles';
import MenuList from './MenuList';
import * as screens from '../../../constants/screens';
import { WebPageComponentProps } from '../../../types/common';
import { SuperwallTypes } from '@enums/ENUM';
import { useSelector } from 'react-redux';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { useTranslation } from 'react-i18next';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import CommonAlertModal from '@components/CommonAlertModal';
import Header from '@components/Header';
import { finalVersion } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useConnection } from '@sendbird/uikit-react-native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { unsubscribeFromInterest } from '@utils/pushNotificationUtils';
import { RootState } from '@redux/store';

const MyAccount = () => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const [logoutModalVisible, setLogoutModalVisible] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { disconnect } = useConnection();
  const { userData } = useSelector(
      (state: RootState) => state?.reducer?.getUserDetails,
  );
  const hasUnlimitedAccess = userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;


  const menuList = [
  {
    image: <User color={theme.colors.primary} />,
    label: 'Labels.myAccount.yourProfile',
  },
  {
    image: <Settings color={theme.colors.primary} />,
    label: 'Labels.myAccount.account',
  },
  ...(!hasUnlimitedAccess
    ? [
        {
          image: <Frame color={theme.colors.primary} />,
          label: 'Labels.myAccount.subscription',
        },
      ]
    : []),
  {
    image: <PrivacyPolicy color={theme.colors.primary} />,
    label: 'Labels.myAccount.privacyPolicy',
  },
  {
    image: <TermAndCondition color={theme.colors.primary} />,
    label: 'Labels.myAccount.termAndConditions',
  },
  {
    image: <TermAndCondition color={theme.colors.primary} />,
    label: 'Labels.myAccount.DMCA',
  },
  {
    image: <HelpAndSupport color={theme.colors.primary} />,
    label: 'Labels.myAccount.help&Support',
  },
  {
    image: <Logout color={theme.colors.primary} />,
    label: 'Labels.myAccount.logout',
  },
];

  const navigateToWebPage = ({ url, title }: WebPageComponentProps) => {
    navigate(screens.WEBVIEW, {
      url,
      title,
    });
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
        navigate(screens.SUBSCRIPTION);
        break;
      case 'Labels.myAccount.termAndConditions':
        navigateToWebPage({
          url: Links.Term_Condition_Url,
          title: 'Buttons.BACK',
        });
        break;
      case 'Labels.myAccount.privacyPolicy':
        navigateToWebPage({
          url: Links.Privacy_Policy_Url,
          title: 'Buttons.BACK',
        });
        break;
      case 'Labels.myAccount.help&Support':
        navigate(screens.HELP_SUPPORT, { isForReportUser: false });
        break;
      case 'Labels.myAccount.paddlePassport':
        navigate(screens.PADDLE_PASSPORT);
        break;
      case 'Labels.myAccount.dupr':
        navigate(screens.DUPR_CONNECTION, {
          title: Labels.ratings.Dupr,
          rightText: Labels.ratings.Help,
          from: screens.MY_ACCOUNT,
        });
        break;
      case 'Labels.myAccount.DMCA':
        navigateToWebPage({ url: Links.DMCA_Url, title: 'Buttons.BACK' });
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
    unsubscribeFromInterest();
    setTimeout(() => {
      setIsLoading(true);
      disconnect();
      logoutUser();
    }, 500);
  };

  useEffect(() => {
    userRatings?.dupr_id ? getUserRatings() : null;
    return () => setIsLoading(false);
  }, []);

  useEffect(() => {});

  return (
    <CommonSafeAreaView>
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        disabledHeaderRight={false}
      />
      <Text content={'Settings'} style={styles.headerStyle} />

      <View style={styles.pageContainer}>
        <FlatList
          contentContainerStyle={styles.listContent}
          data={menuList}
          renderItem={({ item }) => (
            <MenuList item={item} handleItemClick={handleItemClick} />
          )}
          keyExtractor={item => item.label}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.versionContainer}>
          <Text content={finalVersion} style={styles.versionText} />
        </View>
        <ActivityIndicatorComponent visible={isLoading} />
        <CommonAlertModal
          showBlurBackground
          filledButtonTitle={'Buttons.YES'}
          isSheetVisible={logoutModalVisible}
          content={'Labels.myAccount.logoutMessage'}
          onPressFilledButton={handleLogOut}
          disableOutsideClick={true}
          onPressTransparentButton={() => setLogoutModalVisible(false)}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default MyAccount;
