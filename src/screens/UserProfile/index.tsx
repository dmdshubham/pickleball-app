import React, { useCallback, useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  FlatList,
  Image,
  ScrollView,
  Share,
} from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack, navigate, push } from '@utils/navUtils';
import { CHAT_USER_DEFAULT_PIC, QrScanIcon } from '@assets/images';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import ProfileOptionModal from './component/ProfileOptionModal';
import AlertModal from './component/AlertModal';
import ReportUserModal from './component/ReportUserModal';
import {
  GameInviteLink,
  GroupInviteLink,
  ProfileActivityData,
  UserProfileLink,
  CourtInviteLink,
} from '../../data/DummyDataList';
import { DeepLinkType, Status, UserProfileEnum, UserStatus } from '@enums/ENUM';
import { useTranslation } from 'react-i18next';
import ReportSuccessModal from './component/ReportSuccessModal';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import useGetUserProfile from '@redux/hooks/useGetUserProfile';
import {
  ChatEnum,
  Color,
  CountInt,
  FlexDirection,
  IconSize,
  Length,
  Spacing,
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
  YOUR_PROFILE,
  PICKUP_CREATED_GAMES,
  SET_STATUS_NAVIGATOR,
  PENDING_INVITE,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Settings from '@assets/images/settings';
import { checkIsLoginUser, getUserStatusColor } from '@utils/commonUtils';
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
import { BLOCKED_LIST } from '../../constants/screens';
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

  const {
    userData,
    paddleData,
    loading,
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
    (state: RootState) => state?.reducer?.userStatus?.status?.status || '',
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
  const [userStatus, setUserStatus] = useState<string>('');

  useEffect(() => {
    if (status == UserStatus.ON_THE_COURT) {
      setUserStatus('Labels.setStatus.OnTheCourts');
    } else if (status == UserStatus.WANT_TO_PLAY) {
      setUserStatus('Labels.setStatus.LookingToPlay');
    } else {
      setUserStatus('Labels.setStatus.Resting');
    }
  }, [status]);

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
    }, []),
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
    const link = `${UserProfileLink}${userId}`;
    const result = await Share.share({
      message: link,
    });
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
    navigate(YOUR_PROFILE);
  };

  const handleQRCode = () => {
    setShowMyQRCode(true);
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

  const getIcon = (item: string) => {
    if (item === 'Labels.setStatus.Resting') {
      return <Resting />;
    } else if (item === 'Labels.setStatus.LookingToPlay') {
      return <LookingToPlay />;
    } else if (item === 'Labels.setStatus.OnTheCourts') {
      return <OnTheCourt />;
    }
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
        rightElement={
          isLoggedinUser ? (
            <Settings
              color={Color.arcticLime}
              width={IconSize.large3}
              height={IconSize.large3}
            />
          ) : null
        }
        disabledHeaderRight={false}
        onPressRightText={() => onPressSetting()}
      />
      <ScrollView>
        <View style={styles.semiContainer}>
          <View style={styles.userprofileView}>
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
              onPress={() => navigate(SET_STATUS_NAVIGATOR)}
              style={styles.statusIcon}>
              {getIcon(userStatus)}
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.addressContainer}
            onPress={() => navigate(SET_STATUS_NAVIGATOR)}>
            <Text
              content={userStatus}
              style={styles.userStatus}
              color={getUserStatusColor(userStatus)}
            />
            <RightChevron color={getUserStatusColor(userStatus)} />
          </TouchableOpacity>
          <Text
            content={
              data?.first_name ? data?.first_name + ' ' + data?.last_name : null
            }
            style={styles.userNameFont}
          />
          <View style={styles.addressContainer}>
            {data?.city ? (
              <Text
                content={`${data?.city}, ${data?.state} | `}
                style={styles.userLocation}
              />
            ) : null}
            <Text content={CountInt.count28} style={styles.userLocation} />
          </View>

          {isLoggedinUser ? (
            <View style={styles.actionButtons}>
              <TouchableOpacity
                onPress={() => handleEditPofile()}
                style={styles.followButton}>
                <Text
                  content={t('Labels.myAccount.yourProfile')}
                  style={styles.buttonText}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleQRCode()}
                style={styles.followButton}>
                <Text
                  content={t('Labels.myAccount.qrCode')}
                  style={styles.buttonText}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setSheetVisible(true)}
                style={styles.moreButton}>
                <Text content="•••" />
              </TouchableOpacity>
            </View>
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
        {selectedTab == UserProfileEnum.ACTIVITIES ? (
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
        )}
      </ScrollView>

      <ProfileOptionModal
        isSheetVisible={isSheetVisible}
        setSheetVisible={setSheetVisible}
        onPressShare={() => onPressShare()}
        onPressUnfollow={() => onPressUnfollow()}
        onPressBlock={() => onPressBlock()}
        onPressReport={() => onPressReport()}
        onPressBlockedAccount={() => onPressBlockedAccount()}
        is_followed={data?.is_followed}
        isMyAccount={isLoggedinUser}
        isBlocked={isBlocked}
      />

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
    </CommonSafeAreaView>
  );
};

export default UserProfile;
