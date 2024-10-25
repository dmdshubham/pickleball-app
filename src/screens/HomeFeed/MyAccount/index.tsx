import { useCallback } from 'react';
import { FlatList, SafeAreaView, TouchableOpacity, View } from 'react-native';
import Superwall from '@superwall/react-native-superwall';
import { CrossIcon, DuprButton, PassportIcon } from '@assets/images';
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
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { useTranslation } from 'react-i18next';
import Gleap from 'react-native-gleapsdk';

const MyAccount = () => {
  const { t } = useTranslation();

  const menuList = [
    { image: <User />, label: 'Labels.myAccount.yourProfile' },
    { image: <Settings />, label: 'Labels.myAccount.account' },
    { image: <Frame />, label: 'Labels.myAccount.subscription' },
    { image: <PassportIcon />, label: 'Labels.myAccount.paddlePassport' },
    { image: <DuprButton />, label: 'Labels.myAccount.connectDupr' },
    { image: <PrivacyPolicy />, label: 'Labels.myAccount.privacyPolicy' },
    {
      image: <TermAndCondition />,
      label: 'Labels.myAccount.termAndConditions',
    },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.helpSupport' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.faq' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.news' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.featureRequest' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.reportABug' },
    { image: <HelpAndSupport />, label: 'Labels.myAccount.askAQuestion' },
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
        navigateToWebPage({
          url: Links.Term_Condition_Url,
          title: 'Labels.myAccount.termAndConditions',
        });
        break;
      case 'Labels.myAccount.privacyPolicy':
        navigateToWebPage({
          url: Links.Privacy_Policy_Url,
          title: 'Labels.myAccount.privacyPolicy',
        });
        break;
      case 'Labels.myAccount.helpSupport':
        navigate(screens.HELP_SUPPORT);
        break;
      case 'Labels.myAccount.paddlePassport':
        navigate(screens.PADDLE_PASSPORT);
        break;
      case 'Labels.myAccount.connectDupr':
        userRatings?.userRatings?.uuid
          ? navigate(screens.FINAL_RATINGS, { from: screens.MY_ACCOUNT })
          : navigate(screens.DUPR_CONNECTION, {
              title: Labels.ratings.Dupr,
              rightText: Labels.ratings.Help,
              from: screens.MY_ACCOUNT,
            });
        break;
      case 'Labels.myAccount.faq':
        Gleap.openHelpCenter(false);
        break;
      case 'Labels.myAccount.news':
        Gleap.openNews(false);
        break;

      case 'Labels.myAccount.featureRequest':
        Gleap.startClassicForm('featurerequests', false);
        break;

      case 'Labels.myAccount.reportABug':
        Gleap.startClassicForm('bugreporting', true);
        break;
      case 'Labels.myAccount.askAQuestion':
        Gleap.startClassicForm('70c177fe9c19915aef12We', false);
        break;

      default:
        break;
    }
  };

  const logOutConfirmation = () => {
    alertBox({
      title: t('Labels.myAccount.logout'),
      message: t('Labels.myAccount.logoutMessage'),
      cancel: true,
      onOkClick: () => logoutUser(),
    });
  };

  useEffect(() => {
    userRatings?.dupr_id ? getUserRatings() : null;
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.crossIconStyle} onPress={goBack}>
          <CrossIcon />
        </TouchableOpacity>
        <Text
          content={'Labels.myAccount.myAccount'}
          style={[globalStyles.primaryText, styles.marginBottom56]}
        />
        <FlatList
          style={globalStyles.marginBottom16}
          data={menuList}
          renderItem={({ item }) => MenuList(item, handleItemClick)}
          keyExtractor={item => item.label}
        />
        <Button
          onPress={logOutConfirmation}
          width={Percentages.percent95}
          title={'Labels.myAccount.logout'}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          style={globalStyles.marginBottom16}
        />
      </View>
    </SafeAreaView>
  );
};

export default MyAccount;
