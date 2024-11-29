import React, { useEffect, useState } from 'react';
import {
  TouchableOpacity,
  View,
  SafeAreaView,
  FlatList,
  Image,
  ScrollView,
} from 'react-native';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack, navigate, replace } from '@utils/navUtils';
import {
  CHAT_USER_DEFAULT_PIC,
  Location_marker,
  PaddleLocked,
} from '@assets/images';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import ProfileOptionModal from './component/ProfileOptionModal';
import AlertModal from './component/AlertModal';
import ReportUserModal from './component/ReportUserModal';
import { ProfileActivityData, ProfileUserData } from '../../data/DummyDataList';
import { UserProfileEnum } from '@enums/ENUM';
import { useTranslation } from 'react-i18next';
import ReportSuccessModal from './component/ReportSuccessModal';
import { useRoute } from '@react-navigation/native';
import useGetUserProfile from '@redux/hooks/useGetUserProfile';
import { ChatEnum, Color, Fonts, FontSizes, IconSize } from '@constants/common';
import {
  COURT_INFO,
  GROUP_CHANNEL,
  GROUP_CHANNEL_CREATE,
  MY_ACCOUNT,
  USER_PROFILE,
} from '@constants/screens';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Settings from '@assets/images/settings';
import { checkIsLoginUser } from '@utils/commonUtils';
import {
  SendbirdGroupChannel,
  SendbirdGroupChannelCreateParams,
} from '@sendbird/uikit-utils';
import { useSendbirdChat } from '@sendbird/uikit-react-native';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

const UserProfile = ({}) => {
  const { t } = useTranslation();
  const { sdk, currentUser } = useSendbirdChat();
  const userProps = useUserTrackingProps();
  const route = useRoute();
  const { userId } = route.params;
  const [selectedTab, setSelectedTab] = useState(UserProfileEnum.ACTIVITIES);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [reportModal, setReportModal] = useState(false);
  const [reportSuccessModal, setReportSuccessModal] = useState(false);
  const [alertFor, setAlertFor] = useState('');
  const {
    data,
    paddleData,
    loading,
    error,
    getUserProfileDetails,
    getUserPaddleDetails,
  } = useGetUserProfile();

  useEffect(() => {
    if (userId) {
      getUserProfileDetails(userId);
      getUserPaddleDetails(userId);
    }
  }, [userId]);

  const onPressShare = () => {};
  const unfollowUser = () => {};
  const reportUser = () => {
    setReportModal(false);
    setReportSuccessModal(true);
  };

  const onPressUnfollow = () => {
    setSheetVisible(false);
    setAlertFor(t('Labels.contacts.unfollow'));
    setAlertModal(true);
  };

  const onPressBlock = () => {
    setSheetVisible(false);
    setAlertFor(t('Labels.contacts.block'));
    setAlertModal(true);
  };

  const onPressReport = () => {
    setSheetVisible(false);
    setReportModal(true);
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

  const renderPaddleList = ({ item }: any) => {
    return (
      <View style={styles.paddleContainer}>
        {item.is_disabled ? (
          <PaddleLocked style={styles.paddleIcon} />
        ) : (
          <Image
            source={{ uri: item.image }}
            style={styles.paddleIcon}
            resizeMode="contain"
          />
        )}
        {!item.is_disabled ? (
          <TouchableOpacity
            style={styles.locationView}
            onPress={() => {
              openCourtInfo(item?.location_id);
              amplitudeTrackEvent(`${item.name} clicked`, userProps, {
                screenName: USER_PROFILE,
              });
            }}>
            <Location_marker />
            <Text
              content={item.name}
              fontFamily={Fonts.sfProRegular}
              fontSize={FontSizes.fontSmall2}
              style={styles.address}
              numberOfLines={1}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    );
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

  const onPressSetting = () => {
    navigate(MY_ACCOUNT);
  };

  return (
    <SafeAreaView style={[globalStyles.flex1, styles.container]}>
      <ActivityIndicatorComponent visible={loading} />
      <Header
        goBack={() => goBack()}
        title={t('Labels.contacts.profile')}
        titleStyle={styles.headerTitle}
        rightElement={
          !checkIsLoginUser(userId) ? (
            <Settings
              color={Color.white}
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
              style={styles.profileImageView}
            />
            <View style={styles.detailContainer}>
              <Text
                content={data?.first_name + ' ' + data?.last_name}
                style={styles.userNameFont}
              />
              <Text
                content={ProfileUserData?.country}
                style={styles.userLocation}
              />
            </View>
          </View>

          <View style={styles.followerContainer}>
            <View style={styles.followerBoxView}>
              <Text content={data?.matches} style={styles.followerNumber} />
              <Text
                content={t('Labels.contacts.matches')}
                style={styles.followerLabel}
              />
            </View>
            <View style={styles.followerBoxView}>
              <Text
                content={data?.followers_count}
                style={styles.followerNumber}
              />
              <Text
                content={t('Labels.contacts.followers')}
                style={styles.followerLabel}
              />
            </View>
            <View style={styles.followerBoxView}>
              <Text
                content={data?.following_count}
                style={styles.followerNumber}
              />
              <Text
                content={t('Labels.contacts.following')}
                style={styles.followerLabel}
              />
            </View>
          </View>

          {checkIsLoginUser(userId) ? (
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.followButton}>
                <Text
                  content={t('Labels.contacts.unfollow')}
                  style={styles.buttonText}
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
          ) : null}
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
            renderItem={renderLocationCard}
            scrollEnabled={false}
            contentContainerStyle={styles.flatlistStyle}
          />
        ) : (
          <FlatList
            key="paddles"
            data={paddleData}
            extraData={paddleData}
            renderItem={renderPaddleList}
            numColumns={2}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnView}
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
      />

      <AlertModal
        isSheetVisible={alertModal}
        setSheetVisible={setAlertModal}
        alertFor={alertFor}
        unfollowUser={unfollowUser}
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
    </SafeAreaView>
  );
};

export default UserProfile;
