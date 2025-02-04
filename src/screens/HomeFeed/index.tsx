import React, { useEffect, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import TabHeader from '@components/TabHeader';
import NearbyTab from './NearbyTab';
import { styles } from './styles';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import TopBar from '@components/TopBar';
import {
  HOME_FEED,
  LOGIN_WELCOME,
  PERSONAL_INFO,
  PROFILE_AVAILABILITY,
  PROFILE_GAME_INFO,
  PROFILE_SET_LOCATION,
  SET_STATUS_NAVIGATOR,
} from '@constants/screens';
import { navigate, replace } from '@utils/navUtils';
import { useDispatch, useSelector } from 'react-redux';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { RootState } from '@redux/store';
import { unAuthUser } from '@redux/reducers/authRoles';
import Card from '@components/Card';
import Text from '@components/Text';
import ProgressView from '@components/ProgressView';
import RightChevron from '@assets/images/rightChevron';
import { Color, Spacing, Steps } from '@constants/common';
import { DefaultUserImg } from '@assets/images';
import SignUpModal from '@components/SignUpModal';
import { getUserRole, isGuestUser, useUserRole } from '@utils/authRoles';
import { AuthRoles } from '@enums/ENUM';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useGetAvailableTime } from '@screens/ProfileAvailability/hooks/useGetAvailableTime';
import { useIsFocused } from '@react-navigation/native';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import * as screen from '@constants/screens';
import globalStyles from '@styles/globalStyles';
import { useAmenities } from '@redux/hooks/useAmenities';
import { useNetlinesAndSurfaces } from '@redux/hooks/useNetlines';
import { Labels } from '@constants/labels';

const HomeFeed = () => {
  const [tabName, setTab] = useState('Labels.homeFeed.Nearby');
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || '',
  );
  const { getStatus } = useUserStatus();
  const [userStatus, setUserStatus] = useState<string>('');
  const { getFavCourt } = useFavCourtLocation();
  const { getData } = useGetAvailableTime();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const { getUserDetailAPI } = useGetUserDetails();
  const role = useUserRole();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const userProps = useUserTrackingProps();

  const { getAmenitiesData } = useAmenities();
  const { getNetlinesAndSurfaceData } = useNetlinesAndSurfaces();

  useEffect(() => {
    if (!isGuestLogin) {
      getUserDetailAPI();
      getStatus();
      getFavCourt(); // get fav courts
      getData(); // get availibility
      getAmenitiesData();
      getNetlinesAndSurfaceData();
    }
  }, []);

  useEffect(() => {
    if (!isGuestLogin) {
      getUserDetailAPI();
    }
  }, [isFocused]);

  useEffect(() => {
    if (status == Labels.setStatus.playing) {
      setUserStatus(Labels.setStatus.playing);
    } else {
      setUserStatus(status);
    }
  }, [status]);

  const dispatch = useDispatch();

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
    amplitudeTrackEvent(`${itemName} clicked`, userProps, {
      screenName: HOME_FEED,
    });
  };

  const navigateToMyAccount = () => {
    if (checkSetStatus()) {
      setShowGuestModal(true);
    } else {
      navigate(screen.USER_PROFILE, { userId: userData?.uuid });
      amplitudeTrackEvent(amplitudeEvents.USER_PROFILE, userProps, {
        screenName: HOME_FEED,
      });
    }
  };

  const handleStepNavigation = () => {
    const step = userData?.profile_step;
    switch (true) {
      case step === 0:
        navigate(PERSONAL_INFO);
        break;
      case step === Steps.Step1:
        navigate(PERSONAL_INFO, { navigateToStep: Steps.Step2 });
        break;
      case step === Steps.Step2:
        navigate(PERSONAL_INFO, { navigateToStep: Steps.Step3 });
        break;
      case step === Steps.Step3:
        navigate(PROFILE_GAME_INFO);
        break;
      case step === Steps.Step4:
        navigate(PROFILE_SET_LOCATION);
        break;
      case step === Steps.Step5:
        navigate(screen.PROFILE_FAV_COURTS);
        break;
      case step === Steps.Step6:
        navigate(screen.PROFILE_AVAILABILITY);
        break;

      default:
    }
    amplitudeTrackEvent(amplitudeEvents.SET_UP_PROFILE, userProps, {
      screenName: HOME_FEED,
    });
  };

  const handleNavigateSignup = () => {
    setShowGuestModal(false);
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  };

  const checkSetStatus = () => {
    return getUserRole(role) === AuthRoles.LOGGEDIN_USER ? false : true;
  };

  const renderHomeFeedTabs = () => {
    switch (tabName) {
      case 'Labels.homeFeed.Nearby':
        return <NearbyTab isRefreshing={isRefreshing} />;
      case 'Labels.homeFeed.News':
        return <NewsTab isRefreshing={isRefreshing} />;
      case 'Labels.homeFeed.Deals':
        return <DealsTab isRefreshing={isRefreshing} />;
      default:
        return null;
    }
  };

  const onPressStatus = () => {
    if (checkSetStatus()) {
      // if not logged in
      setShowGuestModal(true);
    } else {
      navigate(SET_STATUS_NAVIGATOR);
      amplitudeTrackEvent(amplitudeEvents.STATUS, userProps, {
        screenName: HOME_FEED,
        status: status,
      });
    }
  };
  const _handleCalendarPress = () => {
    if (checkSetStatus()) {
      setShowGuestModal(true);
    } else {
      navigate(screen.CALENDAR_FEED);
      amplitudeTrackEvent(amplitudeEvents.CALENDAR_EVENTS, userProps, {
        screenName: screen.CALENDAR_FEED,
        status: status,
      });
    }
  };

  const completeProfileCard = () => (
    <Card cardStyle={styles.cardView}>
      <View style={styles.stepCountView}>
        <View>
          <Text content={'Labels.homeFeed.Complete_Your_Profile'} />
          <View style={styles.innerStepView}>
            <DefaultUserImg
              color={Color.white}
              height={Spacing.medium4}
              width={Spacing.medium4}
            />
            <Text
              content={`${userData?.profile_step}/${Steps.Step7}`}
              style={styles.textStep}
            />
            <ProgressView
              step={userData?.profile_step}
              totalSteps={Steps.Step7}
              stepCount={true}
              style={styles.progressView}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={handleStepNavigation}
          style={styles.rightArrow}>
          <RightChevron />
        </TouchableOpacity>
      </View>
    </Card>
  );

  // Stick the tab bar on top, in case for profile incomplete card
  const getStickyIndex = () => {
    if (userData && userData?.profile_step < Steps.Step6) {
      return [1];
    }
    return [0];
  };

  const shouldContentScroll = () => {
    return true;
  };

  const onRefresh = async () => {
    if (shouldContentScroll()) {
      setIsRefreshing(true);
      setTimeout(() => {
        setIsRefreshing(false);
      }, 1000);
    }
  };

  const RenderUI = () => {
    switch (true) {
      case showGuestModal:
        return (
          <SignUpModal
            handleClose={() => setShowGuestModal(false)}
            handleSignUp={() => handleNavigateSignup()}
          />
        );
      default:
        return (
          <View>
            <TopBar
              title={
                getUserRole(role) === AuthRoles.LOGGEDIN_USER
                  ? userData?.first_name
                  : 'Labels.homeFeed.Guest_User'
              }
              statusPress={onPressStatus}
              bellIconPress={_handleCalendarPress}
              availabilityText={userStatus}
              navigateToMyAccount={navigateToMyAccount}
              imageUrl={userData?.profile_image}
            />
            <ScrollView
              style={globalStyles.flexGrow}
              showsVerticalScrollIndicator={false}
              stickyHeaderIndices={getStickyIndex()}
              refreshControl={
                shouldContentScroll() ? (
                  <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                    tintColor={Color.white}
                    colors={[Color.white]}
                  />
                ) : null
              }>
              {userData && userData?.profile_step < Steps.Step7
                ? completeProfileCard()
                : null}
              <>
                <View style={styles.headerStyle}>
                  <TabHeader
                    selectedTitle={tabName}
                    tabSelectedItem={tabItemPress}
                    tabHeaders={[
                      'Labels.homeFeed.News',
                      'Labels.homeFeed.Nearby',
                      'Labels.homeFeed.Deals',
                    ]}
                  />
                </View>
                {!shouldContentScroll() ? renderHomeFeedTabs() : null}
              </>
              {shouldContentScroll() ? renderHomeFeedTabs() : null}
            </ScrollView>
          </View>
        );
    }
  };

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>{RenderUI()}</View>
    </CommonSafeAreaView>
  );
};

export default HomeFeed;
