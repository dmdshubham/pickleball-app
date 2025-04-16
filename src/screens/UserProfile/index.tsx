import React, { useCallback, useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  FlatList,
  Image,
  ScrollView,
} from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack, navigate, push } from '@utils/navUtils';
import { CHAT_USER_DEFAULT_PIC, QrScanIcon } from '@assets/images';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import AlertModal from './component/AlertModal';
import ReportUserModal from './component/ReportUserModal';
import {
  GameInviteLink,
  GroupInviteLink,
  ProfileActivityData,
  UserProfileLink,
  CourtInviteLink,
} from '../../data/DummyDataList';
import {
  DeepLinkType,
  Status,
  UserProfileEnum,
  UserPlayingStatus,
} from '@enums/ENUM';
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
  PICKUP_CREATED_GAMES,
  SET_STATUS_NAVIGATOR,
  BLOCKED_LIST,
  DUPR_CONNECTION,
  MY_GAMES,
  GAME_FEED,
  MESSAGE_FEED,
  FRIENDS,
  PENDING_RESULTS,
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
import EmptyStateComponent from './component/EmptyStateComponent';
import useFollowUser from '@redux/hooks/useFollowUser';
import UserPaddleList from './component/UserPaddleList';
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

const UserProfile = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const { sdk, currentUser } = useSendbirdChat();
  const userProps = useUserTrackingProps();
  const route = useRoute();
  const { userId } = route?.params;
  const isLoggedinUser = checkIsLoginUser(userId);
  const [selectedTab, setSelectedTab] = useState(UserProfileEnum.ACTIVITIES);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [reportModal, setReportModal] = useState(false);
  const [reportSuccessModal, setReportSuccessModal] = useState(false);
  const [alertFor, setAlertFor] = useState('');
  const { handleBlockUser, blockUserData } = useBlockUser();
  const { handleUnblockUser, unblockUserData } = useUnblockUser();
  const [showIndicator, setShowIndicator] = useState<boolean>(false);

  const { paddleData, loading, getUserProfileDetails, getUserPaddleDetails } =
    useGetUserProfile();

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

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
  const { userRatings, getUserRatings } = useGetUserRatings();
  useEffect(() => {
    setUserStatus(getStatusNameById(status));
  }, [status]);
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
    if (userData) {
      setData(userData);
    }
  }, [userData]);
  useFocusEffect(
    useCallback(() => {
      let id = '';
      if (userId) {
        id = userId;
      } else {
        id = userData?.uuid;
      }
      id && getUserProfileDetails(id);
    }, [isFocused, userId]),
  );

  useEffect(() => {
    if (userId) {
      getUserPaddleDetails(userId);
    }
  }, [userId]);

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
          dispatch(
            joinPickupGame({
              gameId: gameId,
              gameDayId: gameDayId,
              invitedBy: invitedBy,
            }),
          ).then(res => {
            if (res.meta.requestStatus === Status.FULLFILLED) {
              ShowGlobalToast(
                'Labels.toast.pickupGameJoinedStatus',
                ToastEnumType.success,
                Timeout.timeout2Sec,
              );
              navigate(PICKUP_CREATED_GAMES, {
                gameId: gameId,
                isOrganiser: false,
                gameDayId: gameDayId,
              });
            }
          });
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
    const { city = '', state, country } = data;
    const stateVar = state ? `, ${state}` : '';
    const countryVar = country ? `, ${country}` : '';
    return `${city}${stateVar}${countryVar}`;
  };

  return (
    <CommonSafeAreaView style={styles.container}>
      {!data ||
        (showIndicator && (
          <ActivityIndicatorComponent visible={loading || showIndicator} />
        ))}
      <Header
        goBack={() => goBack()}
        title={t('Buttons.BACK')}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        disabledHeaderRight={false}
        onPressRightText={() => onPressSetting()}
      />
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
              <RightChevron
                color={
                  userStatus === 'Labels.setStatus.Resting'
                    ? Color.white
                    : Color.black
                }
                size={Height.height14}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.addressContainer}>
            <Text
              content={
                data?.first_name
                  ? data?.first_name + ' ' + data?.last_name
                  : null
              }
              style={styles.userNameFont}
            />
            <Text
              content={
                data?.dob
                  ? ' ' + `(${moment().diff(moment(data?.dob), 'years')})`
                  : ''
              }
              style={styles.userCountFont}
            />
          </View>
          <View style={styles.addressContainer}>
            {data?.city ? (
              <Text content={getAddress()} style={styles.userLocation} />
            ) : data?.state ? (
              <Text content={`${data?.state}`} style={styles.userLocation} />
            ) : null}
          </View>
          {isLoggedinUser ? (
            <React.Fragment>
              <View style={styles.topRow}>
                <MenuItem
                  count={
                    data?.user_profile_counts?.num_of_groups ?? CountInt.count0
                  }
                  label={Labels.myAccount.myGroups}
                  onPress={() => navigate(MESSAGE_FEED)}
                  style={styles.topOptionsView}
                  labelStyle={styles.topOptionLabelStyle}
                />
                <MenuItem
                  count={
                    data?.user_profile_counts?.num_of_friends ?? CountInt.count0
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
                onPress={() => navigate(GAME_FEED)}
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
                onPress={() => onClickMessage()}
                style={styles.followButton}>
                <Text
                  content={t('Labels.contacts.message')}
                  style={styles.buttonText}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setSheetVisible(true)}
                style={styles.moreButton}>
                <Text content="•••" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Tabs */}
        {!isLoggedinUser ? (
          <View style={styles.tabs}>
            <TouchableOpacity
              onPress={() => setSelectedTab(UserProfileEnum.ACTIVITIES)}
              style={
                selectedTab == UserProfileEnum.ACTIVITIES
                  ? styles.activeTab
                  : styles.inActiveTab
              }>
              <Text
                content={t('Labels.contacts.activities')}
                style={
                  selectedTab == UserProfileEnum.ACTIVITIES
                    ? styles.activeTabText
                    : styles.inActiveTabText
                }
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSelectedTab(UserProfileEnum.PADDLES)}
              style={
                selectedTab == UserProfileEnum.PADDLES
                  ? styles.activeTab
                  : styles.inActiveTab
              }>
              <Text
                content={t('Labels.contacts.paddles')}
                style={
                  selectedTab == UserProfileEnum.PADDLES
                    ? styles.activeTabText
                    : styles.inActiveTabText
                }
              />
            </TouchableOpacity>
          </View>
        ) : null}
        {!isLoggedinUser ? (
          selectedTab == UserProfileEnum.ACTIVITIES ? (
            <FlatList
              key="activities"
              data={ProfileActivityData}
              extraData={ProfileActivityData}
              renderItem={renderLocationCard}
              scrollEnabled={false}
              contentContainerStyle={styles.listContainer}
              ListEmptyComponent={() => (
                <EmptyStateComponent
                  text={t('Labels.contacts.emptyActivityText')}
                />
              )}
            />
          ) : (
            <UserPaddleList
              onPressPaddle={(item: UserPaddleDataProps) => onPressPaddle(item)}
              paddleData={paddleData}
            />
          )
        ) : null}
      </ScrollView>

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
        showBlurBackground
        isSheetVisible={showSuccessModal}
        onPressFilledButton={() => setShowSuccessModal(false)}
        content="Labels.brackets.youHaveJoinedTheGame"
      />
      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </CommonSafeAreaView>
  );
};

export default UserProfile;
