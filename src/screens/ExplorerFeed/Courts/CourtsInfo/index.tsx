import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import Header from '@components/Header';
import { courtTabId, TabId } from '@screens/BracketBuilder/types';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, navigate, pop } from '@utils/navUtils';
import { useEffect, useState } from 'react';
import { BackHandler, Share, View } from 'react-native';
import {
  CourtDetailLink,
  tabsForCourtInfo,
} from '../../../../data/DummyDataList';
import CourtDetail from './CourtDetails';
import { CourtDetailTabsEnum } from '@enums/ENUM';
import Text from '@components/Text';
import * as screens from '@constants/screens';
import { CourtsInfoRouteParams } from '../types';
import { RouteProp, useRoute } from '@react-navigation/native';
import CourtEdit from '@assets/images/courtEdit';
import {
  CountInt,
  Fonts,
  FontSizes,
  FontWeight,
  Height,
  PAYWALL_OFFERINGS,
  Spacing,
  Timeout,
  Width,
} from '@constants/common';
import { Labels } from '@constants/labels';
import ShareIconNew from '@assets/images/shareIconNew';
import { usePaywall } from '@hooks/usePaywall';
import NoCourtIcon from '@assets/images/court/noCourt';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import globalStyles from '@styles/globalStyles';
import { useTinyUrl } from '@redux/hooks/useTinyUrl';
import { clearShareUrl } from '@redux/reducers/tinyUrlSlice';
import { t } from 'i18next';
import { isAndroid } from '@constants/platform';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { createStyles } from './styles';
import CourtSchedule from '../CourtSchedule';
import { isGuestUser } from '@utils/authRoles';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';

const CourtsInfo = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const route =
    useRoute<RouteProp<{ params: CourtsInfoRouteParams }, 'params'>>();
  const {
    courtId,
    isBack,
    routeFrom,
    courtName,
    isCourtPublic,
    isClub,
    isFavorite = false,
  } = route.params;
  const { triggerPaywall, isSubscribed } = usePaywall();
  const [chatId, setChatId] = useState('');
  const [isUserCheckedIn, setIsUserCheckedIn] = useState('');

  const dispatch = useDispatch();
  const { generateTinyUrl, shareUrl } = useTinyUrl();
  const isGuestLogin = isGuestUser();
  const { userData } = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );

  const hasUnlimitedAccess = !!userData?.role_permissions?.GAME_MAKER_ADMIN;
  const userName = `${userData?.first_name} ${userData?.last_name}`;

  const handlePaywallAndChat = async () => {
    const didSubscribe = await triggerPaywall({
      offeringKey: PAYWALL_OFFERINGS.CHAT,
      onAlreadySubscribed: () => {
        navigate(screens.GROUP_CHANNEL, { channelUrl: chatId });
      },
      onClose: () => {
        // handle logic for when the usr closes the paywall
      },
    });

    if (didSubscribe) {
      navigate(screens.GROUP_CHANNEL, { channelUrl: chatId });
    }
  };

  const [activeTabId, setActiveTabId] = useState<courtTabId>('details');
  const handleTabPress = (tabId: CourtDetailTabsEnum) => {
    if (tabId === CourtDetailTabsEnum.chat) {
      if (isGuestLogin) {
        ShowGlobalSignUpModal();
        return;
      }
      if (isSubscribed) {
        navigate(screens.GROUP_CHANNEL, {
          channelUrl: chatId,
        });
      } else {
        handlePaywallAndChat();
      }
    } else {
      setActiveTabId(tabId);
    }
  };

  const [isEditEnable, setIsEditEnable] = useState(false);
  const [isShareEnable, setIsShareEnable] = useState(false);

  const renderTabContent = () => {
    switch (activeTabId) {
      case CourtDetailTabsEnum.details:
        return (
          <CourtDetail
            activeTabId={activeTabId}
            setChatId={setChatId}
            setIsEditEnable={setIsEditEnable}
            setIsShareEnable={setIsShareEnable}
            setIsUserCheckedIn={setIsUserCheckedIn}
            markFavorite={isFavorite}
          />
        );
      case CourtDetailTabsEnum.schedule:
        return (
          <CourtSchedule
            courtId={courtId}
            setIsEditEnable={setIsEditEnable}
            setIsShareEnable={setIsShareEnable}
            activeTabId={activeTabId}
          />
        );
      case CourtDetailTabsEnum.chat:
        return (
          <View style={styles.contentContainer}>
            <Text
              fontSize={FontSizes.fontLarge2}
              lineHeight={Spacing.xLarge3}
              fontFamily={Fonts.workSansMedium}
              fontWeight={FontWeight.semiBold}
              // content={`t(Labels.addCourt.noChatAccess)`}
              content="Labels.addCourt.noChatAccess"
            />
            <NoCourtIcon />
          </View>
        );
      default:
        return null;
    }
  };

  const handleBack = () => {
    if (isBack && activeTabId === CourtDetailTabsEnum.details) {
      goBack();
    } else if (activeTabId === CourtDetailTabsEnum.details) {
      if (routeFrom === screens.MANAGE_COURT) {
        navigate(screens.ADD_COURT_NAVIGATOR, {
          screen: screens.MANAGE_COURT,
        });
      } else if (routeFrom === screens.SCRAMBLE_BASIC_INFO) {
        navigate(screens.SCRAMBLE_BASIC_INFO, {
          isEdit: false,
          gameFormatId: '',
          routeFrom: '',
          bracket_format_id: CountInt.count4,
        });
      } else if (routeFrom === screens.RECORD_GAME_SCREEN) {
        navigate(screens.RECORD_GAME_SCREEN, {});
      } else {
        navigate(screens.GAME_FEED);
        setTimeout(() => {
          navigate(screens.EXPLORE_FEED, {
            tabName: Labels.exploreScreen.CourtAndClub,
          });
        }, Timeout.timeout0);
      }
    } else {
      setActiveTabId(CourtDetailTabsEnum.details);
    }
  };
  const handleShare = async () => {
    generateTinyUrl({ url: `${CourtDetailLink}${courtId}` });
  };
  useEffect(() => {
    const shareLink = async () => {
      if (shareUrl) {
        const clubOrCourt = `${isClub ? 'club' : 'court'}`;
        const baseMessage = `${t('ShareTexts.shareCourt', { userName: userName })}`;
        const courtSpecificMessage = isCourtPublic
          ? courtName
          : `${t('ShareTexts.sharePrivateCourt')} ${clubOrCourt}`;
        let shareMessageWithLink = `${baseMessage} ${courtSpecificMessage}\n`;
        if (isAndroid) {
          shareMessageWithLink += shareUrl;
        }
        try {
          const result = await Share.share({
            message: shareMessageWithLink,
            url: shareUrl,
          });
          dispatch(clearShareUrl());
        } catch { }
      }
    };

    shareLink();
  }, [shareUrl]);

  useEffect(() => {
    const onBackPress = () => {
      handleBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress,
    );

    return () => backHandler.remove();
  }, []);

  return (
    <CommonSafeAreaView>
      <Header
        goBack={handleBack}
        title={'Buttons.BACK'}
        rightElement={
          (isShareEnable || hasUnlimitedAccess) && (
            <View style={styles.iconBg}>
              <ShareIconNew
                color={theme.colors.textInActive}
                width={Width.width20}
                height={Height.height20}
              />
            </View>
          )
        }
        onPressRightText={handleShare}
        otherElement={
          !isGuestLogin &&
          (isEditEnable || hasUnlimitedAccess) && (
            <View style={[styles.editCourtIcon, styles.iconBg]}>
              <CourtEdit colors={theme.colors.textInActive} />
            </View>
          )
        }
        onPressOtherElement={() => {
          navigate(screens.ADD_COURT_NAVIGATOR, {
            screen: screens.ADD_NEW_COURT,
            params: { isEdit: true, courtId: courtId, routeFrom: routeFrom },
          });
        }}
      />

      <View style={styles.tabContainer}>
        <TabWithIconAndCalendar
          tabs={tabsForCourtInfo}
          onTabPress={handleTabPress}
          activeTabId={activeTabId}
        />
      </View>
      {renderTabContent()}
    </CommonSafeAreaView>
  );
};

export default CourtsInfo;
