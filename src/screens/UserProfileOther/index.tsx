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
import { removeFriend } from '@screens/Friends/reducers/removeFirendSlice';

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
  const [reportModal, setReportModal] = useState(false);
  const [reportSuccessModal, setReportSuccessModal] = useState(false);
  const [alertFor, setAlertFor] = useState('');
  const { handleBlockUser, blockUserData } = useBlockUser();
  const { handleUnblockUser, unblockUserData } = useUnblockUser();
  const [showIndicator, setShowIndicator] = useState<boolean>(false);

  const { loading, getUserProfileDetails } = useGetUserProfile();

  const { followUser, unFollowUser } = useFollowUser();
  const [data, setData] = useState();
  const [userData, setUserData] = useState();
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
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [shareModal, setShareModal] = useState<boolean>(false);

  const [isComingSoonVisible, setIsComingSoonVisible] =
    useState<boolean>(false);
  const [userStatus, setUserStatus] = useState<string>('');
  useEffect(() => {
    setUserStatus(getStatusNameById(status));
  }, [status]);

    useEffect(() => {
      fetchUserProfileData()
    }, []);

    const fetchUserProfileData = async() => {
      const userDataRes =  await getUserProfileDetails(userId);
      setUserData(userDataRes)
      setData(userDataRes?.get_user_response);
    }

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

  const reportUser = (groupDescription?: string) => {
    const params = {
      user_id: userId,
      reason: groupDescription ?? "",
    };
    handleReportUser(params);
    setAlertModal(false);
  };

  // const onPressUnfollow = () => {
  //   setSheetVisible(false);
  //   if (data?.is_followed) {
  //     setAlertFor(t('Labels.contacts.unfollow'));
  //     setAlertModal(true);
  //   } else {
  //     handleFollow();
  //   }
  // };

  const onPressBlock = () => {
    setSheetVisible(false);
    setAlertFor(
      isBlocked ? t('Labels.contacts.unBlock') : t('Labels.contacts.block'),
    );
    setAlertModal(true);
  };

  const onPressReport = () => {
    setSheetVisible(false);
    setAlertFor(
        t('Labels.contacts.report'),
    );
    setAlertModal(true);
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
      ...userData,
      is_friend: !userData.is_friend,
    };
    if (updatedUserData.is_friend) {
      followUser(userId);
    } else {
      dispatch(removeFriend(userId));

    }
    setUserData(updatedUserData);
    getUserProfileDetails(userId);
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
    const { city = '', state, country } = data;
    var completeAddress = '';
    if(city){
      completeAddress += city
    }
    const stateVar = state?.abbreviation ?? '';
    if(stateVar){
      completeAddress += completeAddress ? `, ${stateVar}` : stateVar
    }
    const countryVar = country?.abbreviation ?? '';
    if(countryVar){
      completeAddress += completeAddress ? `, ${countryVar}` : countryVar
    }
    return completeAddress;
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
            {data?.city || data?.state ? (
              <Text content={getAddress()} style={styles.userLocation} />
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
              count={fixUserDuprRating(data?.single_rating ?? 0)}
              label={Labels.ratings.Doubles}
            />
            <DuprMenuItem
              icon={<DuprSinglesIcon />}
              count={fixUserDuprRating(data?.doubles_rating ?? 0)}
              label={Labels.ratings.Singles}
            />
            <DuprMenuItem
              icon={<DuprSkinySinglesIcon />}
              count={fixUserDuprRating(data?.skinny_singles_rating ?? 0)}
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
        onPressBlock={onPressBlock}
      />
    </CommonSafeAreaView>
  );
};

export default UserProfileOther;
