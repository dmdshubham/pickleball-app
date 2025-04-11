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
import AlertModal from '../UserProfile/component/AlertModal';
import ReportUserModal from '../UserProfile/component/ReportUserModal';
import {
  UserProfileLink,
} from '../../data/DummyDataList';

import { useTranslation } from 'react-i18next';
import ReportSuccessModal from '../UserProfile/component/ReportSuccessModal';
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
import { UserPaddleDataProps } from '../UserProfile/types';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import useBlockUser from '../UserProfile/hooks/useBlockUser';
import useUnblockUser from '../UserProfile/hooks/useUnblockUser';
import { useBlockedAccounts } from '@redux/hooks/useBlockAccounts';
import { useDispatch, useSelector } from 'react-redux';
import useReportUser from '../UserProfile/hooks/useReportUser';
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
} from '../UserProfile/MenuItems';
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
import ShareLinkModal from '../UserProfile/component/ShareLinkModal';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import ProfileOptionOthers from '@screens/UserProfile/component/ProfileOptionOthers';

const UserProfileOther = ({}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const { sdk, currentUser } = useSendbirdChat();
  const userProps = useUserTrackingProps();
  const route = useRoute();
  const { userId } = route?.params;
  const isLoggedinUser = checkIsLoginUser(userId);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [reportModal, setReportModal] = useState(true);
  const [reportSuccessModal, setReportSuccessModal] = useState(false);
  const [alertFor, setAlertFor] = useState('');
  const { handleBlockUser, blockUserData } = useBlockUser();
  const { handleUnblockUser, unblockUserData } = useUnblockUser();
  const [showIndicator, setShowIndicator] = useState<boolean>(false);

  const { loading, getUserProfileDetails } = useGetUserProfile();

  //   const { userData } = useSelector(
  //     (state: RootState) => state?.reducer?.getUserDetails,
  //   );

  const { followUser, unFollowUser } = useFollowUser();
  const [oldData, setData] = useState(userData);
  const { getBlockList } = useBlockedAccounts();
  const { blockUserList } = useSelector(
    (state: RootState) => state?.reducer?.blockUserList,
  );
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );

  const userData = {
    get_user_response: {
      email: 'l1@test.com',
      uuid: '8dbb89b9-c117-47e9-a98a-914b3b7cba21',
      first_name: 'dd',
      last_name: 'dhanani',
      token: '',
      expiration: '',
      is_completed: false,
      phone: '9725607674',
      city: 'Miami',
      zip: '00000',
      phone_country_calling_code: '',
      role_permissions: {
        system_role_permissions: null,
        organization_role_permissions: null,
      },
      pb_uuid: '',
      profile_step: 0,
      dob: '1983-01-02T00:00:00Z',
      gender: 'M',
      single_rating: 0,
      doubles_rating: 0,
      mixed_rating: 0,
      country: {
        id: '101',
        international_country_calling_code: '+91',
        title: 'India',
        display_order: '',
        abbreviation: 'IND',
      },
      state: {
        id: '12',
        abbreviation: '',
        title: 'Gujarat',
      },
      timezone: {
        abbreviation: 'AST',
        daylight_change: '2023-03-12T08:00:00Z',
        daylight_saving_abbreviation: 'ADT',
        daylight_saving_utc_offset: -3,
        full_name: 'Atlantic Standard Time',
        has_dst: true,
        iana_tz_identifier: 'Atlantic/Bermuda',
        id: '1',
        name: 'Atlantic',
        non_daylight_change: '2023-11-05T07:00:00Z',
        utc_offset: -4,
      },
      dupr_id: '',
      dupr_singles: 0,
      dupr_doubles: 0,
      skinny_singles_rating: 2,
      last_active_date: '2025-04-09T00:00:00Z',
      middle_name: 'john',
      name_suffix: '',
      nickname: 'nick',
      address_1: 'highway',
      address_2: 'road',
      self_skill_doubles_id: '0',
      self_skill_mixed_id: '0',
      self_skill_singles_id: '0',
      self_skill_skinny_singles_id: '0',
      show_city_to_public: true,
      show_state_to_public: true,
      show_only_first_initial_of_last_name_to_public: false,
    },
    friends_count: 1,
    is_friend: true,
    friends_since: '2025-04-10T07:44:58Z',
    has_friend_request: false,
    user_status: {
      uuid: '8dbb89b9-c117-47e9-a98a-914b3b7cba21',
      status: 3,
      playing_location_id: 100,
      preferred_locations: null,
      play_anytime: true,
      visibility: 0,
    },
  };

  const data = userData.get_user_response;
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
      //   setDuprId(userRatings?.dupr_id ?? data?.ratings?.dupr_id);
      //   setDuprSingles(userRatings?.singles ?? data?.ratings?.singles);
      //   setDuprDoubles(userRatings?.doubles ?? data?.ratings?.doubles);
      //   setDuprSkinnySinglesRating(data?.skinny_singles_rating);
    }
  }, [data, userRatings]);
  const { getUserDetailAPI } = useGetUserDetails();

  //   useEffect(() => {
  //     if (isFocused) {
  //       getUserDetailAPI();
  //     }
  //   }, [isFocused]);

  //   useEffect(() => {
  //     if (userData) {
  //     //   setData(userData);
  //     }
  //   }, [userData]);
  //   useFocusEffect(
  //     useCallback(() => {
  //       let id = '';
  //       if (userId) {
  //         id = userId;
  //       } else {
  //         id = userData?.uuid;
  //       }
  //       id && getUserProfileDetails(id);
  //     }, [isFocused, userId]),
  //   );

  //   useEffect(() => {
  //     if (reportUserData?.success) {
  //       setReportSuccessModal(true);
  //     }
  //     clearReportUserStateData();
  //   }, [reportUserData]);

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

  const _handleQrValue = (val?: string) => {};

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
    const stateVar = state ? `, ${state.abbreviation}` : '';
    const countryVar = country ? `, ${country.abbreviation}` : '';
    return `${city}${stateVar}${countryVar}`;
  };

  const onPressUnFriend = () => {

  }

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
              <Text
                content={`${data?.state.title}`}
                style={styles.userLocation}
              />
            ) : null}
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              onPress={() => handleFollow()}
              style={[
                !userData?.is_friend
                  ? styles.followButton
                  : styles.unFollowButton,
              ]}>
              <Text
                content={
                  !userData?.is_friend
                    ? t('Buttons.FRIEND')
                    : t('Buttons.UNFRIEND')
                }
                style={[
                  !userData?.is_friend
                    ? styles.buttonText
                    : styles.unFollowButtonText,
                ]}
              />
            </TouchableOpacity>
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
          <View
            style={[
              styles.adViewContainer,
              { backgroundColor: Color.transparent },
            ]}>
            <DuprMenuItem
              icon={<DuprDoublesIcon />}
              count={fixUserDuprRating(data.single_rating)}
              label={Labels.ratings.Doubles}
            />
            <DuprMenuItem
              icon={<DuprSinglesIcon />}
              count={fixUserDuprRating(data.doubles_rating)}
              label={Labels.ratings.Singles}
            />
            <DuprMenuItem
              icon={<DuprSkinySinglesIcon />}
              count={fixUserDuprRating(data.skinny_singles_rating)}
              label={Labels.ratings.Skinny_Singles}
            />
          </View>
        </View>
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

      <ProfileOptionOthers
        isSheetVisible={isSheetVisible}
        // blockUserId={blockUserId}
        setSheetVisible={setSheetVisible}
        onPressReport={onPressReport}
        // selectedItem={selectedItem}
        onPressShare={onPressShare}
        // onPressUnFriend={onPressUnFriend}
        onPressBlock={onPressBlock}
      />
    </CommonSafeAreaView>
  );
};

export default UserProfileOther;
