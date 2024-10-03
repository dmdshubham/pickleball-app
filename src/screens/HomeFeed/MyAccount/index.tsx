import { CrossIcon } from '@assets/images';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import { FlatList, SafeAreaView, TouchableOpacity, View } from 'react-native';
import User from '@assets/images/user';
import Settings from '@assets/images/settings';
import { styles } from './styles';
import MenuList from './MenuList';
import { useUserRole } from '@utils/authRoles';
import Frame from '@assets/images/frame';
import PrivacyPolicy from '@assets/images/privacyPolicy';
import TermAndCondition from '@assets/images/termAndCondition';
import HelpAndSupport from '@assets/images/helpAndSupport';
import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { alertBox } from '@utils/commonUtils';
import { goBack, navigate } from '@utils/navUtils';
import * as screens from '../../../constants/screens';
import { Links } from '@constants/links';
import { removeToken } from '@utils/storageUtils';
import { useDispatch } from 'react-redux';
import { removeUserToken } from '@redux/reducers/authStackSlice';
import { unAuthUser } from '@redux/reducers/authRoles';
import { removeAuthData } from '@redux/reducers/authSlice';
import { clearUserState } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import { persistor } from '@redux/store';
import { WebPageComponentProps } from '@types/common';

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
  } = Labels.myAccount;
  const menuList = [
    { image: <User />, label: yourProfile },
    { image: <Settings />, label: account },
    { image: <Frame />, label: subscription },
    { image: <PrivacyPolicy />, label: privacyPolicy },
    { image: <TermAndCondition />, label: termAndConditions },
    { image: <HelpAndSupport />, label: helpSupport },
  ];
  const dispatch = useDispatch();

  const navigateToWebPage = ({ url, title }: WebPageComponentProps) => {
    navigate(screens.WEBVIEW, {
      url,
      title,
    });
  };

  const handleItemClick = async (label: string) => {
    switch (label) {
      case yourProfile:
        navigate(screens.YOUR_PROFILE);
        break;
      case account:
        navigate(screens.ACCOUNT_SETTINGS);
        break;
      case subscription:
        navigate(screens.SUBSCRIPTION);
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
    }
  };

  const logOutConfirmation = () => {
    alertBox({
      title: logout,
      message: logoutMessage,
      cancel: true,
      onOkClick: () => {
        removeToken();
        dispatch(removeUserToken());
        dispatch(unAuthUser());
        dispatch(removeAuthData());
        dispatch(clearUserState());
        persistor.purge();
      },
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
