import React, { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import globalStyles from '@styles/globalStyles';

import ProfileStatusCard from '@components/ProfileStatusCard';
import { useHandleLocationSelect } from '@hooks/useHandleLocationSelect';
import CustomSearch from '@components/CustomSearch';
import ComingSoonModal from '@components/ComingSoonModal';
import { useFriendsPlay } from '@redux/hooks/useFriendsPlay';
import { CountInt } from '@constants/common';
import NoDataComponent from '@components/NoDataComponent';
import { changeFriendObj } from '../../../models/friendsGameModel';

const LookingToPlay = () => {
  const [isVisibleGamesNear, setIsVisibleGamesNear] = useState<boolean>(false);
  const [isListView, setIsListView] = useState<boolean>(true);
  const { selectedLocation, handleLocationSelect } = useHandleLocationSelect();
  const [isComingSoonVisible, setIsComingSoonVisible] = useState(false);
  const { friendsLookingToPlayData, getFriendsLookingToPlay } = useFriendsPlay();
  const openUserDetails = () => {
    setIsComingSoonVisible(true)
  }

  useEffect(()=>{
    getFriendsLookingToPlay(CountInt.count1)
  },[])

  const noFriends = () => {
    return <NoDataComponent noDataText={'Labels.homeFeed.NoPlayer'} />
  }
  return (
    <>
      <CustomSearch
        handleLocationSelect={handleLocationSelect}
        toggleFilter={() => {setIsComingSoonVisible(true)}}
        isFilterOpen={isVisibleGamesNear}
        toggleListOrMapView={() => {setIsComingSoonVisible(true)}}
        isListView={isListView}
      />
      <FlatList
        style={globalStyles.marginTop16}
        data={friendsLookingToPlayData ? friendsLookingToPlayData?.data : []}
        renderItem={({ item }) => 
          <ProfileStatusCard 
            item={changeFriendObj(item, 'Labels.setStatus.LookingToPlay')}  // All user status will be looking to play
            onCardPress={openUserDetails}
          />}
        ListEmptyComponent={noFriends}
        keyExtractor={({ index }) => index + ''}
      />
       <ComingSoonModal
        visible={isComingSoonVisible}
        onRequestClose={() => setIsComingSoonVisible(false)}
      />
    </>
  );
};
export default LookingToPlay;
