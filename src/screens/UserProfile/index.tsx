import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Text from '@components/Text';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack, navigate, push, replace, reset } from '@utils/navUtils';
import { CHAT_USER_DEFAULT_PIC, QrScanIcon } from '@assets/images';
import { UserProfileLink } from '../../data/DummyDataList';
import { DeepLinkType } from '@enums/ENUM';
import { useTranslation } from 'react-i18next';
import { useIsFocused, useRoute } from '@react-navigation/native';
import useGetUserProfile from '@redux/hooks/useGetUserProfile';
import {
  BorderWidth,
  ButtonRole,
  ChatEnum,
  Color,
  CountInt,
  FlexDirection,
  Height,
  Percentages,
  Spacing,
  Thickness,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  MY_ACCOUNT,
  USER_PROFILE,
  SET_STATUS_NAVIGATOR,
  BLOCKED_LIST,
  DUPR_CONNECTION,
  GAME_FEED,
  FRIENDS,
  PENDING_RESULTS,
  EXPLORE_FEED,
  USER_PROFILE_OTHER,
  GAME_DETAILS,
  GHOST_MODE,
  MY_GROUPS,
  HELP_SUPPORT,
} from '@constants/screens';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  checkIsLoginUser,
  finalVersion,
  fixUserDuprRating,
  getStatusNameById,
  getUserAddress,
  getUserStatusColor,
} from '@utils/commonUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useDispatch, useSelector } from 'react-redux';
import { ShareQRCode } from '@components/ShareQRCode';
import { ScanQRCode } from '@components/ScanQRCode';
import CommonAlertModal from '@components/CommonAlertModal';
import { AppDispatch, RootState } from '@redux/store';
import { ShowGlobalToast } from '@utils/toastProvider';
import { Labels } from '@constants/labels';
import RightChevron from '@assets/images/rightChevron';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import AdvertiseView from '@screens/HomeFeed/AdvertiseView';
import {
  DuprMenuItem,
  MenuItem,
  MenuOptionItem,
  SettingItem,
} from './MenuItems';
import Button from '@components/Button';
import DuprLogoNew from '@assets/images/duprLogoNew';
import SettingIcon from '@assets/images/settingIcon';
import ShowQRIcon from '@assets/images/showQRIcon';
import ScanQRIcon from '@assets/images/scanQRIcon';
import BlockedAccountIcon from '@assets/images/blockedAccountIcon';
import ShareIconNew from '@assets/images/shareIconNew';
import DuprDoublesIcon from '@assets/images/duprDoublesIcon';
import DuprSinglesIcon from '@assets/images/duprSinglesIcon';
import DuprSkinySinglesIcon from '@assets/images/duprSkinySinglesIcon';
import moment from 'moment';
import ComingSoonModal from '@components/ComingSoonModal';
import ShareLinkModal from './component/ShareLinkModal';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import * as screens from '@constants/screens';
import { useMyProfileLink } from './hooks/useProfileShareUrl';
import globalStyles from '@styles/globalStyles';
import { clearProfileLink } from './reducers/generateMyProfileLinkSlice';
import { useTheme } from '@styles/theme/ThemeProvider';

const UserProfile = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const route = useRoute();
  const userId = route?.params?.userId || userData?.uuid;
  const isLoggedinUser = checkIsLoginUser(route?.params?.userId);
  const [showIndicator, setShowIndicator] = useState<boolean>(false);
  const isBackFromMyGame = route?.params?.isBackFromMyGame;

  const { loading, userData, getUserProfileDetails } = useGetUserProfile();
  const [data, setData] = useState(userData);
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );

  const [showMyQRCode, setShowMyQRCode] = useState<boolean>(false);
  const [showScanQRCode, setShowScanQRCode] = useState<boolean>(false);
  const [QrScannedValue, setQrScannedValue] = useState<string>('');
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [shareModal, setShareModal] = useState<boolean>(false);
  const [duprId, setDuprId] = useState<string | null>(null);
  const [duprSingles, setDuprSingles] = useState<number | null>(null);
  const [duprDoubles, setDuprDoubles] = useState<number | null>(null);
  const [duprSkinnySinglesRating, setDuprSkinnySinglesRating] = useState<
    number | null
  >(null);
  const [isComingSoonVisible, setIsComingSoonVisible] =
    useState<boolean>(false);
  const [userStatus, setUserStatus] = useState<string>('');
  const [successJoinGameContent, setSuccessJoinGameContent] =
    useState<string>('');
  const [joinedGameResponse, setJoinedGameResponse] = useState();
  const { getMyProfileLink, shareProfileUrl } = useMyProfileLink();
  const { customerInfo } = useRevenueCatHook();
  const activeSubscriptions = customerInfo?.activeSubscriptions || [];
  const isSubscribed = activeSubscriptions.length > 0;
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const hasUnlimitedAccess =
    userData?.role_permissions?.GAME_MAKER_UNLIMITED_ACCESS;

  useEffect(() => {
    if (userId && !isLoggedinUser) {
      replace(USER_PROFILE_OTHER, {
        userId: userId,
      });
    }
  }, []);

  useEffect(() => {
    if (isLoggedinUser) {
      setUserStatus(getStatusNameById(status));
    } else {
      setUserStatus(getStatusNameById(data?.user_status?.status));
    }
  }, [status, data]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (data) {
      setDuprId(data?.dupr_id);
      setDuprSingles(
        fixUserDuprRating(
          data?.dupr_singles ? data?.dupr_singles : data?.self_skill_singles?.title,
        ),
      );
      setDuprDoubles(
        fixUserDuprRating(
          data?.dupr_doubles ? data?.dupr_doubles : data?.self_skill_doubles?.title,
        ),
      );
      setDuprSkinnySinglesRating(
        fixUserDuprRating(
          data?.skinny_singles_rating
            ? data?.skinny_singles_rating
            : data?.self_skill_skinny_singles?.title,
        ),
      );
    }
  }, [data]);
  const { getUserDetailAPI } = useGetUserDetails();

  useEffect(() => {
    if (isFocused) {
      getUserDetailAPI();
    }
  }, [isFocused]);

  useEffect(() => {
    if (JSON.stringify(userData) !== JSON.stringify(data)) {
      setData(userData);
    }
  }, [userData]);
  useEffect(() => {
    let id = '';
    if (userId) {
      id = userId;
    } else {
      id = userData?.uuid;
    }
    id && getUserProfileDetails(id);
  }, [isFocused, userId]);

  useEffect(() => {
    if (shareProfileUrl && isFocused) {
      setShareModal(true);
    }
  }, [shareProfileUrl]);

  const onPressShare = async () => {
    getMyProfileLink();
  };

  const onCloseShare = () => {
    dispatch(clearProfileLink());
  };

  const onPressBlockedAccount = () => {
    navigate(BLOCKED_LIST);
  };

  const onPressSetting = () => {
    navigate(MY_ACCOUNT);
  };

  const handleEditPofile = () => {
    navigate(MY_ACCOUNT);
  };

  const handleQRCode = () => {
    setShowMyQRCode(true);
  };

  const handleScanQRCode = () => {
    setShowMyQRCode(false);
    setShowScanQRCode(true);
  };

  const _handleQrValue = (val?: string) => {
    if (val) {
      setQrScannedValue(val);
      if (val.includes(DeepLinkType.userProfile)) {
        const idMatch = val.match(/id=([^&]+)/);
        if (idMatch && idMatch[CountInt.count1]) {
          const id = idMatch[CountInt.count1];
          //TODO: THIS IS TEMPORARY SOLUTION FOR THIS LOADER ISSUE ON IOS DEVICES
          setTimeout(() => {
            push(USER_PROFILE, { userId: id });
          }, Timeout.timeout100);
        }
      } else {
        setTimeout(() => {
          ShowGlobalToast(
            'Alert.invalidQrScan',
            ToastEnumType.error,
            Timeout.timeout0,
            ToastEnumType.modal,
          );
        }, Timeout.timeout100);
      }
      // TODO : THIS QR CODES HAS BEEN REMOVED FOR JOIN CHAT AND GAMES ITS ONLY AVAILABLE FOR ADD FRIEND. REMOVE THIS CODE ONE GET THE CONFIRMATION.
      // else if (val.includes(DeepLinkType.joinGame)) {
      //   setShowIndicator(true);
      //   const gameJoinCode = val.replace(GameInviteLink, '');
      //   dispatch(joinGame(gameJoinCode))
      //     .then(response => {
      //       if (response?.meta?.requestStatus === Status.FULLFILLED) {
      //         ShowGlobalToast(
      //           response?.payload?.response?.message,
      //           ToastEnumType.success,
      //           Durations.High,
      //           ToastEnumType.modal,
      //         );
      //       }
      //     })
      //     .finally(() => setShowIndicator(false));
      // } else if (val.includes(DeepLinkType.joinGroup)) {
      //   const groupJoinCode = val.replace(GroupInviteLink, '');
      //   setShowIndicator(true);
      //   dispatch(joinGroup(groupJoinCode))
      //     .then(response => {
      //       if (response?.meta?.requestStatus === Status.FULLFILLED) {
      //         ShowGlobalToast(
      //           'Alert.groupJoinedMessage',
      //           ToastEnumType.success,
      //           Durations.High,
      //           ToastEnumType.modal,
      //         );
      //       }
      //     })
      //     .finally(() => setShowIndicator(false));
      // } else if (val.includes(DeepLinkType.joinCourt)) {
      //   const courtJoinCode = val.replace(CourtInviteLink, '');
      //   setShowIndicator(true);
      //   dispatch(joinCourtById(courtJoinCode))
      //     .then(response => {
      //       if (response?.meta?.requestStatus === Status.FULLFILLED) {
      //         ShowGlobalToast(
      //           response.payload?.message,
      //           ToastEnumType.success,
      //           Durations.High,
      //           ToastEnumType.modal,
      //         );
      //       }
      //     })
      //     .finally(() => setShowIndicator(false));
      // } else if (val.includes(DeepLinkType.pickupGame)) {
      //   const gameIdMatch = val.match(/gameId=([^&]+)/);
      //   const gameDayIdMatch = val.match(/gameDayId=([^&]+)/);
      //   const invitedByMatch = val.match(/invited_by=([^&]+)/);

      //   const gameId = gameIdMatch?.[CountInt.count1];
      //   const gameDayId = gameDayIdMatch?.[CountInt.count1];
      //   const invitedBy = invitedByMatch?.[CountInt.count1];
      //   if (gameId && gameDayId && invitedBy) {
      //     setShowIndicator(true);
      //     dispatch(
      //       joinPickupGame({
      //         gameId: gameId,
      //         gameDayId: gameDayId,
      //         invitedBy: invitedBy,
      //       }),
      //     )
      //       .then(res => {
      //         if (res.meta.requestStatus === Status.FULLFILLED) {
      //           let ScanQRRes = res.payload as ScanQrResponseTypes;
      //           setJoinedGameResponse(res.payload);
      //           ScanQRRes.next_game_day.is_waiting
      //             ? setSuccessJoinGameContent(
      //                 'Labels.brackets.playingListIsFull',
      //               )
      //             : setSuccessJoinGameContent(
      //                 'Labels.brackets.addedToPlayingList',
      //               );
      //           setTimeout(() => {
      //             setShowSuccessModal(true);
      //           }, Timeout.timeout1Sec);
      //         }
      //       })
      //       .finally(() => setShowIndicator(false));
      //   }
      // }
    }
  };

  const getIcon = (item: string, extraStyle?: object) => {
    if (item === 'Labels.setStatus.Resting') {
      return <Resting extraStyle={extraStyle} />;
    } else if (item === 'Labels.setStatus.LookingToPlay') {
      return <LookingToPlay extraStyle={extraStyle} />;
    } else if (item === 'Labels.setStatus.OnTheCourts') {
      return <OnTheCourt extraStyle={extraStyle} />;
    }
  };

  const getUserFullName = () => {
    return `${data?.first_name ?? ''}${data?.middle_name ? ' ' + data?.middle_name : ''} ${data?.last_name ?? ''} ${data?.name_suffix ?? ''}`;
  };

  const handleClose = () => {
    navigate(GAME_DETAILS, {
      gameId: joinedGameResponse?.next_game_day?.PickupGameUUID,
      isOrganizer: false,
      gameDayId: joinedGameResponse?.next_game_day?.UUID,
    });
    setShowSuccessModal(false);
  };
  return (
    <CommonSafeAreaView>
      <Header
        goBack={() => {
          isBackFromMyGame
            ? navigate(screens.HOME_FEED, { screens: screens.HOME_FEED })
            : goBack();
        }}
        title={t('Buttons.BACK')}
        titleStyle={styles.headerTitle}
        containerStyle={[
          styles.headerContainer,
          !theme?.dark
            ? {
                borderBottomWidth: BorderWidth.small1,
                borderColor: Color.textLight,
              }
            : null,
        ]}
        disabledHeaderRight={false}
        onPressRightText={() => onPressSetting()}
      />
      <View style={styles.subContainer}>
        {isLoggedinUser ? (
          <ScrollView>
            <View style={styles.semiContainer}>
              <View>
                <View style={styles.mainProfileRow}>
                  <TouchableOpacity
                    onPress={() => {
                      navigate(screens.YOUR_PROFILE);
                    }}
                    style={styles.profileNameColumn}>
                    <Image
                      source={
                        data?.profile_image
                          ? { uri: data?.profile_image }
                          : CHAT_USER_DEFAULT_PIC
                      }
                      style={[
                        styles.profileImageView,
                        { borderColor: getUserStatusColor(userStatus, theme) },
                      ]}
                    />
                    <Text
                      content={getUserFullName()}
                      numberOfLines={CountInt.count2}
                      style={[
                        styles.userNameFont,
                        { marginTop: Spacing.medium1 },
                      ]}
                    />
                  </TouchableOpacity>

                  <View style={styles.statusAgeColumn}>
                    <TouchableOpacity
                      style={[
                        styles.statusViewContainer,
                        {
                          backgroundColor: getUserStatusColor(
                            userStatus,
                            theme,
                          ),
                        },
                      ]}
                      disabled={!isLoggedinUser}
                      onPress={() => navigate(SET_STATUS_NAVIGATOR)}>
                      {getIcon(userStatus, styles.iconPosition)}
                      <Text
                        content={userStatus}
                        style={styles.userStatus}
                        color={
                          userStatus === 'Labels.setStatus.Resting'
                            ? Color.white
                            : theme.colors.background
                        }
                      />
                      {isLoggedinUser ? (
                        <RightChevron
                          color={
                            userStatus === 'Labels.setStatus.Resting'
                              ? Color.white
                              : theme.colors.background
                          }
                          size={Height.height14}
                        />
                      ) : null}
                    </TouchableOpacity>

                    {isLoggedinUser || data?.display_age_consent ? (
                      <Text
                        content={
                          data?.dob
                            ? `(${moment().diff(moment(data?.dob), 'years')})`
                            : ''
                        }
                        style={[styles.userCountFont, { marginTop: 20 }]}
                      />
                    ) : null}
                  </View>
                </View>

                <View style={[styles.addressContainer, { marginTop: 0 }]}>
                  <Text
                    content={getUserAddress(data)}
                    style={styles.userLocation}
                  />
                </View>
              </View>
              <React.Fragment>
                <View style={styles.topRow}>
                  <MenuItem
                    count={
                      data?.user_profile_counts?.num_of_groups ??
                      CountInt.count0
                    }
                    label={'Labels.myAccount.myGroups'}
                    onPress={() => navigate(MY_GROUPS)}
                    style={styles.topOptionsView}
                    labelStyle={styles.topOptionLabelStyle}
                  />
                  <MenuItem
                    count={
                      data?.user_profile_counts?.num_of_friends ??
                      CountInt.count0
                    }
                    label={Labels.myAccount.friends}
                    onPress={() => navigate(FRIENDS)}
                    style={styles.topOptionsView}
                    labelStyle={styles.topOptionLabelStyle}
                  />
                </View>
                <MenuItem
                  count={
                    data?.user_profile_counts?.num_of_games ?? CountInt.count0
                  }
                  label={Labels.myAccount.myGames}
                  onPress={() => {
                    navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
                      screen: screens.MY_GAMES,
                      params: { userId: userId },
                    });
                  }}
                />
                <MenuItem
                  count={
                    data?.user_profile_counts?.num_of_pending_results ??
                    CountInt.count0
                  }
                  label={Labels.myAccount.pendingResults}
                  onPress={() => navigate(PENDING_RESULTS)}
                />
                <MenuItem
                  count={
                    data?.user_profile_counts?.num_of_courts_clubs ??
                    CountInt.count0
                  }
                  label={Labels.myAccount.clubsNCourts}
                  onPress={() => {
                    navigate(GAME_FEED, {
                      screen: EXPLORE_FEED,
                      params: { isUser: true },
                    });
                  }}
                />
                <MenuItem
                  label={Labels.myAccount.managedCourt}
                  onPress={() => {
                    navigate(screens.ADD_COURT_NAVIGATOR, {
                      screen: screens.MANAGE_COURT,
                    });
                  }}
                  style={styles.topOptionsView}
                />
                <SettingItem
                  label={Labels.myAccount.ghostMode}
                  value={userData?.ghost_mode}
                  onPress={async () => {
                    navigate(GHOST_MODE, { ghostMode: userData?.ghost_mode });
                  }}
                />
                <View style={styles.duprHeraderRow}>
                  <DuprLogoNew />
                  <Text
                    content={duprId ? duprId : Labels.myAccount.notConnected}
                    style={[styles.connectDuprText, styles.marginLeft]}
                  />
                </View>
                {!duprId ? (
                  <Button
                    width={Percentages.hundred}
                    color={Color.chineseBlack}
                    title={Labels.myAccount.connectDupr}
                    role={ButtonRole.duprConnectButton}
                    titleStyle={styles.connectDuprText}
                    style={styles.adViewContainer}
                    onPress={() =>
                      navigate(DUPR_CONNECTION, {
                        title: 'Buttons.BACK',
                        rightText: Labels.ratings.Help,
                        onPressRightText: () =>
                          navigate(HELP_SUPPORT, { isForReportUser: false }),
                        from: MY_ACCOUNT,
                      })
                    }
                  />
                ) : (
                  <View
                    style={[
                      styles.adViewContainer,
                      { backgroundColor: Color.transparent },
                    ]}>
                    <DuprMenuItem
                      icon={<DuprDoublesIcon color={theme.colors.primary} />}
                      count={fixUserDuprRating(duprDoubles)}
                      label={Labels.ratings.Doubles}
                      isSelfRating={!data?.dupr_doubles}
                    />
                    <DuprMenuItem
                      icon={<DuprSinglesIcon color={theme.colors.primary} />}
                      count={fixUserDuprRating(duprSingles)}
                      label={Labels.ratings.Singles}
                      isSelfRating={!data?.dupr_singles}
                    />
                    <DuprMenuItem
                      icon={
                        <DuprSkinySinglesIcon color={theme.colors.primary} />
                      }
                      count={fixUserDuprRating(duprSkinnySinglesRating)}
                      label={Labels.ratings.Skinny_Singles}
                      isSelfRating={!data?.skinny_singles_rating}
                    />
                  </View>
                )}
                {/** uncomment when it required */}
                {/* {!isSubscribed && !hasUnlimitedAccess ? (
                  <AdvertiseView
                    customStyle={[
                      styles.adViewContainer,
                      { height: Spacing.xxxLarge3 },
                    ]}
                    titleStyle={styles.adTitle}
                  />
                ) : (
                  <View style={globalStyles.marginTop16} />
                )} */}
               <View style={globalStyles.marginTop16} />

                <MenuOptionItem
                  label={Labels.myAccount.settings}
                  icon={<SettingIcon color={theme.colors.primary} />}
                  onPress={handleEditPofile}
                />
                <MenuOptionItem
                  label={Labels.myAccount.showQRCode}
                  icon={<ShowQRIcon color={theme.colors.primary} />}
                  onPress={handleQRCode}
                />
                <MenuOptionItem
                  label={Labels.myAccount.scanQRCode}
                  icon={<ScanQRIcon color={theme.colors.primary} />}
                  onPress={handleScanQRCode}
                />
                <MenuOptionItem
                  label={Labels.myAccount.blockedAccounts}
                  icon={<BlockedAccountIcon color={theme.colors.primary} />}
                  onPress={onPressBlockedAccount}
                />
                <MenuOptionItem
                  label={Labels.contacts.share}
                  icon={<ShareIconNew color={theme.colors.primary} />}
                  onPress={onPressShare}
                />
              </React.Fragment>
              <View style={styles.versionContainer}>
                <Text content={finalVersion} style={styles.versionText} />
              </View>
            </View>
          </ScrollView>
        ) : null}

        {!data ? (
          loading || showIndicator ? (
            <View style={StyleSheet.absoluteFillObject}>
              <ActivityIndicatorComponent visible withModal={false} />
            </View>
          ) : null
        ) : null}
        {showIndicator ? (
          <View style={StyleSheet.absoluteFillObject}>
            <ActivityIndicatorComponent
              visible={showIndicator}
              withModal={false}
            />
          </View>
        ) : null}

        <ShareLinkModal
          isSheetVisible={shareModal}
          setSheetVisible={setShareModal}
          link={shareProfileUrl}
          shareMessage={`${t('ShareTexts.myProfileShare', { userName: data?.first_name + ' ' + data?.last_name })}`}
          title={Labels.contacts.shareYourProfile}
          onCloseShare={onCloseShare}
        />
        {userData?.uuid && (
          <ShareQRCode
            qrValue={UserProfileLink + userData?.uuid}
            leftIconComponent={
              <QrScanIcon
                strokeWidth={Thickness.small2}
                strokeLinecap={ChatEnum.round}
                strokeLinejoin={ChatEnum.round}
                style={styles.scanIconStyle}
                pathColor={theme.colors.background}
              />
            }
            onRequestClose={() => setShowMyQRCode(false)}
            buttonTitle="Labels.brackets.scanQr"
            titleStyle={styles.myQrCodeText}
            qrTitle="Labels.brackets.qrCode"
            joinToDescription="Labels.brackets.myQrCode"
            onPressButton={() => {
              setShowMyQRCode(false);
              setShowScanQRCode(true);
            }}
            isVisible={showMyQRCode}
            joinToDescriptionStyle={styles.joinToDescriptionStyle}
          />
        )}
        <ScanQRCode
          scannedValue={_handleQrValue}
          isVisible={showScanQRCode}
          fromUserProfile={true}
          onRequestClose={() => setShowScanQRCode(false)}
        />

        <CommonAlertModal
          setSheetVisible={val => setShowSuccessModal(val)}
          buttonDirection={FlexDirection.column}
          hideTransparentButton
          filledButtonTitle="Buttons.CLOSE"
          showBlurBackground
          isSheetVisible={showSuccessModal}
          onPressFilledButton={() => handleClose()}
          content={successJoinGameContent}
        />
        <ComingSoonModal
          visible={isComingSoonVisible}
          onRequestClose={() => setIsComingSoonVisible(false)}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default UserProfile;
