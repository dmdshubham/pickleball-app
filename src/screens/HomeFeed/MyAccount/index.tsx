import { useCallback } from 'react';
import { FlatList, SafeAreaView, TouchableOpacity, View } from 'react-native';
import Superwall from '@superwall/react-native-superwall'
import { CrossIcon, PassportIcon } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import User from '@assets/images/user';
import Settings from '@assets/images/settings';
import Frame from '@assets/images/frame';
import PrivacyPolicy from '@assets/images/privacyPolicy';
import TermAndCondition from '@assets/images/termAndCondition';
import HelpAndSupport from '@assets/images/helpAndSupport';
import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { alertBox } from '@utils/commonUtils';
import { goBack, logoutUser, navigate } from '@utils/navUtils';
import { Links } from '@constants/links';
import { styles } from './styles';
import MenuList from './MenuList';
import * as screens from '../../../constants/screens';
import { WebPageComponentProps } from '../../../types/common';
import { SuperwallTypes } from '@enums/ENUM';

const MyAccount = () => {
  const {
    myAccount,
    yourProfile,
    account,
    logout,
    subscription,
    privacyPolicy,
    termAndConditions,
    helpSupport,
    deleteYourAccount,
    logoutMessage,
    paddlePassport,
  } = Labels.myAccount;
  const menuList = [
    { image: <User />, label: yourProfile },
    { image: <Settings />, label: account },
    { image: <Frame />, label: subscription },
    { image: <PassportIcon />, label: paddlePassport },
    { image: <PrivacyPolicy />, label: privacyPolicy },
    { image: <TermAndCondition />, label: termAndConditions },
    { image: <HelpAndSupport />, label: helpSupport },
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

  const handleItemClick = async (label: string) => {
    switch (label) {
      case yourProfile:
        navigate(screens.YOUR_PROFILE);
        break;
      case account:
        navigate(screens.ACCOUNT_SETTINGS);
        break;
      case subscription:
        _handleSuperwall();
        break;
      case termAndConditions:
        navigateToWebPage({
          url: Links.Term_Condition_Url,
          title: Labels.myAccount.termAndConditions,
        });
        break;
      case privacyPolicy:
        navigateToWebPage({
          url: Links.Privacy_Policy_Url,
          title: Labels.myAccount.privacyPolicy,
        });
        break;
      case helpSupport:
        navigate(screens.HELP_SUPPORT);
        break;
      case paddlePassport:
        navigate(screens.PADDLE_PASSPORT);
        break;
      default:
        break;
    }
  };

  const logOutConfirmation = () => {
    alertBox({
      title: logout,
      message: logoutMessage,
      cancel: true,
      onOkClick: () => logoutUser(),
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.crossIconStyle} onPress={goBack}>
          <CrossIcon />
        </TouchableOpacity>
        <Text
          content={myAccount}
          style={[globalStyles.primaryText, styles.marginBottom56]}
        />
        <FlatList
          data={menuList}
          renderItem={({ item }) => MenuList(item, handleItemClick)}
          keyExtractor={item => item.label}
        />
        <Button
          onPress={logOutConfirmation}
          width={Percentages.percent95}
          title={logout}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
        />
        <TouchableOpacity
          style={[
            globalStyles.marginTop16,
            globalStyles.marginBottom40,
            styles.deleteAccountView,
          ]}>
          <Text content={deleteYourAccount} style={styles.deleteAccountTxt} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default MyAccount;
