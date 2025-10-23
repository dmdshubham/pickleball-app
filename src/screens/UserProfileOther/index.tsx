import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Image,
  Pressable,
  FlatList,
  BackHandler,
} from 'react-native';
import Text from '@components/Text';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import AlertModal from '../UserProfile/component/AlertModal';
import { UserProfileLink } from '../../data/DummyDataList';
import { useTranslation } from 'react-i18next';
import ReportSuccessModal from '../UserProfile/component/ReportSuccessModal';
import { useRoute } from '@react-navigation/native';
import useGetUserProfile from '@redux/hooks/useGetUserProfile';
import {
  ButtonRole,
  ChatEnum,
  Color,
  Durations,
  ExpireLinkInTwoDays,
  FlexDirection,
  Fonts,
  FontSizes,
  Length,
  PAYWALL_OFFERINGS,
  Timeout,
  ToastEnumType,
} from '@constants/common';
import {
  GROUP_CHANNEL,
  MY_ACCOUNT,
  USER_PROFILE,
  SET_STATUS_NAVIGATOR,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import {
  checkIsLoginUser,
  fixUserDuprRating,
  formatDate,
  getStatusNameById,
  getUserAddress,
  getUserStatusColor,
} from '@utils/commonUtils';
import {
  SendbirdGroupChannel,
  SendbirdGroupChannelCreateParams,
} from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useFollowUser from '@redux/hooks/useFollowUser';
import useBlockUser from '../UserProfile/hooks/useBlockUser';
import useUnblockUser from '../UserProfile/hooks/useUnblockUser';
import { useDispatch, useSelector } from 'react-redux';
import CommonAlertModal from '@components/CommonAlertModal';
import { AppDispatch, RootState } from '@redux/store';
import { Labels } from '@constants/labels';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import { DuprMenuItem } from '../UserProfile/MenuItems';
import DuprDoublesIcon from '@assets/images/duprDoublesIcon';
import DuprSinglesIcon from '@assets/images/duprSinglesIcon';
import DuprSkinySinglesIcon from '@assets/images/duprSkinySinglesIcon';
import moment from 'moment';
import ShareLinkModal from '../UserProfile/component/ShareLinkModal';
import ProfileOptionOthers from '@screens/UserProfile/component/ProfileOptionOthers';
import { removeFriend } from '@screens/Friends/reducers/removeFirendSlice';
import Button from '@components/Button';
import {
  clearhandleRequestState,
  handleRequest,
} from '@screens/UserProfile/reducers/handleRequestSlice';
import { resendInvite } from '@screens/UserProfile/reducers/handlePendingInviteSlice';
import { deletePendingInvite } from '@screens/UserProfile/reducers/deletePendingInviteSlice';
import * as screens from '@constants/screens';
import { ShowGlobalToast } from '@utils/toastProvider';
import { usePaywall } from '@hooks/usePaywall';
import FullScreenImageModal from '@screens/UserProfile/component/FullScreenImageModal';
import ListItem from '@components/CourtsList/ListItem';
import useGetUserLocations from '@redux/hooks/useGetUserLocations';
import { commonStyles } from '@styles/globalStyles';
import { useTinyUrl } from '@redux/hooks/useTinyUrl';
import { clearShareUrl } from '@redux/reducers/tinyUrlSlice';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { isGuestUser } from '@utils/authRoles';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';

const UserProfileOther = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const { sdk, currentUser } = useSendbirdChat();
  const userProps = useUserTrackingProps();
  const route = useRoute();
  const { userId, routeFrom, locationIds } = route?.params;
  const isLoggedinUser = checkIsLoginUser(userId);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [reportSuccessModal, setReportSuccessModal] = useState(false);
  const [alertFor, setAlertFor] = useState('');
  const { handleBlockUser } = useBlockUser();
  const { handleUnblockUser } = useUnblockUser();
  const [showIndicator, setShowIndicator] = useState<boolean>(false);
  const { loading, getUserProfileDetails } = useGetUserProfile();
  const {
    loading: isLocationLoading,
    getUserLocations,
    locationData,
  } = useGetUserLocations();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const { followUser } = useFollowUser();
  const [data, setData] = useState();
  const [userData, setUserData] = useState();

  const [isBlocked, setIsBlocked] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [showConfirmRequest, setShowConfirmRequest] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [declineFriendId, setDeclineFriendId] = useState<string | null>(null);
  const [shareModal, setShareModal] = useState<boolean>(false);
  const [isDuprConnected, setIsDuprConnected] = useState<boolean>(true);
  const { triggerPaywall, isSubscribed } = usePaywall();
  const [isOpenProfilePic, setIsOpenProfilePic] = useState(false);
  const [openAlreadyMuteModal, setOpenAlreadyMuteModal] = useState(false);
  const [openMuteModal, setOpenMuteModal] = useState(false);
  const [myChatChannel, setMyChatChannel] = useState(null);
  const [isMute, setIsMute] = useState(false);
  const [userStatus, setUserStatus] = useState<string>('');
  const { generateTinyUrl, shareUrl } = useTinyUrl();
  const isGuestLogin = isGuestUser();

  const loggedinUserData = useSelector(
    (state: RootState) => state.reducer?.getUserDetails,
  );
  const userName = `${loggedinUserData.userData?.first_name} ${loggedinUserData.userData?.last_name}`;

  useEffect(() => {
    if (userData && userData?.user_status) {
      setUserStatus(getStatusNameById(userData?.user_status.status));
    }
  }, [userData]);

  useEffect(() => {
    fetchUserProfileData();
    getUserLocations(locationIds);
  }, []);

  useEffect(() => {
    if (shareUrl) {
      setShareModal(true);
    }
  }, [shareUrl]);

  const fetchUserProfileData = async () => {
    setShowIndicator(true);
    const userDataRes = await getUserProfileDetails(userId);
    setUserData(userDataRes);
    if (userDataRes?.get_user_response) {
      setData(userDataRes?.get_user_response);
      setIsDuprConnected(
        userDataRes?.get_user_response.dupr_id !== '' ? true : false,
      );
    }
    setIsBlocked(userDataRes?.is_blocked);
    setShowIndicator(false);
  };
  const onPressShare = async () => {
    setSheetVisible(false);
    generateTinyUrl({
      url: `${UserProfileLink}${userId}`,
      expire: ExpireLinkInTwoDays,
    });
  };

  const onCloseShare = () => {
    dispatch(clearShareUrl());
  };

  const unfollowUser = () => {
    setAlertModal(false);
    openConfirmUnfriend();
  };
  const blockUser = () => {
    if (isBlocked) {
      handleUnblockUser(userId);
    } else {
      handleBlockUser(userId);
    }
    setAlertModal(false);
    ShowGlobalToast(
      isBlocked ? 'Labels.toast.unblockSuccess' : 'Labels.toast.blockSuccess',
      ToastEnumType.success,
      Durations.High,
      ToastEnumType.modal,
    );
    const updatedUserData = {
      ...userData,
      friend_request_by_me: false,
      friend_request_by_user: false,
      is_friend: false,
    };
    setUserData(updatedUserData);
    setIsBlocked(prevBlockState => !prevBlockState);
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
    navigate(screens.HELP_SUPPORT, {
      isForReportUser: true,
      userDetail: {
        name: getUserFullName(),
        email: data?.email ?? '',
        uuid: data?.uuid ?? '',
      },
    });
  };

  const onClickMessage = async () => {
    if (isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    if (isBlocked) {
      ShowGlobalToast(
        'Labels.toast.canNotChat',
        ToastEnumType.error,
        Durations.High,
        ToastEnumType.modal,
      );
    } else if (userData?.is_friend) {
      await createChatRoom();
    } else {
      // const didSubscribe = await triggerPaywall({
      //   offeringKey: PAYWALL_OFFERINGS.CHAT,
      //   onAlreadySubscribed: async () => {
      //     // already has a subscription.
      //     await createChatRoom();
      //   },
      // });
      const hasUnlimitedAccess =
        loggedinUserData?.userData?.role_permissions
          ?.GAME_MAKER_UNLIMITED_ACCESS;
      if (hasUnlimitedAccess) {
        await createChatRoom();
      }
    }
  };

  const createChatRoom = async () => {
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

  const onPressMute = async () => {
    setSheetVisible(false);
    if (isMute) {
      setOpenAlreadyMuteModal(true);
    } else {
      setOpenMuteModal(true);
    }
  };

  const confirmUnmute = async () => {
    await myChatChannel.setMyPushTriggerOption(ChatEnum.default);
    setOpenAlreadyMuteModal(false);
  };

  const confirmMute = async () => {
    await myChatChannel.setMyPushTriggerOption(ChatEnum.off);
    setOpenMuteModal(false);
  };

  const replaceToGroupChannelScreen = (channel: SendbirdGroupChannel) => {
    navigate(GROUP_CHANNEL, { channelUrl: channel.url });
  };

  const handleFollow = () => {
    if (isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    if (!userData) {
      return;
    }
    if (!userData?.is_friend) {
      if (isBlocked) {
        ShowGlobalToast(
          'Labels.toast.canNotSendFriendRequest',
          ToastEnumType.error,
          Durations.High,
          ToastEnumType.modal,
        );
      } else {
        followUser(userId); // Send Friend Request
        const updatedUserData = {
          ...userData,
          friend_request_by_me: true,
          friend_request_date: new Date(),
        };
        setUserData(updatedUserData);
      }
    } else {
      openUnfriendConfirmation();
    }
  };

  const openUnfriendConfirmation = () => {
    setAlertFor(t('Buttons.UNFRIEND'));
    setAlertModal(true);
  };

  const openConfirmUnfriend = () => {
    const updatedUserData = {
      ...userData,
      is_friend: false,
    };
    setUserData(updatedUserData);
    dispatch(removeFriend(userId));
    ShowGlobalToast(
      'Labels.toast.unfriendUser',
      ToastEnumType.success,
      Durations.High,
      ToastEnumType.modal,
    );
  };

  const onPressSetting = () => {
    navigate(MY_ACCOUNT);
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

  const confirmFriendRequest = (id?: string) => {
    const params = {
      friend_user_id: id ?? declineFriendId,
      approve: id ? true : false,
    };
    setTimeout(() => {
      dispatch(clearhandleRequestState());
      dispatch(handleRequest(params));
      const updatedUserData = {
        ...userData,
        is_friend: id ? true : false,
        friend_request_by_user: false,
      };
      setUserData(updatedUserData);
    }, Durations.Low);
    setShowConfirmRequest(false);
  };
  const handleDeclineRequest = (id: string) => {
    setShowConfirmRequest(true);
    setDeclineFriendId(id);
  };

  const handleResendInvite = () => {
    dispatch(resendInvite({ friend_user_id: userId }));
  };

  const confirmDeleteInvite = () => {
    setShowDeleteModal(false);
    setTimeout(() => {
      dispatch(deletePendingInvite(userId));
      const updatedUserData = {
        ...userData,
        is_friend: false,
        friend_request_by_me: false,
      };
      setUserData(updatedUserData);
      ShowGlobalToast(
        'Labels.toast.deleteRequest',
        ToastEnumType.success,
        Durations.High,
        ToastEnumType.modal,
      );
    }, Durations.Low);
  };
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

  const handleBack = () => {
    if (routeFrom) {
      setTimeout(() => {
        navigate(screens.EXPLORE_FEED, {
          tabName: routeFrom,
        });
      }, Timeout.timeout0);
    } else {
      goBack();
    }
  };

  const getUserFullName = () => {
    return `${data?.first_name ?? ''}${data?.middle_name ? ' ' + data?.middle_name : ''} ${data?.last_name ?? ''} ${data?.name_suffix ?? ''}`;
  };
  const headerComponent = () => (
    <>
      <View
        style={[
          styles.adViewContainer,
          { backgroundColor: Color.transparent },
        ]}>
        <DuprMenuItem
          icon={<DuprDoublesIcon color={theme.colors.primary} />}
          count={fixUserDuprRating(
            isDuprConnected
              ? data?.dupr_doubles
              : data?.self_skill_doubles
                ? data?.self_skill_doubles?.title
                : 0,
          )}
          label={Labels.ratings.Doubles}
          isSelfRating={!isDuprConnected}
        />
        <DuprMenuItem
          icon={<DuprSinglesIcon color={theme.colors.primary} />}
          count={fixUserDuprRating(
            isDuprConnected
              ? data?.dupr_singles
              : data?.self_skill_singles
                ? data?.self_skill_singles?.title
                : 0,
          )}
          label={Labels.ratings.Singles}
          isSelfRating={!isDuprConnected}
        />
        <DuprMenuItem
          icon={<DuprSkinySinglesIcon color={theme.colors.primary} />}
          count={fixUserDuprRating(
            data?.skinny_singles_rating
              ? data?.skinny_singles_rating
              : data?.self_skill_skinny_singles
                ? data?.self_skill_skinny_singles?.title
                : 0,
          )}
          label={Labels.ratings.Skinny_Singles}
          isSelfRating={
            !data?.skinny_singles_rating && data?.self_skill_skinny_singles
              ? true
              : false
          }
        />
      </View>
      {locationData?.locations?.length > Length.length0 && (
        <Text
          content={'Labels.homeFeed.locations'}
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansSemiBold}
          style={styles.heading}
        />
      )}
    </>
  );

  const onClickMore = async () => {
    setSheetVisible(false);
    if (isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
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
    setMyChatChannel(channel);
    if (channel?.myPushTriggerOption === ChatEnum.off) {
      setIsMute(true);
    } else {
      setIsMute(false);
    }
    setSheetVisible(true);
  };

  return (
    <CommonSafeAreaView>
      <Header
        goBack={() => handleBack()}
        title={t('Buttons.BACK')}
        disabledHeaderRight={false}
        onPressRightText={() => onPressSetting()}
      />
      <View style={[globalStyles.backgroundColorJetBlack, globalStyles.flex1]}>
        {!showIndicator && !loading && !isLocationLoading ? (
          <View style={styles.semiContainer}>
            <View style={styles.actionButtons}>
              <Pressable onPress={() => setIsOpenProfilePic(true)}>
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
              </Pressable>

              <TouchableOpacity
                style={[
                  styles.statusViewContainer,
                  { backgroundColor: getUserStatusColor(userStatus, theme) },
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
              </TouchableOpacity>
            </View>
            <View style={styles.addressContainer}>
              <Text content={getUserFullName()} style={styles.userNameFont} />
              <Text
                content={
                  data?.dob
                    ? ' ' + `(${moment().diff(moment(data?.dob), 'years')})`
                    : ''
                }
                style={styles.userCountFont}
              />
            </View>
            {getUserAddress(data) ? (
              <View style={styles.addressContainer}>
                <Text
                  content={getUserAddress(data)}
                  style={styles.userLocation}
                />
              </View>
            ) : null}
            {userData?.is_friend && userData?.friends_count ? (
              <View style={styles.friendsCount}>
                <Text
                  content={userData?.friends_count ?? 0}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontMedium1}
                />
                <Text
                  content={` ${t('Labels.exploreScreen.Friends')}`}
                  fontFamily={Fonts.workSansMedium}
                  fontSize={FontSizes.fontSmall4}
                  color={theme.colors.userProfileLocationTxt}
                />
              </View>
            ) : null}
            {userData?.is_friend && userData?.friends_since ? (
              <Text
                content={`${t('Labels.myAccount.friendSince')} ${formatDate(userData?.friends_since)}`}
                fontFamily={Fonts.interRegular}
                fontSize={FontSizes.fontSmall4}
                color={theme.colors.userProfileLocationTxt}
              />
            ) : null}
            <View style={styles.actionButtons}>
              {!userData?.friend_request_by_user &&
              !userData?.friend_request_by_me ? (
                <TouchableOpacity
                  onPress={() => handleFollow()}
                  disabled={userData?.friend_request_by_me}
                  style={[
                    userData?.is_friend
                      ? styles.followButton
                      : styles.unFollowButton,
                  ]}>
                  <Text
                    content={
                      userData?.is_friend
                        ? t('Buttons.UNFRIEND')
                        : t('Buttons.FRIEND')
                    }
                    style={[
                      userData?.is_friend
                        ? styles.buttonText
                        : styles.unFollowButtonText,
                    ]}
                  />
                </TouchableOpacity>
              ) : null}
              <TouchableOpacity
                onPress={() => onClickMessage()}
                style={styles.followButton}>
                <Text content={t('Buttons.CHAT')} style={styles.buttonText} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => onClickMore()}
                style={styles.moreButton}>
                <Text content="•••" />
              </TouchableOpacity>
            </View>
            {userData?.friend_request_by_user ? (
              <>
                <Text
                  content={'Labels.myAccount.receivedRequest'}
                  style={styles.requestText}
                />
                <View style={styles.actionButtons}>
                  <Button
                    title={'Buttons.ACCEPT'}
                    role={ButtonRole.primary}
                    onPress={() => confirmFriendRequest(userId)}
                    titleStyle={[styles.textStyle]}
                    style={styles.btnStyle}
                  />
                  <Button
                    title={'Buttons.DECLINE'}
                    role={ButtonRole.transparentContainerYellow}
                    onPress={() => handleDeclineRequest(userId)}
                    titleStyle={styles.textStyle}
                    style={styles.btnStyle}
                  />
                </View>
              </>
            ) : null}
            {userData?.friend_request_by_me ? (
              <>
                <Text
                  content={`${t('Labels.myAccount.sentRequestOn')} ${formatDate(userData?.friend_request_date)} `}
                  style={styles.requestText}
                />
                <View style={styles.actionButtons}>
                  <Button
                    title={'Buttons.RESEND'}
                    role={ButtonRole.primary}
                    onPress={handleResendInvite}
                    titleStyle={[styles.textStyle]}
                    style={styles.btnStyle}
                  />
                  <Button
                    title={'Buttons.DELETE'}
                    role={ButtonRole.transparentContainerYellow}
                    onPress={() => setShowDeleteModal(true)}
                    titleStyle={styles.textStyle}
                    style={styles.btnStyle}
                  />
                </View>
              </>
            ) : null}
            <View style={globalStyles.flex1}>
              <FlatList
                ListHeaderComponent={headerComponent}
                data={locationData?.locations || []}
                renderItem={({ item }) => (
                  <ListItem item={item} isBack={true} />
                )}
                keyExtractor={court => court.court_id}
              />
            </View>
          </View>
        ) : (
          <ActivityIndicatorComponent
            withModal={false}
            visible={loading || showIndicator || isLocationLoading}
          />
        )}

        <AlertModal
          isSheetVisible={alertModal}
          setSheetVisible={setAlertModal}
          alertFor={alertFor}
          unfollowUser={unfollowUser}
          blockUser={blockUser}
          subTitle={
            alertFor === t('Labels.contacts.block') && userData?.is_friend
              ? t('Labels.myAccount.userWillUnfriended')
              : ''
          }
        />
        <ShareLinkModal
          isSheetVisible={shareModal}
          setSheetVisible={setShareModal}
          link={shareUrl}
          shareMessage={`${t('ShareTexts.otherUserProfileShare', { userName: userName, profileName: getUserFullName() })}`}
          title={'Labels.contacts.shareUserProfile'}
          onCloseShare={onCloseShare}
        />
        <ReportSuccessModal
          isSheetVisible={reportSuccessModal}
          setSheetVisible={setReportSuccessModal}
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
        <CommonAlertModal
          showBlurBackground
          isSheetVisible={showConfirmRequest}
          setSheetVisible={val => setShowConfirmRequest(val)}
          onPressFilledButton={() => confirmFriendRequest()} // call start over api here with pool ids
          onPressTransparentButton={() => setShowConfirmRequest(false)}
          content={'Labels.myAccount.declineRequestMsg'}
          contentStyle={styles.contentStyle}
        />
        <CommonAlertModal
          showBlurBackground
          isSheetVisible={showDeleteModal}
          setSheetVisible={val => setShowDeleteModal(val)}
          onPressFilledButton={confirmDeleteInvite}
          onPressTransparentButton={() => setShowDeleteModal(false)}
          content="Labels.myAccount.deleteRequestMsg"
          contentStyle={styles.contentStyle}
        />
        <CommonAlertModal
          showBlurBackground
          isSheetVisible={openAlreadyMuteModal}
          setSheetVisible={val => setOpenAlreadyMuteModal(val)}
          onPressFilledButton={confirmUnmute}
          onPressTransparentButton={() => setOpenAlreadyMuteModal(false)}
          content="Labels.myAccount.alreadyMuteUser"
          contentStyle={styles.contentStyle}
        />
        <CommonAlertModal
          showBlurBackground
          isSheetVisible={openMuteModal}
          setSheetVisible={val => setOpenMuteModal(val)}
          onPressFilledButton={confirmMute}
          onPressTransparentButton={() => setOpenMuteModal(false)}
          content="Labels.myAccount.muteUser"
          contentStyle={styles.contentStyle}
        />
        <ProfileOptionOthers
          isSheetVisible={isSheetVisible}
          setSheetVisible={setSheetVisible}
          onPressReport={onPressReport}
          onPressShare={onPressShare}
          onPressBlock={onPressBlock}
          isBlocked={isBlocked}
          onPressMute={onPressMute}
        />
        <FullScreenImageModal
          visible={isOpenProfilePic}
          onClose={() => setIsOpenProfilePic(false)}
          imageUri={
            data?.profile_image
              ? { uri: data?.profile_image }
              : CHAT_USER_DEFAULT_PIC
          }
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default UserProfileOther;
