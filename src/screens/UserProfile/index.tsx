import React, { useState } from 'react';
import {
  TouchableOpacity,
  View,
  SafeAreaView,
  FlatList,
  Image,
} from 'react-native';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import Header from '@components/Header';
import { goBack } from '@utils/navUtils';
import { ProfileShareIcon } from '@assets/images/profileShareIcon';
import { CHAT_USER_DEFAULT_PIC, PaddleLocked } from '@assets/images';
import LocationCard from '@screens/HomeFeed/GamesNearYou/ListItem/ListItem';
import ProfileOptionModal from './component/ProfileOptionModal';
import AlertModal from './component/AlertModal';
import ReportUserModal from './component/ReportUserModal';
import { ProfileActivityData, ProfileUserData } from '../../data/DummyDataList';
import { UserProfileEnum } from '@enums/ENUM';
import { useTranslation } from 'react-i18next';
import ReportSuccessModal from './component/ReportSuccessModal';

const UserProfile = ({}) => {
  const { t } = useTranslation();
  const [selectedTab, setSelectedTab] = useState(UserProfileEnum.ACTIVITIES);
  const [isSheetVisible, setSheetVisible] = useState(false);
  const [alertModal, setAlertModal] = useState(false);
  const [reportModal, setReportModal] = useState(false);
  const [reportSuccessModal, setReportSuccessModal] = useState(false);
  const [alertFor, setAlertFor] = useState('');
  const [paddleList, setPaddleList] = useState([{}, {}]);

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

  const renderPaddleList = ({ item }: any) => {
    return (
      <View style={styles.paddleContainer}>
        <PaddleLocked style={styles.paddleIcon} />
      </View>
    );
  };

  return (
    <SafeAreaView style={[globalStyles.flex1, styles.container]}>
      <Header
        goBack={() => goBack()}
        title={t('Labels.contacts.profile')}
        titleStyle={styles.headerTitle}
        rightElement={<ProfileShareIcon />}
        disabledHeaderRight={false}
        onPressRightText={() => {}}
      />

      <View style={styles.semiContainer}>
        <View style={styles.userprofileView}>
          <Image
            source={CHAT_USER_DEFAULT_PIC}
            style={styles.profileImageView}
          />
          <View style={styles.detailContainer}>
            <Text content={ProfileUserData?.name} style={styles.userNameFont} />
            <Text
              content={ProfileUserData?.country}
              style={styles.userLocation}
            />
          </View>
        </View>

        <View style={styles.followerContainer}>
          <View style={styles.followerBoxView}>
            <Text
              content={ProfileUserData?.matches}
              style={styles.followerNumber}
            />
            <Text
              content={t('Labels.contacts.matches')}
              style={styles.followerLabel}
            />
          </View>
          <View style={styles.followerBoxView}>
            <Text
              content={ProfileUserData?.followers}
              style={styles.followerNumber}
            />
            <Text
              content={t('Labels.contacts.followers')}
              style={styles.followerLabel}
            />
          </View>
          <View style={styles.followerBoxView}>
            <Text
              content={ProfileUserData?.following}
              style={styles.followerNumber}
            />
            <Text
              content={t('Labels.contacts.following')}
              style={styles.followerLabel}
            />
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.followButton}>
            <Text
              content={t('Labels.contacts.unfollow')}
              style={styles.buttonText}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.followButton}>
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
          data={paddleList}
          extraData={paddleList}
          renderItem={renderPaddleList}
          numColumns={2}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          scrollEnabled={false}
          columnWrapperStyle={styles.columnView}
        />
      )}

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
