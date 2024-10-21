import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import NearbyHorizontalList from '../NearbyHorizontalList';
import NearbyGridView from '../NearbyGridView';
import ProfileCircleHeader from '@components/ProfileCircleHeader';
import { ProfileImages } from '../../../data/DummyDataList';
import { Labels } from '@constants/labels';
import PlayingFriendListPopup from '@screens/ExplorerFeed/components/PlayingFriendsPopup';
import { isGuestUser } from '@utils/authRoles';
import { useGetTournaments } from '@redux/hooks/useGetTournaments';
import { useFetchLocation } from '@hooks/useFetchLocation';

const NearbyTab = () => {
  const [isVisibleFriendsPlayingList, setIsVisibleFriendsPlayingList] =
    useState(false);
  const isGuestLogin = isGuestUser();
  const { getTournaments } = useGetTournaments();
  const radiusToSearchTournament = 100; // TODO : Distance radius will be selcted by user in player profile (API change required)
  const [location, setLocation] = useState();
  useFetchLocation({ setLocation });
  useEffect(() => {
    if (location) {
      getTournaments(
        location.latitude,
        location.longitude,
        radiusToSearchTournament,
      );
    }
  }, [location]);

  return (
    <ScrollView style={styles.container}>
      {!isGuestLogin ? (
        <View style={styles.friendsPlaying}>
          <ProfileCircleHeader
            ProfileImages={ProfileImages}
            title={Labels.homeFeed.Friends}
            subTitle={'Labels.homeFeed.Playing'}
            onPressHeader={() => setIsVisibleFriendsPlayingList(true)}
          />
        </View>
      ) : null}
      <NearbyGridView />
      <NearbyHorizontalList />
      {isVisibleFriendsPlayingList ? (
        <PlayingFriendListPopup
          handleClose={() => setIsVisibleFriendsPlayingList(false)}
          headerTitle={Labels.homeFeed.Friends}
          headerSubTitle={'Labels.homeFeed.PlayingPickleball'}
        />
      ) : null}
      <View style={styles.bottomContainer} />
    </ScrollView>
  );
};
export default NearbyTab;
