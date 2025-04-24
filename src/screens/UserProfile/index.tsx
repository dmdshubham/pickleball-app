import React, { useCallback, useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack, navigate, push, replace } from '@utils/navUtils';
import { CHAT_USER_DEFAULT_PIC, QrScanIcon } from '@assets/images';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import AlertModal from './component/AlertModal';
import ReportUserModal from './component/ReportUserModal';
import {
  GameInviteLink,
  GroupInviteLink,
  UserProfileLink,
  CourtInviteLink,
} from '../../data/DummyDataList';
import { DeepLinkType, Status, UserProfileEnum } from '@enums/ENUM';
import { useTranslation } from 'react-i18next';
import ReportSuccessModal from './component/ReportSuccessModal';
import {
  useFocusEffect,
  useIsFocused,
  useRoute,
} from '@react-navigation/native';
import useGetUserProfile from '@redux/hooks/useGetUserProfile';
import {
  ButtonRole,
  ChatEnum,
  Color,
  CountInt,
  FlexDirection,
  Height,
  PAYWALL_OFFERINGS,
  Percentages,
  Thickness,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  COURT_INFO,
  GROUP_CHANNEL,
  MY_ACCOUNT,
  USER_PROFILE,
  USER_PROFILE_FOLLOWER_LIST,
  SET_STATUS_NAVIGATOR,
  BLOCKED_LIST,
  DUPR_CONNECTION,
  MY_GAMES,
  GAME_FEED,
  FRIENDS,
  PENDING_RESULTS,
  EXPLORE_FEED,
  USER_PROFILE_OTHER,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  checkIsLoginUser,
  fixUserDuprRating,
  getStatusNameById,
  getUserStatusColor,
} from '@utils/commonUtils';
import {
  SendbirdGroupChannel,
  SendbirdGroupChannelCreateParams,
} from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useFollowUser from '@redux/hooks/useFollowUser';
import { UserPaddleDataProps } from './types';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import useBlockUser from './hooks/useBlockUser';
import useUnblockUser from './hooks/useUnblockUser';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { useDispatch, useSelector } from 'react-redux';
import useReportUser from './hooks/useReportUser';
import { ShareQRCode } from '@components/ShareQRCode';
import { ScanQRCode } from '@components/ScanQRCode';
import CommonAlertModal from '@components/CommonAlertModal';
import { AppDispatch, RootState } from '@redux/store';
import { joinGame } from '@redux/reducers/joinGameSlice';
import { ShowGlobalToast } from '@utils/toastProvider';
import { joinGroup } from '@redux/reducers/joinGroupSlice';
import { joinCourtById } from '@redux/reducers/courtsSlice';
import { joinPickupGame } from '@redux/reducers/bracketsSlice';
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
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';
import { presentPaywall } from '@utils/presentPaywall';
import { ScanQrResponseTypes } from '../../types/common';
import { finalVersion } from '@screens/HomeFeed/MyAccount';
import DeviceInfo from 'react-native-device-info';
import Config from 'react-native-config';
import { isiOS } from '@constants/platform';

const UserProfile = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const { sdk, currentUser } = useSendbirdChat();
  const userProps = useUserTrackingProps();
  const route = useRoute();
  const { userId } = route?.params;
  const isLoggedinUser = checkIsLoginUser(userId);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [reportModal, setReportModal] = useState(false);
  const [reportSuccessModal, setReportSuccessModal] = useState(false);
  const [alertFor, setAlertFor] = useState('');
  const { handleBlockUser, blockUserData } = useBlockUser();
  const { handleUnblockUser, unblockUserData } = useUnblockUser();
  const [showIndicator, setShowIndicator] = useState<boolean>(false);
  /**
   * this is just for dev and stage build
   */
  const appVersion = DeviceInfo.getVersion();
  const buildNumber = DeviceInfo.getBuildNumber();
  const [logoutModalVisible, setLogoutModalVisible] = useState<boolean>(false);
  const envLabel = Config.ENV ?? '';
  const capitalizedEnvLabel =
    envLabel.charAt(0).toUpperCase() + envLabel.slice(1);

  const finalVersion = isiOS
    ? `PickleballGo ${capitalizedEnvLabel} V${appVersion} (${buildNumber})`
    : `PickleballGo V${appVersion} (${buildNumber})`;

  const {
    paddleData,
    loading,
    userData,
    getUserProfileDetails,
    getUserPaddleDetails,
  } = useGetUserProfile();

  const { followUser, unFollowUser } = useFollowUser();
  const [data, setData] = useState(userData);
  const { getBlockList } = useBlockedAccounts();
  const { blockUserList } = useSelector(
    (state: RootState) => state?.reducer?.blockUserList,
  );
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );
  const [isBlocked, setIsBlocked] = useState(false);
  const {
    handleReportUser,
    reportUserData,
    clearReportUserStateData,
    reportUserLoading,
  } = useReportUser();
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
  const { userRatings, getUserRatings } = useGetUserRatings();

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
    if (userRatings) {
      setDuprId(userRatings?.dupr_id ?? data?.ratings?.dupr_id);
      setDuprSingles(userRatings?.singles ?? data?.ratings?.singles);
      setDuprDoubles(userRatings?.doubles ?? data?.ratings?.doubles);
      setDuprSkinnySinglesRating(data?.skinny_singles_rating);
    }
  }, [data, userRatings]);
  const { getUserDetailAPI } = useGetUserDetails();
  const { currentOffering } = useRevenueCatHook();

  useEffect(() => {
    if (isFocused) {
      getUserDetailAPI();
    }
  }, [isFocused]);
  useEffect(() => {
    if (data?.ratings?.dupr_id) {
      getUserRatings();
    }
  }, [data?.ratings?.dupr_id]);
  useEffect(() => {
    getBlockList();
  }, [blockUserData, unblockUserData]);

  useEffect(() => {
    setIsBlocked(blockUserList?.some(item => item.uuid === userId));
  }, [blockUserList]);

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
    if (reportUserData?.success) {
      setReportSuccessModal(true);
    }
    clearReportUserStateData();
  }, [reportUserData]);

  const onPressShare = async () => {
    setShareModal(true);
  };

  const unfollowUser = () => {
    setAlertModal(false);
    handleFollow();
  };
  const blockUser = () => {
    if (isBlocked) {
      handleUnblockUser(userId);
    } else {
      handleBlockUser(userId);
    }
    setAlertModal(false);
  };

  const reportUser = (groupDescription: string) => {
    const params = {
      user_id: userId,
      reason: groupDescription,
    };
    handleReportUser(params);
    setReportModal(false);
  };

  const onPressUnfollow = () => {
    setSheetVisible(false);
    if (data?.is_followed) {
      setAlertFor(t('Labels.contacts.unfollow'));
      setAlertModal(true);
    } else {
      handleFollow();
    }
  };

  const onPressBlock = () => {
    setSheetVisible(false);
    setAlertFor(
      isBlocked ? t('Labels.contacts.unBlock') : t('Labels.contacts.block'),
    );
    setAlertModal(true);
  };

  const onPressReport = () => {
    setSheetVisible(false);
    setReportModal(true);
  };

  const onPressBlockedAccount = () => {
    setSheetVisible(false);
    navigate(BLOCKED_LIST);
  };

  const renderLocationCard = ({ item }: any) => {
    return (
      <LocationCard
        item={item}
        // onCardPress={() => {onSelectLocation(gameLists)}}
      />
    );
  };

  const openCourtInfo = (location_id: number) => {
    navigate(COURT_INFO, { courtId: location_id });
  };

  const onClickMessage = async () => {
    const params: SendbirdGroupChannelCreateParams = {
      invitedUserIds: [currentUser?.userId, userId],
      name: ChatEnum.PrivateChat,
      isDistinct: true,
      isDiscoverable: false,
      isPublic: false,
      isStrict: true,
      operatorUserIds: [userId],
      customType: ChatEnum.PrivateChat,
    };
    const channel = await sdk.groupChannel.createChannel(params);
    replaceToGroupChannelScreen(channel);
    amplitudeTrackEvent(amplitudeEvents.PRIVATE_GROUP, userProps, {
      screenName: USER_PROFILE,
      channel: channel,
    });
  };

  const replaceToGroupChannelScreen = (channel: SendbirdGroupChannel) => {
    navigate(GROUP_CHANNEL, { channelUrl: channel.url });
  };

  const handleFollow = () => {
    const updatedUserData = {
      ...data,
      is_followed: !data.is_followed,
    };
    if (updatedUserData.is_followed) {
      followUser(userId);
    } else {
      unFollowUser(userId);
    }
    setData(updatedUserData);
    getUserProfileDetails(userId);
  };

  const onPressSetting = () => {
    navigate(MY_ACCOUNT);
  };

  const onPressPaddle = (item: UserPaddleDataProps) => {
    openCourtInfo(item?.location_id);
    amplitudeTrackEvent(`${item.name} clicked`, userProps, {
      screenName: USER_PROFILE,
    });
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

  const onClickDetail = (tabName: string) => {
    push(USER_PROFILE_FOLLOWER_LIST, {
      userId: userId,
      initialTab: tabName,
      userName: data?.first_name + ' ' + data?.last_name,
    });
  };

  const _handleQrValue = (val?: string) => {
    if (val) {
      setQrScannedValue(val);
      if (val.includes(DeepLinkType.userProfile)) {
        const idMatch = val.match(/id=([^&]+)/);
        if (idMatch && idMatch[CountInt.count1]) {
          const id = idMatch[CountInt.count1];
          push(USER_PROFILE, { userId: id });
        }
      } else if (val.includes(DeepLinkType.joinGame)) {
        setShowIndicator(true);
        const gameJoinCode = val.replace(GameInviteLink, '');
        dispatch(joinGame(gameJoinCode))
          .then(response => {
            if (response?.meta?.requestStatus === Status.FULLFILLED) {
              ShowGlobalToast(
                response?.payload?.response?.message,
                ToastEnumType.success,
              );
            }
          })
          .finally(() => setShowIndicator(false));
      } else if (val.includes(DeepLinkType.joinGroup)) {
        const groupJoinCode = val.replace(GroupInviteLink, '');
        setShowIndicator(true);
        dispatch(joinGroup(groupJoinCode))
          .then(response => {
            if (response?.meta?.requestStatus === Status.FULLFILLED) {
              ShowGlobalToast(
                'Alert.groupJoinedMessage',
                ToastEnumType.success,
              );
            }
          })
          .finally(() => setShowIndicator(false));
      } else if (val.includes(DeepLinkType.joinCourt)) {
        const courtJoinCode = val.replace(CourtInviteLink, '');
        setShowIndicator(true);
        dispatch(joinCourtById(courtJoinCode))
          .then(response => {
            if (response?.meta?.requestStatus === Status.FULLFILLED) {
              ShowGlobalToast(response.payload?.message, ToastEnumType.success);
            }
          })
          .finally(() => setShowIndicator(false));
      } else if (val.includes(DeepLinkType.pickupGame)) {
        const gameIdMatch = val.match(/gameId=([^&]+)/);
        const gameDayIdMatch = val.match(/gameDayId=([^&]+)/);
        const invitedByMatch = val.match(/invited_by=([^&]+)/);

        const gameId = gameIdMatch?.[CountInt.count1];
        const gameDayId = gameDayIdMatch?.[CountInt.count1];
        const invitedBy = invitedByMatch?.[CountInt.count1];
        if (gameId && gameDayId && invitedBy) {
          setShowIndicator(true);
          dispatch(
            joinPickupGame({
              gameId: gameId,
              gameDayId: gameDayId,
              invitedBy: invitedBy,
            }),
          )
            .then(res => {
              if (res.meta.requestStatus === Status.FULLFILLED) {
                let ScanQRRes = res.payload as ScanQrResponseTypes;
                ScanQRRes.next_game_day.is_waiting
                  ? setSuccessJoinGameContent(
                      'Labels.brackets.playingListIsFull',
                    )
                  : setSuccessJoinGameContent(
                      'Labels.brackets.addedToPlayingList',
                    );
                setTimeout(() => {
                  setShowSuccessModal(true);
                }, Timeout.timeout1Sec);
              }
            })
            .finally(() => setShowIndicator(false));
        }
      }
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
  const getAddress = () => {
    const getFormattedAddress = (
      city?: string,
      state?: string,
      country?: string,
    ) => {
      const parts = [];
      if (city) {
        parts.push(city);
      }
      if (state) {
        parts.push(state);
      }
      if (country) {
        parts.push(country);
      }
      return parts.join(', ');
    };

    if (!isLoggedinUser) {
      return getFormattedAddress(
        data?.show_city_to_public ? data?.city : '',
        data?.show_state_to_public ? data?.state_abbreviation : '',
        data?.country ? data?.country_abbreviation : '',
      );
    }

    return getFormattedAddress(
      data?.city ? data?.city : '',
      data?.state ? data?.state_abbreviation : '',
      data?.country ? data?.country_abbreviation : '',
    );
  };

  return (
    <CommonSafeAreaView style={styles.container}>
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        disabledHeaderRight={false}
        onPressRightText={() => onPressSetting()}
      />
      {isLoggedinUser ? (
        <ScrollView>
          <View style={styles.semiContainer}>
            <View style={styles.actionButtons}>
              <Image
                source={
                  data?.profile_image
                    ? { uri: data?.profile_image }
                    : CHAT_USER_DEFAULT_PIC
                }
                style={[
                  styles.profileImageView,
                  { borderColor: getUserStatusColor(userStatus) },
                ]}
              />

              <TouchableOpacity
                style={[
                  styles.statusViewContainer,
                  { backgroundColor: getUserStatusColor(userStatus) },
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
                      : Color.black
                  }
                />
                {isLoggedinUser ? (
                  <RightChevron
                    color={
                      userStatus === 'Labels.setStatus.Resting'
                        ? Color.white
                        : Color.black
                    }
                    size={Height.height14}
                  />
                ) : null}
              </TouchableOpacity>
            </View>
            <View style={styles.addressContainer}>
              <Text
                content={
                  data?.first_name
                    ? data?.first_name +
                      ' ' +
                      data?.last_name +
                      ' ' +
                      data?.name_suffix
                    : null
                }
                style={styles.userNameFont}
              />
              {isLoggedinUser || data?.display_age_consent ? (
                <Text
                  content={
                    data?.dob
                      ? ' ' + `(${moment().diff(moment(data?.dob), 'years')})`
                      : ''
                  }
                  style={styles.userCountFont}
                />
              ) : null}
            </View>
            <View style={styles.addressContainer}>
              <Text content={getAddress()} style={styles.userLocation} />
            </View>
            {isLoggedinUser ? (
              <React.Fragment>
                <View style={styles.topRow}>
                  <MenuItem
                    count={
                      data?.user_profile_counts?.num_of_groups ??
                      CountInt.count0
                    }
                    label={Labels.myAccount.myGroups}
                    onPress={() => setIsComingSoonVisible(true)}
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
                  onPress={() => navigate(MY_GAMES)}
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
                    navigate(GAME_FEED);

                    setTimeout(() => {
                      navigate(EXPLORE_FEED, {
                        isUser: true,
                      });
                    }, Timeout.timeout0);
                  }}
                  style={styles.topOptionsView}
                />
                <SettingItem
                  label={Labels.myAccount.ghostMode}
                  value={false}
                  onPress={async () => {
                    setIsComingSoonVisible(true);
                    // TODO: just for the testing purpose trigger the paywall
                    // time being commenting out and actual functionality will add lateron
                    // await presentPaywall(currentOffering, PAYWALL_OFFERINGS.GHOST_MODE)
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
                        title: Labels.ratings.DuprLoading,
                        rightText: Labels.ratings.Help,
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
                      icon={<DuprDoublesIcon />}
                      count={fixUserDuprRating(duprSingles)}
                      label={Labels.ratings.Doubles}
                    />
                    <DuprMenuItem
                      icon={<DuprSinglesIcon />}
                      count={fixUserDuprRating(duprDoubles)}
                      label={Labels.ratings.Singles}
                    />
                    <DuprMenuItem
                      icon={<DuprSkinySinglesIcon />}
                      count={fixUserDuprRating(duprSkinnySinglesRating)}
                      label={Labels.ratings.Skinny_Singles}
                    />
                  </View>
                )}
                <AdvertiseView
                  customStyle={styles.adViewContainer}
                  titleStyle={styles.adTitle}
                />
                <MenuOptionItem
                  label={Labels.myAccount.yourProfile}
                  icon={<SettingIcon />}
                  onPress={handleEditPofile}
                />
                <MenuOptionItem
                  label={Labels.myAccount.showQRCode}
                  icon={<ShowQRIcon />}
                  onPress={handleQRCode}
                />
                <MenuOptionItem
                  label={Labels.myAccount.scanQRCode}
                  icon={<ScanQRIcon />}
                  onPress={handleScanQRCode}
                />
                <MenuOptionItem
                  label={Labels.myAccount.blockedAccounts}
                  icon={<BlockedAccountIcon />}
                  onPress={onPressBlockedAccount}
                />
                <MenuOptionItem
                  label={Labels.contacts.share}
                  icon={<ShareIconNew />}
                  onPress={onPressShare}
                />
                <Button
                  width={Percentages.hundred}
                  color={Color.chineseBlack}
                  title={Labels.myAccount.startImportingContacts}
                  role={ButtonRole.duprConnectButton}
                  titleStyle={styles.connectDuprText}
                  style={[styles.adViewContainer, styles.marginBottom]}
                  onPress={() => setIsComingSoonVisible(true)}
                />
              </React.Fragment>
            ) : (
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  onPress={() => handleFollow()}
                  style={[
                    data?.is_followed
                      ? styles.followButton
                      : styles.unFollowButton,
                  ]}>
                  <Text
                    content={
                      data?.is_followed
                        ? t('Labels.contacts.following')
                        : t('Labels.contacts.follow')
                    }
                    style={[
                      data?.is_followed
                        ? styles.buttonText
                        : styles.unFollowButtonText,
                    ]}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setSheetVisible(true)}
                  style={styles.moreButton}>
                  <Text content="•••" />
                </TouchableOpacity>
              </View>
            )}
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
      <AlertModal
        isSheetVisible={alertModal}
        setSheetVisible={setAlertModal}
        alertFor={alertFor}
        unfollowUser={unfollowUser}
        isBlocked={isBlocked}
        blockUser={blockUser}
      />

      <ReportUserModal
        isSheetVisible={reportModal}
        setSheetVisible={setReportModal}
        reportUser={reportUser}
      />

      <ShareLinkModal
        isSheetVisible={shareModal}
        setSheetVisible={setShareModal}
        link={`${UserProfileLink}${userId}`}
        title={Labels.contacts.shareYourProfile}
      />

      <ReportSuccessModal
        isSheetVisible={reportSuccessModal}
        setSheetVisible={setReportSuccessModal}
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
            />
          }
          onRequestClose={() => setShowMyQRCode(false)}
          buttonTitle="Labels.brackets.scanQr"
          titleStyle={styles.myQrCodeText}
          qrTitle="Labels.brackets.myQrCode"
          onPressButton={() => {
            setShowMyQRCode(false);
            setShowScanQRCode(true);
          }}
          isVisible={showMyQRCode}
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
        onPressFilledButton={() => setShowSuccessModal(false)}
        content={successJoinGameContent}
      />
      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </CommonSafeAreaView>
  );
};

export default UserProfile;
