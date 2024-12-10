import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import NearbyHorizontalList from '../NearbyHorizontalList';
import NearbyGridView from '../NearbyGridView';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import { ProfileImages } from '../../../data/DummyDataList';
import PlayingFriendListPopup from '@screens/ExplorerFeed/components/PlayingFriendsPopup';
import { isGuestUser } from '@utils/authRoles';
import { useGetTournaments } from '@redux/hooks/useGetTournaments';
import { useFetchLocation } from '@hooks/useFetchLocation';
import { useTranslation } from 'react-i18next';
import { useExploreGame } from '@redux/hooks/useExploreGame';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import useLocationPermission from '@hooks/useLocationPermission';
import { getCurrentPosition } from '@utils/commonUtils';
import SignUpModal from '@components/SignUpModal';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { HOME_FEED } from '@constants/screens';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';

const NearbyTab = () => {
  const [isVisibleFriendsPlayingList, setIsVisibleFriendsPlayingList] =
    useState(false);
  const isGuestLogin = isGuestUser();
  const { getTournaments } = useGetTournaments();
  const [showGuestModal, setShowGuestModal] = useState(false);
  const { getGameCourtList, loading } = useExploreGame(); // For near by Games
  const radiusToSearchTournament = 100; // TODO : Distance radius will be selcted by user in player profile (API change required)
  const [location, setLocation] = useState();
  const userProps = useUserTrackingProps();
  const { t } = useTranslation();
  const initialPageCount = 1;

  const { getFriendsLookingToPlay } = useFriendsPlay();
  useFetchLocation({ setLocation });

  useEffect(() => {
    if (location) {
      getTournaments(
        location.latitude,
        location.longitude,
        radiusToSearchTournament,
      );
      getGameCourtList(
        // TODO: Will shift this API call to popup, only count API will be hit at this page.
        location.latitude,
        location.longitude,
        radiusToSearchTournament,
      );
    }
  }, [location]);

  useEffect(()=>{
    if(!isGuestLogin){
      getFriendsLookingToPlay(initialPageCount)
    }
  }, [])

  const hasPermission = useLocationPermission();

  const fetchLocation = useCallback(async () => {
    try {
      const position = await getCurrentPosition();
      setLocation(position);
    } catch (error) {}
  }, []);

  useEffect(() => {
    if (hasPermission) {
      fetchLocation();
    }
  }, [hasPermission]);

  return (
    <ScrollView 
      style={styles.container}
      scrollEnabled={false}
    >
      {loading ? (
        <ActivityIndicatorComponent visible={loading} />
      ) : (
        <>
          {!isGuestLogin ? (
            <View style={styles.friendsPlaying}>
              <ProfileCircleHeader
                ProfileImages={ProfileImages}
                title={t('Labels.homeFeed.Friends')}
                subTitle={t('Labels.homeFeed.Playing')}
                onPressHeader={() => {
                  amplitudeTrackEvent(
                    `${t('Labels.homeFeed.Friends')} ${t('Labels.homeFeed.Playing')} clicked`,
                    userProps,
                    {
                      screenName: HOME_FEED,
                    },
                  );
                  setIsVisibleFriendsPlayingList(true);
                }}
              />
            </View>
          ) : null}
          <NearbyGridView />
          <NearbyHorizontalList
            showSignupModal={() => setShowGuestModal(true)}
          />
          {isVisibleFriendsPlayingList ? (
            <PlayingFriendListPopup
              handleClose={() => setIsVisibleFriendsPlayingList(false)}
              headerTitle={t('Labels.homeFeed.Friends')}
              headerSubTitle={t('Labels.homeFeed.PlayingPickleball')}
            />
          ) : null}
          {showGuestModal ? (
            <SignUpModal handleClose={() => setShowGuestModal(false)} />
          ) : null}
          <View style={styles.bottomContainer} />
        </>
      )}
    </ScrollView>
  );
};
export default NearbyTab;
