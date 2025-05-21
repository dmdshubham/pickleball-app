/* eslint-disable complexity */
import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  Pressable,
  FlatList,
} from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack, navigate } from '@utils/navUtils';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import AlertModal from '../UserProfile/component/AlertModal';
import ReportUserModal from '../UserProfile/component/ReportUserModal';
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
  getUserStatusColor,
} from '@utils/commonUtils';
import {
  SendbirdGroupChannel,
  SendbirdGroupChannelCreateParams,
} from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useFollowUser from '@redux/hooks/useFollowUser';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import useBlockUser from '../UserProfile/hooks/useBlockUser';
import useUnblockUser from '../UserProfile/hooks/useUnblockUser';
import { useDispatch } from 'react-redux';
import useReportUser from '../UserProfile/hooks/useReportUser';
import CommonAlertModal from '@components/CommonAlertModal';
import { AppDispatch } from '@redux/store';
import { Labels } from '@constants/labels';
import Resting from '@components/Resting';
import LookingToPlay from '@components/LookingToPlay';
import OnTheCourt from '@components/OnTheCourt';
import { DuprMenuItem } from '../UserProfile/MenuItems';
import DuprDoublesIcon from '@assets/images/duprDoublesIcon';
import DuprSinglesIcon from '@assets/images/duprSinglesIcon';
import DuprSkinySinglesIcon from '@assets/images/duprSkinySinglesIcon';
import moment from 'moment';
import ComingSoonModal from '@components/ComingSoonModal';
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
import globalStyles from '@styles/globalStyles';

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
  const [reportModal, setReportModal] = useState(false);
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

  const { followUser } = useFollowUser();
  const [data, setData] = useState();
  const [userData, setUserData] = useState();

  const [isBlocked, setIsBlocked] = useState(false);
  const { handleReportUser } = useReportUser();
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [showConfirmRequest, setShowConfirmRequest] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [declineFriendId, setDeclineFriendId] = useState<string | null>(null);
  const [shareModal, setShareModal] = useState<boolean>(false);
  const [isDuprConnected, setIsDuprConnected] = useState<boolean>(true);
  const { triggerPaywall } = usePaywall();
  const [isOpenProfilePic, setIsOpenProfilePic] = useState(false);

  const [isComingSoonVisible, setIsComingSoonVisible] =
    useState<boolean>(false);
  const [userStatus, setUserStatus] = useState<string>('');

  useEffect(() => {
    if (userData && userData?.user_status) {
      setUserStatus(getStatusNameById(userData?.user_status.status));
    }
  }, [userData]);

  useEffect(() => {
    fetchUserProfileData();
    getUserLocations(locationIds);
  }, []);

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
    setTimeout(() => {
      setShareModal(true);
    }, Timeout.timeout200);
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

  const reportUser = (groupDescription?: string) => {
    const params = {
      user_id: userId,
      reason: groupDescription ?? '',
    };
    handleReportUser(params);
    setAlertModal(false);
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
    if (isBlocked) {
      ShowGlobalToast('Labels.toast.canNotChat', ToastEnumType.error);
    } else if (userData?.is_friend) {
      createChatRoom();
    } else {
      triggerPaywall({
        offeringKey: PAYWALL_OFFERINGS.CHAT,
        onAlreadySubscribed: () => {
          createChatRoom();
        },
      });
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

  const replaceToGroupChannelScreen = (channel: SendbirdGroupChannel) => {
    navigate(GROUP_CHANNEL, { channelUrl: channel.url });
  };

  const handleFollow = () => {
    if (!userData.is_friend) {
      if (isBlocked) {
        ShowGlobalToast(
          'Labels.toast.canNotSendFriendRequest',
          ToastEnumType.error,
        );
      } else {
        followUser(userId); // Send Friend Request
        const updatedUserData = {
          ...userData,
          friend_request_by_me: true,
          friend_request_date: new Date(),
        };
        setUserData(updatedUserData);
        ShowGlobalToast(
          'Labels.toast.sendRequest',
          ToastEnumType.success,
          Durations.High,
          ToastEnumType.modal,
        );
      }
    } else {
      openUnfriendConfirmation();
    }
    getUserProfileDetails(userId);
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
  const getAddress = () => {
    var completeAddress = '';
    if (data) {
      const {
        city = '',
        state_abbreviation = '',
        country_abbreviation = '',
      } = data;
      if (city) {
        completeAddress += city;
      }
      if (state_abbreviation) {
        completeAddress += completeAddress
          ? `, ${state_abbreviation}`
          : state_abbreviation;
      }
      if (country_abbreviation) {
        completeAddress += completeAddress
          ? `, ${country_abbreviation}`
          : country_abbreviation;
      }
    }
    return completeAddress;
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
    ShowGlobalToast(
      'Labels.toast.resendRequest',
      ToastEnumType.success,
      Durations.High,
      ToastEnumType.modal,
    );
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
          icon={<DuprDoublesIcon />}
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
          icon={<DuprSinglesIcon />}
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
          icon={<DuprSkinySinglesIcon />}
          count={fixUserDuprRating(
            data?.self_skill_skinny_singles
              ? data?.self_skill_skinny_singles?.title
              : 0,
          )}
          label={Labels.ratings.Skinny_Singles}
          isSelfRating={true}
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
  return (
    <CommonSafeAreaView style={styles.container}>
      {
        <ActivityIndicatorComponent
          withModal={true}
          visible={loading || showIndicator || isLocationLoading}
        />
      }
      <Header
        goBack={() => handleBack()}
        title={t('Buttons.BACK')}
        titleStyle={styles.headerTitle}
        containerStyle={styles.headerContainer}
        disabledHeaderRight={false}
        onPressRightText={() => onPressSetting()}
      />
      {!showIndicator ? (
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
                  { borderColor: getUserStatusColor(userStatus) },
                ]}
              />
            </Pressable>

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
          {getAddress() ? (
            <View style={styles.addressContainer}>
              <Text content={getAddress()} style={styles.userLocation} />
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
                color={Color.lightGrey}
              />
            </View>
          ) : null}
          {userData?.is_friend && userData?.friends_since ? (
            <Text
              content={`${t('Labels.myAccount.friendSince')} ${formatDate(userData?.friends_since)}`}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              color={Color.lightGrey}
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
              onPress={() => setSheetVisible(true)}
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
                  title={'Buttons.CONFIRM'}
                  role={ButtonRole.primary}
                  onPress={() => confirmFriendRequest(userId)}
                  titleStyle={[styles.textStyle, { color: Color.black }]}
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
                  titleStyle={[styles.textStyle, { color: Color.black }]}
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
              renderItem={({ item }) => <ListItem item={item} isBack={true} />}
              keyExtractor={court => court.court_id}
            />
          </View>
        </View>
      ) : null}

      <AlertModal
        isSheetVisible={alertModal}
        setSheetVisible={setAlertModal}
        alertFor={alertFor}
        unfollowUser={unfollowUser}
        isBlocked={isBlocked}
        blockUser={blockUser}
        reportUser={reportUser}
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
      <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
      <ProfileOptionOthers
        isSheetVisible={isSheetVisible}
        setSheetVisible={setSheetVisible}
        onPressReport={onPressReport}
        onPressShare={onPressShare}
        onPressBlock={onPressBlock}
        isBlocked={isBlocked}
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
    </CommonSafeAreaView>
  );
};

export default UserProfileOther;
